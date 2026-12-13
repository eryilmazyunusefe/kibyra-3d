(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(o){if(o.ep)return;o.ep=!0;const s=e(o);fetch(o.href,s)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ul="186",Zo={ROTATE:0,DOLLY:1,PAN:2},Wo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Id=0,dc=1,Ld=2,ys=1,Dd=2,_s=3,po=0,Bn=1,yn=2,wi=0,qo=1,mo=2,uc=3,fc=4,Ud=5,Ho=100,Nd=101,Bd=102,Fd=103,kd=104,Od=200,zd=201,Gd=202,Hd=203,Bh=204,Fh=205,Vd=206,Wd=207,Xd=208,Yd=209,Zd=210,qd=211,Kd=212,$d=213,Jd=214,Gr=0,Hr=1,Vr=2,Cs=3,Wr=4,Xr=5,Yr=6,Zr=7,kh=0,Qd=1,jd=2,Si=0,Nl=1,Bl=2,Fl=3,Ya=4,kl=5,Ol=6,zl=7,Oh=300,go=301,jo=302,ja=303,tr=304,Za=306,Ps=1e3,Un=1001,qr=1002,En=1003,tu=1004,Gs=1005,Pn=1006,er=1007,co=1008,Qn=1009,zh=1010,Gh=1011,Rs=1012,Gl=1013,bi=1014,fi=1015,Fn=1016,Hl=1017,Vl=1018,Is=1020,Hh=35902,Vh=35899,Wh=1021,Xh=1022,pi=1023,Oi=1026,ho=1027,Wl=1028,Xl=1029,xo=1030,Yl=1031,Zl=1033,La=33776,Da=33777,Ua=33778,Na=33779,Kr=35840,$r=35841,Jr=35842,Qr=35843,jr=36196,tl=37492,el=37496,nl=37488,il=37489,ka=37490,ol=37491,sl=37808,al=37809,rl=37810,ll=37811,cl=37812,hl=37813,dl=37814,ul=37815,fl=37816,pl=37817,ml=37818,gl=37819,xl=37820,vl=37821,_l=36492,Ml=36494,wl=36495,Sl=36283,yl=36284,Oa=36285,bl=36286,eu=3200,El=0,nu=1,Bi="",Gn="srgb",za="srgb-linear",Ga="linear",Oe="srgb",nr=7680,iu=519,ou=512,su=513,au=514,ql=515,ru=516,lu=517,Kl=518,cu=519,hu=35044,pc="300 es",Mi=2e3,Ls=2001;function du(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ha(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uu(){const i=Ha("canvas");return i.style.display="block",i}const mc={};function gc(...i){const t="THREE."+i.shift();console.log(t,...i)}function Yh(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function pe(...i){i=Yh(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ne(...i){i=Yh(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ko(...i){const t=i.join(" ");t in mc||(mc[t]=!0,pe(...i))}function fu(i,t,e){return new Promise(function(n,o){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:o();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const pu={[Gr]:Hr,[Vr]:Yr,[Wr]:Zr,[Cs]:Xr,[Hr]:Gr,[Yr]:Vr,[Zr]:Wr,[Xr]:Cs};class to{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const o=n[t];if(o!==void 0){const s=o.indexOf(e);s!==-1&&o.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const o=n.slice(0);for(let s=0,a=o.length;s<a;s++)o[s].call(this,t);t.target=null}}}const An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let xc=1234567;const bs=Math.PI/180,ts=180/Math.PI;function Mo(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function ye(i,t,e){return Math.max(t,Math.min(e,i))}function $l(i,t){return(i%t+t)%t}function mu(i,t,e,n,o){return n+(i-t)*(o-n)/(e-t)}function gu(i,t,e){return i!==t?(e-i)/(t-i):0}function Es(i,t,e){return(1-e)*i+e*t}function xu(i,t,e,n){return Es(i,t,1-Math.exp(-e*n))}function vu(i,t=1){return t-Math.abs($l(i,t*2)-t)}function _u(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Mu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function wu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Su(i,t){return i+Math.random()*(t-i)}function yu(i){return i*(.5-Math.random())}function bu(i){i!==void 0&&(xc=i);let t=xc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Eu(i){return i*bs}function Tu(i){return i*ts}function Au(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Cu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Pu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ru(i,t,e,n,o){const s=Math.cos,a=Math.sin,r=s(e/2),l=a(e/2),c=s((t+n)/2),d=a((t+n)/2),h=s((t-n)/2),u=a((t-n)/2),f=s((n-t)/2),g=a((n-t)/2);switch(o){case"XYX":i.set(r*d,l*h,l*u,r*c);break;case"YZY":i.set(l*u,r*d,l*h,r*c);break;case"ZXZ":i.set(l*h,l*u,r*d,r*c);break;case"XZX":i.set(r*d,l*g,l*f,r*c);break;case"YXY":i.set(l*f,r*d,l*g,r*c);break;case"ZYZ":i.set(l*g,l*f,r*d,r*c);break;default:pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Vo(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Ln(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const un={DEG2RAD:bs,RAD2DEG:ts,generateUUID:Mo,clamp:ye,euclideanModulo:$l,mapLinear:mu,inverseLerp:gu,lerp:Es,damp:xu,pingpong:vu,smoothstep:_u,smootherstep:Mu,randInt:wu,randFloat:Su,randFloatSpread:yu,seededRandom:bu,degToRad:Eu,radToDeg:Tu,isPowerOfTwo:Au,ceilPowerOfTwo:Cu,floorPowerOfTwo:Pu,setQuaternionFromProperEuler:Ru,normalize:Ln,denormalize:Vo};class k{static{k.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6],this.y=o[1]*e+o[4]*n+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),o=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*o+t.x,this.y=s*o+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ji{constructor(t=0,e=0,n=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=o}static slerpFlat(t,e,n,o,s,a,r){let l=n[o+0],c=n[o+1],d=n[o+2],h=n[o+3],u=s[a+0],f=s[a+1],g=s[a+2],x=s[a+3];if(h!==x||l!==u||c!==f||d!==g){let p=l*u+c*f+d*g+h*x;p<0&&(u=-u,f=-f,g=-g,x=-x,p=-p);let m=1-r;if(p<.9995){const v=Math.acos(p),w=Math.sin(v);m=Math.sin(m*v)/w,r=Math.sin(r*v)/w,l=l*m+u*r,c=c*m+f*r,d=d*m+g*r,h=h*m+x*r}else{l=l*m+u*r,c=c*m+f*r,d=d*m+g*r,h=h*m+x*r;const v=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=v,c*=v,d*=v,h*=v}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,o,s,a){const r=n[o],l=n[o+1],c=n[o+2],d=n[o+3],h=s[a],u=s[a+1],f=s[a+2],g=s[a+3];return t[e]=r*g+d*h+l*f-c*u,t[e+1]=l*g+d*u+c*h-r*f,t[e+2]=c*g+d*f+r*u-l*h,t[e+3]=d*g-r*h-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,o){return this._x=t,this._y=e,this._z=n,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,o=t._y,s=t._z,a=t._order,r=Math.cos,l=Math.sin,c=r(n/2),d=r(o/2),h=r(s/2),u=l(n/2),f=l(o/2),g=l(s/2);switch(a){case"XYZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"YXZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"ZXY":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"ZYX":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"YZX":this._x=u*d*h+c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h-u*f*g;break;case"XZY":this._x=u*d*h-c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h+u*f*g;break;default:pe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,o=Math.sin(n);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],o=e[4],s=e[8],a=e[1],r=e[5],l=e[9],c=e[2],d=e[6],h=e[10],u=n+r+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(s-c)*f,this._z=(a-o)*f}else if(n>r&&n>h){const f=2*Math.sqrt(1+n-r-h);this._w=(d-l)/f,this._x=.25*f,this._y=(o+a)/f,this._z=(s+c)/f}else if(r>h){const f=2*Math.sqrt(1+r-n-h);this._w=(s-c)/f,this._x=(o+a)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+h-n-r);this._w=(a-o)/f,this._x=(s+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const o=Math.min(1,e/n);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,o=t._y,s=t._z,a=t._w,r=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+a*r+o*c-s*l,this._y=o*d+a*l+s*r-n*c,this._z=s*d+a*c+n*l-o*r,this._w=a*d-n*r-o*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,o=t._y,s=t._z,a=t._w,r=this.dot(t);r<0&&(n=-n,o=-o,s=-s,a=-a,r=-r);let l=1-e;if(r<.9995){const c=Math.acos(r),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+n*e,this._y=this._y*l+o*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+o*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),o=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(o*Math.sin(t),o*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{static{F.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*o,this.y=s[1]*e+s[4]*n+s[7]*o,this.z=s[2]*e+s[5]*n+s[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,o=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*o+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*o+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*o+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*o+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,o=this.z,s=t.x,a=t.y,r=t.z,l=t.w,c=2*(a*o-r*n),d=2*(r*e-s*o),h=2*(s*n-a*e);return this.x=e+l*c+a*h-r*d,this.y=n+l*d+r*c-s*h,this.z=o+l*h+s*d-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*o,this.y=s[1]*e+s[5]*n+s[9]*o,this.z=s[2]*e+s[6]*n+s[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,o=t.y,s=t.z,a=e.x,r=e.y,l=e.z;return this.x=o*l-s*r,this.y=s*a-n*l,this.z=n*r-o*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ir.copy(this).projectOnVector(t),this.sub(ir)}reflect(t){return this.sub(ir.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,o=this.z-t.z;return e*e+n*n+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const o=Math.sin(e)*t;return this.x=o*Math.sin(n),this.y=Math.cos(e)*t,this.z=o*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ir=new F,vc=new ji;class we{static{we.prototype.isMatrix3=!0}constructor(t,e,n,o,s,a,r,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,a,r,l,c)}set(t,e,n,o,s,a,r,l,c){const d=this.elements;return d[0]=t,d[1]=o,d[2]=r,d[3]=e,d[4]=s,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,o=e.elements,s=this.elements,a=n[0],r=n[3],l=n[6],c=n[1],d=n[4],h=n[7],u=n[2],f=n[5],g=n[8],x=o[0],p=o[3],m=o[6],v=o[1],w=o[4],_=o[7],y=o[2],S=o[5],E=o[8];return s[0]=a*x+r*v+l*y,s[3]=a*p+r*w+l*S,s[6]=a*m+r*_+l*E,s[1]=c*x+d*v+h*y,s[4]=c*p+d*w+h*S,s[7]=c*m+d*_+h*E,s[2]=u*x+f*v+g*y,s[5]=u*p+f*w+g*S,s[8]=u*m+f*_+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],a=t[4],r=t[5],l=t[6],c=t[7],d=t[8];return e*a*d-e*r*c-n*s*d+n*r*l+o*s*c-o*a*l}invert(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],a=t[4],r=t[5],l=t[6],c=t[7],d=t[8],h=d*a-r*c,u=r*l-d*s,f=c*s-a*l,g=e*h+n*u+o*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=h*x,t[1]=(o*c-d*n)*x,t[2]=(r*n-o*a)*x,t[3]=u*x,t[4]=(d*e-o*l)*x,t[5]=(o*s-r*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,o,s,a,r){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*r)+a+t,-o*c,o*l,-o*(-c*a+l*r)+r+e,0,0,1),this}scale(t,e){return Ko("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(or.makeScale(t,e)),this}rotate(t){return Ko("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(or.makeRotation(-t)),this}translate(t,e){return Ko("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(or.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let o=0;o<9;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const or=new we,_c=new we().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mc=new we().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Iu(){const i={enabled:!0,workingColorSpace:za,spaces:{},convert:function(o,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Oe&&(o.r=ki(o.r),o.g=ki(o.g),o.b=ki(o.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(o.applyMatrix3(this.spaces[s].toXYZ),o.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Oe&&(o.r=$o(o.r),o.g=$o(o.g),o.b=$o(o.b))),o},workingToColorSpace:function(o,s){return this.convert(o,this.workingColorSpace,s)},colorSpaceToWorking:function(o,s){return this.convert(o,s,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Bi?Ga:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,s=this.workingColorSpace){return o.fromArray(this.spaces[s].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,s,a){return o.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,s){return Ko("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(o,s)},toWorkingColorSpace:function(o,s){return Ko("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(o,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[za]:{primaries:t,whitePoint:n,transfer:Ga,toXYZ:_c,fromXYZ:Mc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Gn},outputColorSpaceConfig:{drawingBufferColorSpace:Gn}},[Gn]:{primaries:t,whitePoint:n,transfer:Oe,toXYZ:_c,fromXYZ:Mc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Gn}}}),i}const Ie=Iu();function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $o(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let bo;class Lu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{bo===void 0&&(bo=Ha("canvas")),bo.width=t.width,bo.height=t.height;const o=bo.getContext("2d");t instanceof ImageData?o.putImageData(t,0,0):o.drawImage(t,0,0,t.width,t.height),n=bo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ha("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const o=n.getImageData(0,0,t.width,t.height),s=o.data;for(let a=0;a<s.length;a++)s[a]=ki(s[a]/255)*255;return n.putImageData(o,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ki(e[n]/255)*255):e[n]=ki(e[n]);return{data:e,width:t.width,height:t.height}}else return pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Du=0;class Jl{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=Mo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let a=0,r=o.length;a<r;a++)o[a].isDataTexture?s.push(sr(o[a].image)):s.push(sr(o[a]))}else s=sr(o);n.url=s}return e||(t.images[this.uuid]=n),n}}function sr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(pe("Texture: Unable to serialize Texture."),{})}let Uu=0;const ar=new F;class Rn extends to{constructor(t=Rn.DEFAULT_IMAGE,e=Rn.DEFAULT_MAPPING,n=Un,o=Un,s=Pn,a=co,r=pi,l=Qn,c=Rn.DEFAULT_ANISOTROPY,d=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=Mo(),this.name="",this.source=new Jl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=o,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new k(0,0),this.repeat=new k(1,1),this.center=new k(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new we,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(ar).x}get height(){return this.source.getSize(ar).y}get depth(){return this.source.getSize(ar).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){pe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){pe(`Texture.setValues(): property '${e}' does not exist.`);continue}o&&n&&o.isVector2&&n.isVector2||o&&n&&o.isVector3&&n.isVector3||o&&n&&o.isMatrix3&&n.isMatrix3?o.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Oh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ps:t.x=t.x-Math.floor(t.x);break;case Un:t.x=t.x<0?0:1;break;case qr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ps:t.y=t.y-Math.floor(t.y);break;case Un:t.y=t.y<0?0:1;break;case qr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Oh;Rn.DEFAULT_ANISOTROPY=1;class nn{static{nn.prototype.isVector4=!0}constructor(t=0,e=0,n=0,o=1){this.x=t,this.y=e,this.z=n,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,o){return this.x=t,this.y=e,this.z=n,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,o=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*o+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*o+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*o+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*o+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,o,s;const l=t.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,_=(f+1)/2,y=(m+1)/2,S=(d+u)/4,E=(h+x)/4,M=(g+p)/4;return w>_&&w>y?w<.01?(n=0,o=.707106781,s=.707106781):(n=Math.sqrt(w),o=S/n,s=E/n):_>y?_<.01?(n=.707106781,o=0,s=.707106781):(o=Math.sqrt(_),n=S/o,s=M/o):y<.01?(n=.707106781,o=.707106781,s=0):(s=Math.sqrt(y),n=E/s,o=M/s),this.set(n,o,s,e),this}let v=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(u-d)*(u-d));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(h-x)/v,this.z=(u-d)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Nu extends to{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new nn(0,0,t,e),this.scissorTest=!1,this.viewport=new nn(0,0,t,e),this.textures=[];const o={width:t,height:e,depth:n.depth},s=new Rn(o),a=n.count;for(let r=0;r<a;r++)this.textures[r]=s.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let o=0,s=this.textures.length;o<s;o++)this.textures[o].image.width=t,this.textures[o].image.height=e,this.textures[o].image.depth=n,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const o=Object.assign({},t.textures[e].image);this.textures[e].source=new Jl(o)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class In extends Nu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Zh extends Rn{constructor(t=null,e=1,n=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:o},this.magFilter=En,this.minFilter=En,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bu extends Rn{constructor(t=null,e=1,n=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:o},this.magFilter=En,this.minFilter=En,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class qe{static{qe.prototype.isMatrix4=!0}constructor(t,e,n,o,s,a,r,l,c,d,h,u,f,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,a,r,l,c,d,h,u,f,g,x,p)}set(t,e,n,o,s,a,r,l,c,d,h,u,f,g,x,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=o,m[1]=s,m[5]=a,m[9]=r,m[13]=l,m[2]=c,m[6]=d,m[10]=h,m[14]=u,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,o=1/Eo.setFromMatrixColumn(t,0).length(),s=1/Eo.setFromMatrixColumn(t,1).length(),a=1/Eo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*o,e[1]=n[1]*o,e[2]=n[2]*o,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,o=t.y,s=t.z,a=Math.cos(n),r=Math.sin(n),l=Math.cos(o),c=Math.sin(o),d=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const u=a*d,f=a*h,g=r*d,x=r*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=f+g*c,e[5]=u-x*c,e[9]=-r*l,e[2]=x-u*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*d,f=l*h,g=c*d,x=c*h;e[0]=u+x*r,e[4]=g*r-f,e[8]=a*c,e[1]=a*h,e[5]=a*d,e[9]=-r,e[2]=f*r-g,e[6]=x+u*r,e[10]=a*l}else if(t.order==="ZXY"){const u=l*d,f=l*h,g=c*d,x=c*h;e[0]=u-x*r,e[4]=-a*h,e[8]=g+f*r,e[1]=f+g*r,e[5]=a*d,e[9]=x-u*r,e[2]=-a*c,e[6]=r,e[10]=a*l}else if(t.order==="ZYX"){const u=a*d,f=a*h,g=r*d,x=r*h;e[0]=l*d,e[4]=g*c-f,e[8]=u*c+x,e[1]=l*h,e[5]=x*c+u,e[9]=f*c-g,e[2]=-c,e[6]=r*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,f=a*c,g=r*l,x=r*c;e[0]=l*d,e[4]=x-u*h,e[8]=g*h+f,e[1]=h,e[5]=a*d,e[9]=-r*d,e[2]=-c*d,e[6]=f*h+g,e[10]=u-x*h}else if(t.order==="XZY"){const u=a*l,f=a*c,g=r*l,x=r*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=u*h+x,e[5]=a*d,e[9]=f*h-g,e[2]=g*h-f,e[6]=r*d,e[10]=x*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fu,t,ku)}lookAt(t,e,n){const o=this.elements;return Zn.subVectors(t,e),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Vi.crossVectors(n,Zn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Vi.crossVectors(n,Zn)),Vi.normalize(),Hs.crossVectors(Zn,Vi),o[0]=Vi.x,o[4]=Hs.x,o[8]=Zn.x,o[1]=Vi.y,o[5]=Hs.y,o[9]=Zn.y,o[2]=Vi.z,o[6]=Hs.z,o[10]=Zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,o=e.elements,s=this.elements,a=n[0],r=n[4],l=n[8],c=n[12],d=n[1],h=n[5],u=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],v=n[3],w=n[7],_=n[11],y=n[15],S=o[0],E=o[4],M=o[8],T=o[12],C=o[1],N=o[5],D=o[9],U=o[13],I=o[2],B=o[6],Y=o[10],V=o[14],Q=o[3],G=o[7],j=o[11],st=o[15];return s[0]=a*S+r*C+l*I+c*Q,s[4]=a*E+r*N+l*B+c*G,s[8]=a*M+r*D+l*Y+c*j,s[12]=a*T+r*U+l*V+c*st,s[1]=d*S+h*C+u*I+f*Q,s[5]=d*E+h*N+u*B+f*G,s[9]=d*M+h*D+u*Y+f*j,s[13]=d*T+h*U+u*V+f*st,s[2]=g*S+x*C+p*I+m*Q,s[6]=g*E+x*N+p*B+m*G,s[10]=g*M+x*D+p*Y+m*j,s[14]=g*T+x*U+p*V+m*st,s[3]=v*S+w*C+_*I+y*Q,s[7]=v*E+w*N+_*B+y*G,s[11]=v*M+w*D+_*Y+y*j,s[15]=v*T+w*U+_*V+y*st,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],o=t[8],s=t[12],a=t[1],r=t[5],l=t[9],c=t[13],d=t[2],h=t[6],u=t[10],f=t[14],g=t[3],x=t[7],p=t[11],m=t[15],v=l*f-c*u,w=r*f-c*h,_=r*u-l*h,y=a*f-c*d,S=a*u-l*d,E=a*h-r*d;return e*(x*v-p*w+m*_)-n*(g*v-p*y+m*S)+o*(g*w-x*y+m*E)-s*(g*_-x*S+p*E)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],o=t[8],s=t[1],a=t[5],r=t[9],l=t[2],c=t[6],d=t[10];return e*(a*d-r*c)-n*(s*d-r*l)+o*(s*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],a=t[4],r=t[5],l=t[6],c=t[7],d=t[8],h=t[9],u=t[10],f=t[11],g=t[12],x=t[13],p=t[14],m=t[15],v=e*r-n*a,w=e*l-o*a,_=e*c-s*a,y=n*l-o*r,S=n*c-s*r,E=o*c-s*l,M=d*x-h*g,T=d*p-u*g,C=d*m-f*g,N=h*p-u*x,D=h*m-f*x,U=u*m-f*p,I=v*U-w*D+_*N+y*C-S*T+E*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/I;return t[0]=(r*U-l*D+c*N)*B,t[1]=(o*D-n*U-s*N)*B,t[2]=(x*E-p*S+m*y)*B,t[3]=(u*S-h*E-f*y)*B,t[4]=(l*C-a*U-c*T)*B,t[5]=(e*U-o*C+s*T)*B,t[6]=(p*_-g*E-m*w)*B,t[7]=(d*E-u*_+f*w)*B,t[8]=(a*D-r*C+c*M)*B,t[9]=(n*C-e*D-s*M)*B,t[10]=(g*S-x*_+m*v)*B,t[11]=(h*_-d*S-f*v)*B,t[12]=(r*T-a*N-l*M)*B,t[13]=(e*N-n*T+o*M)*B,t[14]=(x*w-g*y-p*v)*B,t[15]=(d*y-h*w+u*v)*B,this}scale(t){const e=this.elements,n=t.x,o=t.y,s=t.z;return e[0]*=n,e[4]*=o,e[8]*=s,e[1]*=n,e[5]*=o,e[9]*=s,e[2]*=n,e[6]*=o,e[10]*=s,e[3]*=n,e[7]*=o,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,o))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),o=Math.sin(e),s=1-n,a=t.x,r=t.y,l=t.z,c=s*a,d=s*r;return this.set(c*a+n,c*r-o*l,c*l+o*r,0,c*r+o*l,d*r+n,d*l-o*a,0,c*l-o*r,d*l+o*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,o,s,a){return this.set(1,n,s,0,t,1,a,0,e,o,1,0,0,0,0,1),this}compose(t,e,n){const o=this.elements,s=e._x,a=e._y,r=e._z,l=e._w,c=s+s,d=a+a,h=r+r,u=s*c,f=s*d,g=s*h,x=a*d,p=a*h,m=r*h,v=l*c,w=l*d,_=l*h,y=n.x,S=n.y,E=n.z;return o[0]=(1-(x+m))*y,o[1]=(f+_)*y,o[2]=(g-w)*y,o[3]=0,o[4]=(f-_)*S,o[5]=(1-(u+m))*S,o[6]=(p+v)*S,o[7]=0,o[8]=(g+w)*E,o[9]=(p-v)*E,o[10]=(1-(u+x))*E,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,n){const o=this.elements;t.x=o[12],t.y=o[13],t.z=o[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=Eo.set(o[0],o[1],o[2]).length();const r=Eo.set(o[4],o[5],o[6]).length(),l=Eo.set(o[8],o[9],o[10]).length();s<0&&(a=-a),li.copy(this);const c=1/a,d=1/r,h=1/l;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=d,li.elements[5]*=d,li.elements[6]*=d,li.elements[8]*=h,li.elements[9]*=h,li.elements[10]*=h,e.setFromRotationMatrix(li),n.x=a,n.y=r,n.z=l,this}makePerspective(t,e,n,o,s,a,r=Mi,l=!1){const c=this.elements,d=2*s/(e-t),h=2*s/(n-o),u=(e+t)/(e-t),f=(n+o)/(n-o);let g,x;if(l)g=s/(a-s),x=a*s/(a-s);else if(r===Mi)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(r===Ls)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,o,s,a,r=Mi,l=!1){const c=this.elements,d=2/(e-t),h=2/(n-o),u=-(e+t)/(e-t),f=-(n+o)/(n-o);let g,x;if(l)g=1/(a-s),x=a/(a-s);else if(r===Mi)g=-2/(a-s),x=-(a+s)/(a-s);else if(r===Ls)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let o=0;o<16;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Eo=new F,li=new qe,Fu=new F(0,0,0),ku=new F(1,1,1),Vi=new F,Hs=new F,Zn=new F,wc=new qe,Sc=new ji;class Ei{constructor(t=0,e=0,n=0,o=Ei.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,o=this._order){return this._x=t,this._y=e,this._z=n,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const o=t.elements,s=o[0],a=o[4],r=o[8],l=o[1],c=o[5],d=o[9],h=o[2],u=o[6],f=o[10];switch(e){case"XYZ":this._y=Math.asin(ye(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-d,f),this._y=0);break;default:pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sc.setFromEuler(this),this.setFromQuaternion(Sc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ei.DEFAULT_ORDER="XYZ";class qh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ou=0;const yc=new F,To=new ji,Pi=new qe,Vs=new F,cs=new F,zu=new F,Gu=new ji,bc=new F(1,0,0),Ec=new F(0,1,0),Tc=new F(0,0,1),Ac={type:"added"},Hu={type:"removed"},Ao={type:"childadded",child:null},rr={type:"childremoved",child:null};class ge extends to{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=Mo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ge.DEFAULT_UP.clone();const t=new F,e=new Ei,n=new ji,o=new F(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new qe},normalMatrix:{value:new we}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=ge.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return To.setFromAxisAngle(t,e),this.quaternion.multiply(To),this}rotateOnWorldAxis(t,e){return To.setFromAxisAngle(t,e),this.quaternion.premultiply(To),this}rotateX(t){return this.rotateOnAxis(bc,t)}rotateY(t){return this.rotateOnAxis(Ec,t)}rotateZ(t){return this.rotateOnAxis(Tc,t)}translateOnAxis(t,e){return yc.copy(t).applyQuaternion(this.quaternion),this.position.add(yc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bc,t)}translateY(t){return this.translateOnAxis(Ec,t)}translateZ(t){return this.translateOnAxis(Tc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vs.copy(t):Vs.set(t,e,n);const o=this.parent;this.updateWorldMatrix(!0,!1),cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(cs,Vs,this.up):Pi.lookAt(Vs,cs,this.up),this.quaternion.setFromRotationMatrix(Pi),o&&(Pi.extractRotation(o.matrixWorld),To.setFromRotationMatrix(Pi),this.quaternion.premultiply(To.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ac),Ao.child=t,this.dispatchEvent(Ao),Ao.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hu),rr.child=t,this.dispatchEvent(rr),rr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ac),Ao.child=t,this.dispatchEvent(Ao),Ao.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,o=this.children.length;n<o;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const o=this.children;for(let s=0,a=o.length;s<a;s++)o[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,t,zu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,Gu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,o=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*o,s[13]+=n-s[1]*e-s[5]*n-s[9]*o,s[14]+=o-s[2]*e-s[6]*n-s[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const o=this.parent;if(t===!0&&o!==null&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(r=>({...r})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(t),o.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function s(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(s(t.materials,this.material[l]));o.material=r}else o.material=s(t.materials,this.material);if(this.children.length>0){o.children=[];for(let r=0;r<this.children.length;r++)o.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];o.animations.push(s(t.animations,l))}}if(e){const r=a(t.geometries),l=a(t.materials),c=a(t.textures),d=a(t.images),h=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=o,n;function a(r){const l=[];for(const c in r){const d=r[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const o=t.children[n];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ge.DEFAULT_UP=new F(0,1,0);ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class be extends ge{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vu={type:"move"};class lr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let o=null,s=null,a=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));r!==null&&(o=e.getPose(t.targetRaySpace,n),o===null&&s!==null&&(o=s),o!==null&&(r.matrix.fromArray(o.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,o.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(o.linearVelocity)):r.hasLinearVelocity=!1,o.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(o.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Vu)))}return r!==null&&(r.visible=o!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new be;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function cr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class $t{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,o=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ie.colorSpaceToWorking(this,o),this}setHSL(t,e,n,o=Ie.workingColorSpace){if(t=$l(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=cr(a,s,t+1/3),this.g=cr(a,s,t),this.b=cr(a,s,t-1/3)}return Ie.colorSpaceToWorking(this,o),this}setStyle(t,e=Gn){function n(s){s!==void 0&&parseFloat(s)<1&&pe("Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=o[1],r=o[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:pe("Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=o[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);pe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Gn){const n=Kh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):pe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}copyLinearToSRGB(t){return this.r=$o(t.r),this.g=$o(t.g),this.b=$o(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Gn){return Ie.workingToColorSpace(Cn.copy(this),t),Math.round(ye(Cn.r*255,0,255))*65536+Math.round(ye(Cn.g*255,0,255))*256+Math.round(ye(Cn.b*255,0,255))}getHexString(t=Gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.workingToColorSpace(Cn.copy(this),e);const n=Cn.r,o=Cn.g,s=Cn.b,a=Math.max(n,o,s),r=Math.min(n,o,s);let l,c;const d=(r+a)/2;if(r===a)l=0,c=0;else{const h=a-r;switch(c=d<=.5?h/(a+r):h/(2-a-r),a){case n:l=(o-s)/h+(o<s?6:0);break;case o:l=(s-n)/h+2;break;case s:l=(n-o)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=Ie.workingColorSpace){return Ie.workingToColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=Gn){Ie.workingToColorSpace(Cn.copy(this),t);const e=Cn.r,n=Cn.g,o=Cn.b;return t!==Gn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(o*255)})`}offsetHSL(t,e,n){return this.getHSL(Wi),this.setHSL(Wi.h+t,Wi.s+e,Wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wi),t.getHSL(Ws);const n=Es(Wi.h,Ws.h,e),o=Es(Wi.s,Ws.s,e),s=Es(Wi.l,Ws.l,e);return this.setHSL(n,o,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,o=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*o,this.g=s[1]*e+s[4]*n+s[7]*o,this.b=s[2]*e+s[5]*n+s[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Cn=new $t;$t.NAMES=Kh;class Ql{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new $t(t),this.density=e}clone(){return new Ql(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class $h extends ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const ci=new F,Ri=new F,hr=new F,Ii=new F,Co=new F,Po=new F,Cc=new F,dr=new F,ur=new F,fr=new F,pr=new nn,mr=new nn,gr=new nn;class ui{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,o){o.subVectors(n,e),ci.subVectors(t,e),o.cross(ci);const s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(t,e,n,o,s){ci.subVectors(o,e),Ri.subVectors(n,e),hr.subVectors(t,e);const a=ci.dot(ci),r=ci.dot(Ri),l=ci.dot(hr),c=Ri.dot(Ri),d=Ri.dot(hr),h=a*c-r*r;if(h===0)return s.set(0,0,0),null;const u=1/h,f=(c*l-r*d)*u,g=(a*d-r*l)*u;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,o){return this.getBarycoord(t,e,n,o,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,n,o,s,a,r,l){return this.getBarycoord(t,e,n,o,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ii.x),l.addScaledVector(a,Ii.y),l.addScaledVector(r,Ii.z),l)}static getInterpolatedAttribute(t,e,n,o,s,a){return pr.setScalar(0),mr.setScalar(0),gr.setScalar(0),pr.fromBufferAttribute(t,e),mr.fromBufferAttribute(t,n),gr.fromBufferAttribute(t,o),a.setScalar(0),a.addScaledVector(pr,s.x),a.addScaledVector(mr,s.y),a.addScaledVector(gr,s.z),a}static isFrontFacing(t,e,n,o){return ci.subVectors(n,e),Ri.subVectors(t,e),ci.cross(Ri).dot(o)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,o){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,n,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),ci.cross(Ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ui.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ui.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,o,s){return ui.getInterpolation(t,this.a,this.b,this.c,e,n,o,s)}containsPoint(t){return ui.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ui.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,o=this.b,s=this.c;let a,r;Co.subVectors(o,n),Po.subVectors(s,n),dr.subVectors(t,n);const l=Co.dot(dr),c=Po.dot(dr);if(l<=0&&c<=0)return e.copy(n);ur.subVectors(t,o);const d=Co.dot(ur),h=Po.dot(ur);if(d>=0&&h<=d)return e.copy(o);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return a=l/(l-d),e.copy(n).addScaledVector(Co,a);fr.subVectors(t,s);const f=Co.dot(fr),g=Po.dot(fr);if(g>=0&&f<=g)return e.copy(s);const x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return r=c/(c-g),e.copy(n).addScaledVector(Po,r);const p=d*g-f*h;if(p<=0&&h-d>=0&&f-g>=0)return Cc.subVectors(s,o),r=(h-d)/(h-d+(f-g)),e.copy(o).addScaledVector(Cc,r);const m=1/(p+x+u);return a=x*m,r=u*m,e.copy(n).addScaledVector(Co,a).addScaledVector(Po,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class wo{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,r=s.count;a<r;a++)t.isMesh===!0?t.getVertexPosition(a,hi):hi.fromBufferAttribute(s,a),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xs.copy(n.boundingBox)),Xs.applyMatrix4(t.matrixWorld),this.union(Xs)}const o=t.children;for(let s=0,a=o.length;s<a;s++)this.expandByObject(o[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hs),Ys.subVectors(this.max,hs),Ro.subVectors(t.a,hs),Io.subVectors(t.b,hs),Lo.subVectors(t.c,hs),Xi.subVectors(Io,Ro),Yi.subVectors(Lo,Io),io.subVectors(Ro,Lo);let e=[0,-Xi.z,Xi.y,0,-Yi.z,Yi.y,0,-io.z,io.y,Xi.z,0,-Xi.x,Yi.z,0,-Yi.x,io.z,0,-io.x,-Xi.y,Xi.x,0,-Yi.y,Yi.x,0,-io.y,io.x,0];return!xr(e,Ro,Io,Lo,Ys)||(e=[1,0,0,0,1,0,0,0,1],!xr(e,Ro,Io,Lo,Ys))?!1:(Zs.crossVectors(Xi,Yi),e=[Zs.x,Zs.y,Zs.z],xr(e,Ro,Io,Lo,Ys))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Li=[new F,new F,new F,new F,new F,new F,new F,new F],hi=new F,Xs=new wo,Ro=new F,Io=new F,Lo=new F,Xi=new F,Yi=new F,io=new F,hs=new F,Ys=new F,Zs=new F,oo=new F;function xr(i,t,e,n,o){for(let s=0,a=i.length-3;s<=a;s+=3){oo.fromArray(i,s);const r=o.x*Math.abs(oo.x)+o.y*Math.abs(oo.y)+o.z*Math.abs(oo.z),l=t.dot(oo),c=e.dot(oo),d=n.dot(oo);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>r)return!1}return!0}const cn=new F,qs=new k;let Wu=0;class sn extends to{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hu,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[t+o]=e.array[n+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qs.fromBufferAttribute(this,e),qs.applyMatrix3(t),this.setXY(e,qs.x,qs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Vo(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ln(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Vo(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ln(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Vo(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ln(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Vo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ln(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Vo(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ln(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ln(e,this.array),n=Ln(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,o){return t*=this.itemSize,this.normalized&&(e=Ln(e,this.array),n=Ln(n,this.array),o=Ln(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=o,this}setXYZW(t,e,n,o,s){return t*=this.itemSize,this.normalized&&(e=Ln(e,this.array),n=Ln(n,this.array),o=Ln(o,this.array),s=Ln(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=o,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}}class Jh extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Qh extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ee extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Xu=new wo,ds=new F,vr=new F;class ss{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Xu.setFromPoints(t).getCenter(n);let o=0;for(let s=0,a=t.length;s<a;s++)o=Math.max(o,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ds.subVectors(t,this.center);const e=ds.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),o=(n-this.radius)*.5;this.center.addScaledVector(ds,o/n),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ds.copy(t.center).add(vr)),this.expandByPoint(ds.copy(t.center).sub(vr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Yu=0;const si=new qe,_r=new ge,Do=new F,qn=new wo,us=new wo,Sn=new F;class Ke extends to{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=Mo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(du(t)?Qh:Jh)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new we().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,e,n){return si.makeTranslation(t,e,n),this.applyMatrix4(si),this}scale(t,e,n){return si.makeScale(t,e,n),this.applyMatrix4(si),this}lookAt(t){return _r.lookAt(t),_r.updateMatrix(),this.applyMatrix4(_r.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Do).negate(),this.translate(Do.x,Do.y,Do.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let o=0,s=t.length;o<s;o++){const a=t[o];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ee(n,3))}else{const n=Math.min(t.length,e.count);for(let o=0;o<n;o++){const s=t[o];e.setXYZ(o,s.x,s.y,s.z||0)}t.length>e.count&&pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,o=e.length;n<o;n++){const s=e[n];qn.setFromBufferAttribute(s),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const n=this.boundingSphere.center;if(qn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const r=e[s];us.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(qn.min,us.min),qn.expandByPoint(Sn),Sn.addVectors(qn.max,us.max),qn.expandByPoint(Sn)):(qn.expandByPoint(us.min),qn.expandByPoint(us.max))}qn.getCenter(n);let o=0;for(let s=0,a=t.count;s<a;s++)Sn.fromBufferAttribute(t,s),o=Math.max(o,n.distanceToSquared(Sn));if(e)for(let s=0,a=e.length;s<a;s++){const r=e[s],l=this.morphTargetsRelative;for(let c=0,d=r.count;c<d;c++)Sn.fromBufferAttribute(r,c),l&&(Do.fromBufferAttribute(t,c),Sn.add(Do)),o=Math.max(o,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,o=e.normal,s=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const r=[],l=[];for(let M=0;M<n.count;M++)r[M]=new F,l[M]=new F;const c=new F,d=new F,h=new F,u=new k,f=new k,g=new k,x=new F,p=new F;function m(M,T,C){c.fromBufferAttribute(n,M),d.fromBufferAttribute(n,T),h.fromBufferAttribute(n,C),u.fromBufferAttribute(s,M),f.fromBufferAttribute(s,T),g.fromBufferAttribute(s,C),d.sub(c),h.sub(c),f.sub(u),g.sub(u);const N=1/(f.x*g.y-g.x*f.y);isFinite(N)&&(x.copy(d).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(N),p.copy(h).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(N),r[M].add(x),r[T].add(x),r[C].add(x),l[M].add(p),l[T].add(p),l[C].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let M=0,T=v.length;M<T;++M){const C=v[M],N=C.start,D=C.count;for(let U=N,I=N+D;U<I;U+=3)m(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const w=new F,_=new F,y=new F,S=new F;function E(M){y.fromBufferAttribute(o,M),S.copy(y);const T=r[M];w.copy(T),w.sub(y.multiplyScalar(y.dot(T))).normalize(),_.crossVectors(S,T);const N=_.dot(l[M])<0?-1:1;a.setXYZW(M,w.x,w.y,w.z,N)}for(let M=0,T=v.length;M<T;++M){const C=v[M],N=C.start,D=C.count;for(let U=N,I=N+D;U<I;U+=3)E(t.getX(U+0)),E(t.getX(U+1)),E(t.getX(U+2))}this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const o=new F,s=new F,a=new F,r=new F,l=new F,c=new F,d=new F,h=new F;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);o.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),d.subVectors(a,s),h.subVectors(o,s),d.cross(h),r.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),r.add(d),l.add(d),c.add(d),n.setXYZ(g,r.x,r.y,r.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)o.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),d.subVectors(a,s),h.subVectors(o,s),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Sn.fromBufferAttribute(t,e),Sn.normalize(),t.setXYZ(e,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function t(r,l){const c=r.array,d=r.itemSize,h=r.normalized,u=new c.constructor(l.length*d);let f=0,g=0;for(let x=0,p=l.length;x<p;x++){r.isInterleavedBufferAttribute?f=l[x]*r.data.stride+r.offset:f=l[x]*d;for(let m=0;m<d;m++)u[g++]=c[f++]}return new sn(u,d,h)}if(this.index===null)return pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ke,n=this.index.array,o=this.attributes;for(const r in o){const l=o[r],c=t(l,n);e.setAttribute(r,c)}const s=this.morphAttributes;for(const r in s){const l=[],c=s[r];for(let d=0,h=c.length;d<h;d++){const u=c[d],f=t(u,n);l.push(f)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,l=a.length;r<l;r++){const c=a[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const o={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const f=c[h];d.push(f.toJSON(t.data))}d.length>0&&(o[l]=d,s=!0)}s&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere=r.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const o=t.attributes;for(const c in o){const d=o[c];this.setAttribute(c,d.clone(e))}const s=t.morphAttributes;for(const c in s){const d=[],h=s[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,d=a.length;c<d;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Mr=new F,Zu=new F,qu=new we;class Ni{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,o){return this.normal.set(t,e,n),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const o=Mr.subVectors(n,e).cross(Zu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const o=t.delta(Mr),s=this.normal.dot(o);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(o,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||qu.getNormalMatrix(t),o=this.coplanarPoint(Mr).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-o.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Ku=0;class as extends to{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=Mo(),this.name="",this.type="Material",this.blending=qo,this.side=po,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bh,this.blendDst=Fh,this.blendEquation=Ho,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nr,this.stencilZFail=nr,this.stencilZPass=nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){pe(`Material: parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){pe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(n):o&&o.isVector2&&n&&n.isVector2||o&&o.isEuler&&n&&n.isEuler||o&&o.isVector3&&n&&n.isVector3?o.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function o(s){const a=[];for(const r in s){const l=s[r];delete l.metadata,a.push(l)}return a}if(e){const s=o(t.textures),a=o(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ni().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new k().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new k().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const o=e.length;n=new Array(o);for(let s=0;s!==o;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Di=new F,wr=new F,Ks=new F,$s=new F;class jl{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t))}distanceSqToSegment(t,e,n,o){wr.copy(t).add(e).multiplyScalar(.5),Ks.copy(e).sub(t).normalize(),$s.copy(this.origin).sub(wr);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Ks),r=$s.dot(this.direction),l=-$s.dot(Ks),c=$s.lengthSq(),d=Math.abs(1-a*a);let h,u,f,g;if(d>0)if(h=a*l-r,u=a*r-l,g=s*d,h>=0)if(u>=-g)if(u<=g){const x=1/d;h*=x,u*=x,f=h*(h+a*u+2*r)+u*(a*h+u+2*l)+c}else u=s,h=Math.max(0,-(a*u+r)),f=-h*h+u*(u+2*l)+c;else u=-s,h=Math.max(0,-(a*u+r)),f=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-a*s+r)),u=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(h=Math.max(0,-(a*s+r)),u=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+u*(u+2*l)+c);else u=a>0?-s:s,h=Math.max(0,-(a*u+r)),f=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),o&&o.copy(wr).addScaledVector(Ks,u),f}intersectSphere(t,e){if(t.radius<0)return null;Di.subVectors(t.center,this.origin);const n=Di.dot(this.direction),o=Di.dot(Di)-n*n,s=t.radius*t.radius;if(o>s)return null;const a=Math.sqrt(s-o),r=n-a,l=n+a;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,o,s,a,r,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,o=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,o=(t.min.x-u.x)*c),d>=0?(s=(t.min.y-u.y)*d,a=(t.max.y-u.y)*d):(s=(t.max.y-u.y)*d,a=(t.min.y-u.y)*d),n>a||s>o||((s>n||isNaN(n))&&(n=s),(a<o||isNaN(o))&&(o=a),h>=0?(r=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(r=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||r>o)||((r>n||n!==n)&&(n=r),(l<o||o!==o)&&(o=l),o<0)?null:this.at(n>=0?n:o,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,n,o,s){const a=this.origin,r=this.direction,l=r.x,c=r.y,d=r.z,h=t.x-a.x,u=t.y-a.y,f=t.z-a.z,g=e.x-a.x,x=e.y-a.y,p=e.z-a.z,m=n.x-a.x,v=n.y-a.y,w=n.z-a.z,_=Math.abs(l),y=Math.abs(c),S=Math.abs(d);let E,M,T,C,N,D,U,I,B,Y,V,Q;if(_>=y&&_>=S?(T=l,D=h,B=g,Q=m,l>=0?(E=c,M=d,C=u,N=f,U=x,I=p,Y=v,V=w):(E=d,M=c,C=f,N=u,U=p,I=x,Y=w,V=v)):y>=S?(T=c,D=u,B=x,Q=v,c>=0?(E=d,M=l,C=f,N=h,U=p,I=g,Y=w,V=m):(E=l,M=d,C=h,N=f,U=g,I=p,Y=m,V=w)):(T=d,D=f,B=p,Q=w,d>=0?(E=l,M=c,C=h,N=u,U=g,I=x,Y=m,V=v):(E=c,M=l,C=u,N=h,U=x,I=g,Y=v,V=m)),T===0)return null;const G=E/T,j=M/T,st=1/T,Rt=C-G*D,dt=N-j*D,pt=U-G*B,Mt=I-j*B,Nt=Y-G*Q,K=V-j*Q,it=Nt*Mt-K*pt,_t=Rt*K-dt*Nt,Lt=pt*dt-Mt*Rt;if(o){if(it<0||_t<0||Lt<0)return null}else if((it<0||_t<0||Lt<0)&&(it>0||_t>0||Lt>0))return null;const wt=it+_t+Lt;if(wt===0)return null;const Dt=st*(it*D+_t*B+Lt*Q);return(wt>0?Dt<0:Dt>0)?null:this.at(Dt/wt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vo extends as{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pc=new qe,so=new jl,Js=new ss,Rc=new F,Qs=new F,js=new F,ta=new F,Sr=new F,ea=new F,Ic=new F,na=new F;class R extends ge{constructor(t=new Ke,e=new vo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const o=e[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=o.length;s<a;s++){const r=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(t,e){const n=this.geometry,o=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(o,t);const r=this.morphTargetInfluences;if(s&&r){ea.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const d=r[l],h=s[l];d!==0&&(Sr.fromBufferAttribute(h,t),a?ea.addScaledVector(Sr,d):ea.addScaledVector(Sr.sub(e),d))}e.add(ea)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(s),so.copy(t.ray).recast(t.near),!(Js.containsPoint(so.origin)===!1&&(so.intersectSphere(Js,Rc)===null||so.origin.distanceToSquared(Rc)>(t.far-t.near)**2))&&(Pc.copy(s).invert(),so.copy(t.ray).applyMatrix4(Pc),!(n.boundingBox!==null&&so.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,so)))}_computeIntersections(t,e,n){let o;const s=this.geometry,a=this.material,r=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,u=s.groups,f=s.drawRange;if(r!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){const p=u[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),w=Math.min(r.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,y=w;_<y;_+=3){const S=r.getX(_),E=r.getX(_+1),M=r.getX(_+2);o=ia(this,m,t,n,c,d,h,S,E,M),o&&(o.faceIndex=Math.floor(_/3),o.face.materialIndex=p.materialIndex,e.push(o))}}else{const g=Math.max(0,f.start),x=Math.min(r.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const v=r.getX(p),w=r.getX(p+1),_=r.getX(p+2);o=ia(this,a,t,n,c,d,h,v,w,_),o&&(o.faceIndex=Math.floor(p/3),e.push(o))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){const p=u[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),w=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,y=w;_<y;_+=3){const S=_,E=_+1,M=_+2;o=ia(this,m,t,n,c,d,h,S,E,M),o&&(o.faceIndex=Math.floor(_/3),o.face.materialIndex=p.materialIndex,e.push(o))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const v=p,w=p+1,_=p+2;o=ia(this,a,t,n,c,d,h,v,w,_),o&&(o.faceIndex=Math.floor(p/3),e.push(o))}}}}function $u(i,t,e,n,o,s,a,r){let l;if(t.side===Bn?l=n.intersectTriangle(a,s,o,!0,r):l=n.intersectTriangle(o,s,a,t.side===po,r),l===null)return null;na.copy(r),na.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(na);return c<e.near||c>e.far?null:{distance:c,point:na.clone(),object:i}}function ia(i,t,e,n,o,s,a,r,l,c){i.getVertexPosition(r,Qs),i.getVertexPosition(l,js),i.getVertexPosition(c,ta);const d=$u(i,t,e,n,Qs,js,ta,Ic);if(d){const h=new F;ui.getBarycoord(Ic,Qs,js,ta,h),o&&(d.uv=ui.getInterpolatedAttribute(o,r,l,c,h,new k)),s&&(d.uv1=ui.getInterpolatedAttribute(s,r,l,c,h,new k)),a&&(d.normal=ui.getInterpolatedAttribute(a,r,l,c,h,new F),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:r,b:l,c,normal:new F,materialIndex:0};ui.getNormal(Qs,js,ta,u.normal),d.face=u,d.barycoord=h}return d}class jh extends Rn{constructor(t=null,e=1,n=1,o,s,a,r,l,c=En,d=En,h,u){super(null,a,r,l,c,d,o,s,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Lc extends sn{constructor(t,e,n,o=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Uo=new qe,Dc=new qe,oa=[],Uc=new wo,Ju=new qe,fs=new R,ps=new ss;class Jt extends R{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Lc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<n;o++)this.setMatrixAt(o,Ju)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wo),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Uo),Uc.copy(t.boundingBox).applyMatrix4(Uo),this.boundingBox.union(Uc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Uo),ps.copy(t.boundingSphere).applyMatrix4(Uo),this.boundingSphere.union(ps)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,o=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let r=0;r<n.length;r++)n[r]=o[a+r]}raycast(t,e){const n=this.matrixWorld,o=this.count;if(fs.geometry=this.geometry,fs.material=this.material,fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ps.copy(this.boundingSphere),ps.applyMatrix4(n),t.ray.intersectsSphere(ps)!==!1))for(let s=0;s<o;s++){this.getMatrixAt(s,Uo),Dc.multiplyMatrices(n,Uo),fs.matrixWorld=Dc,fs.raycast(t,oa);for(let a=0,r=oa.length;a<r;a++){const l=oa[a];l.instanceId=s,l.object=this,e.push(l)}oa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Lc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,o=n.length+1;this.morphTexture===null&&(this.morphTexture=new jh(new Float32Array(o*this.count),o,this.count,Wl,fi));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const r=this.geometry.morphTargetsRelative?1:1-a,l=o*t;return s[l]=r,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ao=new ss,Qu=new k(.5,.5),sa=new F;class tc{constructor(t=new Ni,e=new Ni,n=new Ni,o=new Ni,s=new Ni,a=new Ni){this.planes=[t,e,n,o,s,a]}set(t,e,n,o,s,a){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(o),r[4].copy(s),r[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mi,n=!1){const o=this.planes,s=t.elements,a=s[0],r=s[1],l=s[2],c=s[3],d=s[4],h=s[5],u=s[6],f=s[7],g=s[8],x=s[9],p=s[10],m=s[11],v=s[12],w=s[13],_=s[14],y=s[15];if(o[0].setComponents(c-a,f-d,m-g,y-v).normalize(),o[1].setComponents(c+a,f+d,m+g,y+v).normalize(),o[2].setComponents(c+r,f+h,m+x,y+w).normalize(),o[3].setComponents(c-r,f-h,m-x,y-w).normalize(),n)o[4].setComponents(l,u,p,_).normalize(),o[5].setComponents(c-l,f-u,m-p,y-_).normalize();else if(o[4].setComponents(c-l,f-u,m-p,y-_).normalize(),e===Mi)o[5].setComponents(c+l,f+u,m+p,y+_).normalize();else if(e===Ls)o[5].setComponents(l,u,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ao.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ao.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ao)}intersectsSprite(t){ao.center.set(0,0,0);const e=Qu.distanceTo(t.center);return ao.radius=.7071067811865476+e,ao.applyMatrix4(t.matrixWorld),this.intersectsSphere(ao)}intersectsSphere(t){const e=this.planes,n=t.center,o=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<o)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const o=e[n];if(sa.x=o.normal.x>0?t.max.x:t.min.x,sa.y=o.normal.y>0?t.max.y:t.min.y,sa.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(sa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ju extends as{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Nc=new qe,Tl=new jl,aa=new ss,ra=new F;class ec extends ge{constructor(t=new Ke,e=new ju){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,o=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(o),aa.radius+=s,t.ray.intersectsSphere(aa)===!1)return;Nc.copy(o).invert(),Tl.copy(t.ray).applyMatrix4(Nc);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=n.index,h=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,x=f;g<x;g++){const p=c.getX(g);ra.fromBufferAttribute(h,p),Bc(ra,p,l,o,t,e,this)}}else{const u=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=u,x=f;g<x;g++)ra.fromBufferAttribute(h,g),Bc(ra,g,l,o,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const o=e[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=o.length;s<a;s++){const r=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function Bc(i,t,e,n,o,s,a){const r=Tl.distanceSqToPoint(i);if(r<e){const l=new F;Tl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=o.ray.origin.distanceTo(l);if(c<o.near||c>o.far)return;s.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class td extends Rn{constructor(t=[],e=go,n,o,s,a,r,l,c,d){super(t,e,n,o,s,a,r,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ed extends Rn{constructor(t,e,n,o,s,a,r,l,c){super(t,e,n,o,s,a,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ds extends Rn{constructor(t,e,n=bi,o,s,a,r=En,l=En,c,d=Oi,h=1){if(d!==Oi&&d!==ho)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:h};super(u,o,s,a,r,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Jl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class tf extends Ds{constructor(t,e=bi,n=go,o,s,a=En,r=En,l,c=Oi){const d={width:t,height:t,depth:1},h=[d,d,d,d,d,d];super(t,t,e,n,o,s,a,r,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class nd extends Rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class z extends Ke{constructor(t=1,e=1,n=1,o=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:o,heightSegments:s,depthSegments:a};const r=this;o=Math.floor(o),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],d=[],h=[];let u=0,f=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,o,a,2),g("x","z","y",1,-1,t,n,-e,o,a,3),g("x","y","z",1,-1,t,e,n,o,s,4),g("x","y","z",-1,-1,t,e,-n,o,s,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(d,3)),this.setAttribute("uv",new Ee(h,2));function g(x,p,m,v,w,_,y,S,E,M,T){const C=_/E,N=y/M,D=_/2,U=y/2,I=S/2,B=E+1,Y=M+1;let V=0,Q=0;const G=new F;for(let j=0;j<Y;j++){const st=j*N-U;for(let Rt=0;Rt<B;Rt++){const dt=Rt*C-D;G[x]=dt*v,G[p]=st*w,G[m]=I,c.push(G.x,G.y,G.z),G[x]=0,G[p]=0,G[m]=S>0?1:-1,d.push(G.x,G.y,G.z),h.push(Rt/E),h.push(1-j/M),V+=1}}for(let j=0;j<M;j++)for(let st=0;st<E;st++){const Rt=u+st+B*j,dt=u+st+B*(j+1),pt=u+(st+1)+B*(j+1),Mt=u+(st+1)+B*j;l.push(Rt,dt,Mt),l.push(dt,pt,Mt),Q+=6}r.addGroup(f,Q,T),f+=Q,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new z(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class jn extends Ke{constructor(t=1,e=32,n=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:o},e=Math.max(3,e);const s=[],a=[],r=[],l=[],c=new F,d=new k;a.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const f=n+h/e*o;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),r.push(0,0,1),d.x=(a[u]/t+1)/2,d.y=(a[u+1]/t+1)/2,l.push(d.x,d.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Ee(a,3)),this.setAttribute("normal",new Ee(r,3)),this.setAttribute("uv",new Ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class de extends Ke{constructor(t=1,e=1,n=1,o=32,s=1,a=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:o,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:l};const c=this;o=Math.floor(o),s=Math.floor(s);const d=[],h=[],u=[],f=[];let g=0;const x=[],p=n/2;let m=0;v(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(d),this.setAttribute("position",new Ee(h,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(f,2));function v(){const _=new F,y=new F;let S=0;const E=(e-t)/n;for(let M=0;M<=s;M++){const T=[],C=M/s,N=C*(e-t)+t;for(let D=0;D<=o;D++){const U=D/o,I=U*l+r,B=Math.sin(I),Y=Math.cos(I);y.x=N*B,y.y=-C*n+p,y.z=N*Y,h.push(y.x,y.y,y.z),_.set(B,E,Y).normalize(),u.push(_.x,_.y,_.z),f.push(U,1-C),T.push(g++)}x.push(T)}for(let M=0;M<o;M++)for(let T=0;T<s;T++){const C=x[T][M],N=x[T+1][M],D=x[T+1][M+1],U=x[T][M+1];(t>0||T!==0)&&(d.push(C,N,U),S+=3),(e>0||T!==s-1)&&(d.push(N,D,U),S+=3)}c.addGroup(m,S,0),m+=S}function w(_){const y=g,S=new k,E=new F;let M=0;const T=_===!0?t:e,C=_===!0?1:-1;for(let D=1;D<=o;D++)h.push(0,p*C,0),u.push(0,C,0),f.push(.5,.5),g++;const N=g;for(let D=0;D<=o;D++){const I=D/o*l+r,B=Math.cos(I),Y=Math.sin(I);E.x=T*Y,E.y=p*C,E.z=T*B,h.push(E.x,E.y,E.z),u.push(0,C,0),S.x=B*.5+.5,S.y=Y*.5*C+.5,f.push(S.x,S.y),g++}for(let D=0;D<o;D++){const U=y+D,I=N+D;_===!0?d.push(I,I+1,U):d.push(I+1,I,U),M+=3}c.addGroup(m,M,_===!0?1:2),m+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new de(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ti extends de{constructor(t=1,e=1,n=32,o=1,s=!1,a=0,r=Math.PI*2){super(0,t,e,n,o,s,a,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:o,openEnded:s,thetaStart:a,thetaLength:r}}static fromJSON(t){return new Ti(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class zs extends Ke{constructor(t=[],e=[],n=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:o};const s=[],a=[];r(o),c(n),d(),this.setAttribute("position",new Ee(s,3)),this.setAttribute("normal",new Ee(s.slice(),3)),this.setAttribute("uv",new Ee(a,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function r(v){const w=new F,_=new F,y=new F;for(let S=0;S<e.length;S+=3)f(e[S+0],w),f(e[S+1],_),f(e[S+2],y),l(w,_,y,v)}function l(v,w,_,y){const S=y+1,E=[];for(let M=0;M<=S;M++){E[M]=[];const T=v.clone().lerp(_,M/S),C=w.clone().lerp(_,M/S),N=S-M;for(let D=0;D<=N;D++)D===0&&M===S?E[M][D]=T:E[M][D]=T.clone().lerp(C,D/N)}for(let M=0;M<S;M++)for(let T=0;T<2*(S-M)-1;T++){const C=Math.floor(T/2);T%2===0?(u(E[M][C+1]),u(E[M+1][C]),u(E[M][C])):(u(E[M][C+1]),u(E[M+1][C+1]),u(E[M+1][C]))}}function c(v){const w=new F;for(let _=0;_<s.length;_+=3)w.x=s[_+0],w.y=s[_+1],w.z=s[_+2],w.normalize().multiplyScalar(v),s[_+0]=w.x,s[_+1]=w.y,s[_+2]=w.z}function d(){const v=new F;for(let w=0;w<s.length;w+=3){v.x=s[w+0],v.y=s[w+1],v.z=s[w+2];const _=p(v)/2/Math.PI+.5,y=m(v)/Math.PI+.5;a.push(_,1-y)}g(),h()}function h(){for(let v=0;v<a.length;v+=6){const w=a[v+0],_=a[v+2],y=a[v+4],S=Math.max(w,_,y),E=Math.min(w,_,y);S>.9&&E<.1&&(w<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),y<.2&&(a[v+4]+=1))}}function u(v){s.push(v.x,v.y,v.z)}function f(v,w){const _=v*3;w.x=t[_+0],w.y=t[_+1],w.z=t[_+2]}function g(){const v=new F,w=new F,_=new F,y=new F,S=new k,E=new k,M=new k;for(let T=0,C=0;T<s.length;T+=9,C+=6){v.set(s[T+0],s[T+1],s[T+2]),w.set(s[T+3],s[T+4],s[T+5]),_.set(s[T+6],s[T+7],s[T+8]),S.set(a[C+0],a[C+1]),E.set(a[C+2],a[C+3]),M.set(a[C+4],a[C+5]),y.copy(v).add(w).add(_).divideScalar(3);const N=p(y);x(S,C+0,v,N),x(E,C+2,w,N),x(M,C+4,_,N)}}function x(v,w,_,y){y<0&&v.x===1&&(a[w]=v.x-1),_.x===0&&_.z===0&&(a[w]=y/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zs(t.vertices,t.indices,t.radius,t.detail)}}class uo extends zs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,o=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-o,-n,0,-o,n,0,o,-n,0,o,n,-o,-n,0,-o,n,0,o,-n,0,o,n,0,-n,0,-o,n,0,-o,-n,0,o,n,0,o],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new uo(t.radius,t.detail)}}class Ai{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){pe("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,o=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(o),e.push(s),o=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let o=0;const s=n.length;let a;e?a=e:a=t*n[s-1];let r=0,l=s-1,c;for(;r<=l;)if(o=Math.floor(r+(l-r)/2),c=n[o]-a,c<0)r=o+1;else if(c>0)l=o-1;else{l=o;break}if(o=l,n[o]===a)return o/(s-1);const d=n[o],u=n[o+1]-d,f=(a-d)/u;return(o+f)/(s-1)}getTangent(t,e){let o=t-1e-4,s=t+1e-4;o<0&&(o=0),s>1&&(s=1);const a=this.getPoint(o),r=this.getPoint(s),l=e||(a.isVector2?new k:new F);return l.copy(r).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new F,o=[],s=[],a=[],r=new F,l=new qe;for(let f=0;f<=t;f++){const g=f/t;o[f]=this.getTangentAt(g,new F)}s[0]=new F,a[0]=new F;let c=Number.MAX_VALUE;const d=Math.abs(o[0].x),h=Math.abs(o[0].y),u=Math.abs(o[0].z);d<=c&&(c=d,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),r.crossVectors(o[0],n).normalize(),s[0].crossVectors(o[0],r),a[0].crossVectors(o[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),r.crossVectors(o[f-1],o[f]),r.length()>Number.EPSILON){r.normalize();const g=Math.acos(ye(o[f-1].dot(o[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(r,g))}a[f].crossVectors(o[f],s[f])}if(e===!0){let f=Math.acos(ye(s[0].dot(s[t]),-1,1));f/=t,o[0].dot(r.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(o[g],f*g)),a[g].crossVectors(o[g],s[g])}return{tangents:o,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class nc extends Ai{constructor(t=0,e=0,n=1,o=1,s=0,a=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=o,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=r,this.aRotation=l}getPoint(t,e=new k){const n=e,o=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=o;for(;s>o;)s-=o;s<Number.EPSILON&&(a?s=0:s=o),this.aClockwise===!0&&!a&&(s===o?s=-o:s=s-o);const r=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(r),c=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*d-f*h+this.aX,c=u*h+f*d+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ef extends nc{constructor(t,e,n,o,s,a){super(t,e,n,n,o,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ic(){let i=0,t=0,e=0,n=0;function o(s,a,r,l){i=s,t=r,e=-3*s+3*a-2*r-l,n=2*s-2*a+r+l}return{initCatmullRom:function(s,a,r,l,c){o(a,r,c*(r-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,r,l,c,d,h){let u=(a-s)/c-(r-s)/(c+d)+(r-a)/d,f=(r-a)/d-(l-a)/(d+h)+(l-r)/h;u*=d,f*=d,o(a,r,u,f)},calc:function(s){const a=s*s,r=a*s;return i+t*s+e*a+n*r}}}const Fc=new F,kc=new F,yr=new ic,br=new ic,Er=new ic;class Us extends Ai{constructor(t=[],e=!1,n="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=o}getPoint(t,e=new F){const n=e,o=this.points,s=o.length,a=(s-(this.closed?0:1))*t;let r=Math.floor(a),l=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/s)+1)*s:l===0&&r===s-1&&(r=s-2,l=1);let c,d;this.closed||r>0?c=o[(r-1)%s]:(kc.subVectors(o[0],o[1]).add(o[0]),c=kc);const h=o[r%s],u=o[(r+1)%s];if(this.closed||r+2<s?d=o[(r+2)%s]:(Fc.subVectors(o[s-1],o[s-2]).add(o[s-1]),d=Fc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(d),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),yr.initNonuniformCatmullRom(c.x,h.x,u.x,d.x,g,x,p),br.initNonuniformCatmullRom(c.y,h.y,u.y,d.y,g,x,p),Er.initNonuniformCatmullRom(c.z,h.z,u.z,d.z,g,x,p)}else this.curveType==="catmullrom"&&(yr.initCatmullRom(c.x,h.x,u.x,d.x,this.tension),br.initCatmullRom(c.y,h.y,u.y,d.y,this.tension),Er.initCatmullRom(c.z,h.z,u.z,d.z,this.tension));return n.set(yr.calc(l),br.calc(l),Er.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const o=this.points[e];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(new F().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Oc(i,t,e,n,o){const s=(n-t)*.5,a=(o-e)*.5,r=i*i,l=i*r;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*r+s*i+e}function nf(i,t){const e=1-i;return e*e*t}function of(i,t){return 2*(1-i)*i*t}function sf(i,t){return i*i*t}function Ts(i,t,e,n){return nf(i,t)+of(i,e)+sf(i,n)}function af(i,t){const e=1-i;return e*e*e*t}function rf(i,t){const e=1-i;return 3*e*e*i*t}function lf(i,t){return 3*(1-i)*i*i*t}function cf(i,t){return i*i*i*t}function As(i,t,e,n,o){return af(i,t)+rf(i,e)+lf(i,n)+cf(i,o)}class id extends Ai{constructor(t=new k,e=new k,n=new k,o=new k){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=o}getPoint(t,e=new k){const n=e,o=this.v0,s=this.v1,a=this.v2,r=this.v3;return n.set(As(t,o.x,s.x,a.x,r.x),As(t,o.y,s.y,a.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class hf extends Ai{constructor(t=new F,e=new F,n=new F,o=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=o}getPoint(t,e=new F){const n=e,o=this.v0,s=this.v1,a=this.v2,r=this.v3;return n.set(As(t,o.x,s.x,a.x,r.x),As(t,o.y,s.y,a.y,r.y),As(t,o.z,s.z,a.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class od extends Ai{constructor(t=new k,e=new k){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new k){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class df extends Ai{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class sd extends Ai{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){const n=e,o=this.v0,s=this.v1,a=this.v2;return n.set(Ts(t,o.x,s.x,a.x),Ts(t,o.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ad extends Ai{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){const n=e,o=this.v0,s=this.v1,a=this.v2;return n.set(Ts(t,o.x,s.x,a.x),Ts(t,o.y,s.y,a.y),Ts(t,o.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rd extends Ai{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new k){const n=e,o=this.points,s=(o.length-1)*t,a=Math.floor(s),r=s-a,l=o[a===0?a:a-1],c=o[a],d=o[a>o.length-2?o.length-1:a+1],h=o[a>o.length-3?o.length-1:a+2];return n.set(Oc(r,l.x,c.x,d.x,h.x),Oc(r,l.y,c.y,d.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const o=this.points[e];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(new k().fromArray(o))}return this}}var Va=Object.freeze({__proto__:null,ArcCurve:ef,CatmullRomCurve3:Us,CubicBezierCurve:id,CubicBezierCurve3:hf,EllipseCurve:nc,LineCurve:od,LineCurve3:df,QuadraticBezierCurve:sd,QuadraticBezierCurve3:ad,SplineCurve:rd});class uf extends Ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Va[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),o=this.getCurveLengths();let s=0;for(;s<o.length;){if(o[s]>=n){const a=o[s]-n,r=this.curves[s],l=r.getLength(),c=l===0?0:1-a/l;return r.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,o=this.curves.length;n<o;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let o=0,s=this.curves;o<s.length;o++){const a=s[o],r=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(r);for(let c=0;c<l.length;c++){const d=l[c];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const o=t.curves[e];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const o=this.curves[e];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const o=t.curves[e];this.curves.push(new Va[o.type]().fromJSON(o))}return this}}class zc extends uf{constructor(t){super(),this.type="Path",this.currentPoint=new k,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new od(this.currentPoint.clone(),new k(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,o){const s=new sd(this.currentPoint.clone(),new k(t,e),new k(n,o));return this.curves.push(s),this.currentPoint.set(n,o),this}bezierCurveTo(t,e,n,o,s,a){const r=new id(this.currentPoint.clone(),new k(t,e),new k(n,o),new k(s,a));return this.curves.push(r),this.currentPoint.set(s,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new rd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,o,s,a){const r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+r,e+l,n,o,s,a),this}absarc(t,e,n,o,s,a){return this.absellipse(t,e,n,n,o,s,a),this}ellipse(t,e,n,o,s,a,r,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+c,e+d,n,o,s,a,r,l),this}absellipse(t,e,n,o,s,a,r,l){const c=new nc(t,e,n,o,s,a,r,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ze extends zc{constructor(t){super(t),this.uuid=Mo(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,o=this.holes.length;n<o;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const o=t.holes[e];this.holes.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const o=this.holes[e];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const o=t.holes[e];this.holes.push(new zc().fromJSON(o))}return this}}function ff(i,t,e=2){const n=t&&t.length,o=n?t[0]*e:i.length;let s=ld(i,0,o,e,!0);const a=[];if(!s||s.next===s.prev)return a;let r,l,c;if(n&&(s=vf(i,t,s,e)),i.length>80*e){r=i[0],l=i[1];let d=r,h=l;for(let u=e;u<o;u+=e){const f=i[u],g=i[u+1];f<r&&(r=f),g<l&&(l=g),f>d&&(d=f),g>h&&(h=g)}c=Math.max(d-r,h-l),c=c!==0?32767/c:0}return Ns(s,a,e,r,l,c,0),a}function ld(i,t,e,n,o){let s;if(o===Pf(i,t,e,n)>0)for(let a=t;a<e;a+=n)s=Gc(a/n|0,i[a],i[a+1],s);else for(let a=e-n;a>=t;a-=n)s=Gc(a/n|0,i[a],i[a+1],s);return s&&es(s,s.next)&&(Fs(s),s=s.next),s}function _o(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(es(e,e.next)||on(e.prev,e,e.next)===0)){if(Fs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ns(i,t,e,n,o,s,a){if(!i)return;!a&&s&&yf(i,n,o,s);let r=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(s?mf(i,n,o,s):pf(i)){t.push(l.i,i.i,c.i),Fs(i),i=c.next,r=c.next;continue}if(i=c,i===r){a?a===1?(i=gf(_o(i),t),Ns(i,t,e,n,o,s,2)):a===2&&xf(i,t,e,n,o,s):Ns(_o(i),t,e,n,o,s,1);break}}}function pf(i){const t=i.prev,e=i,n=i.next;if(on(t,e,n)>=0)return!1;const o=t.x,s=e.x,a=n.x,r=t.y,l=e.y,c=n.y,d=Math.min(o,s,a),h=Math.min(r,l,c),u=Math.max(o,s,a),f=Math.max(r,l,c);let g=n.next;for(;g!==t;){if(g.x>=d&&g.x<=u&&g.y>=h&&g.y<=f&&Ms(o,r,s,l,a,c,g.x,g.y)&&on(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function mf(i,t,e,n){const o=i.prev,s=i,a=i.next;if(on(o,s,a)>=0)return!1;const r=o.x,l=s.x,c=a.x,d=o.y,h=s.y,u=a.y,f=Math.min(r,l,c),g=Math.min(d,h,u),x=Math.max(r,l,c),p=Math.max(d,h,u),m=Al(f,g,t,e,n),v=Al(x,p,t,e,n);let w=i.prevZ,_=i.nextZ;for(;w&&w.z>=m&&_&&_.z<=v;){if(w.x>=f&&w.x<=x&&w.y>=g&&w.y<=p&&w!==o&&w!==a&&Ms(r,d,l,h,c,u,w.x,w.y)&&on(w.prev,w,w.next)>=0||(w=w.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=p&&_!==o&&_!==a&&Ms(r,d,l,h,c,u,_.x,_.y)&&on(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;w&&w.z>=m;){if(w.x>=f&&w.x<=x&&w.y>=g&&w.y<=p&&w!==o&&w!==a&&Ms(r,d,l,h,c,u,w.x,w.y)&&on(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=p&&_!==o&&_!==a&&Ms(r,d,l,h,c,u,_.x,_.y)&&on(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function gf(i,t){let e=i;do{const n=e.prev,o=e.next.next;!es(n,o)&&hd(n,e,e.next,o)&&Bs(n,o)&&Bs(o,n)&&(t.push(n.i,e.i,o.i),Fs(e),Fs(e.next),e=i=o),e=e.next}while(e!==i);return _o(e)}function xf(i,t,e,n,o,s){let a=i;do{let r=a.next.next;for(;r!==a.prev;){if(a.i!==r.i&&Tf(a,r)){let l=dd(a,r);a=_o(a,a.next),l=_o(l,l.next),Ns(a,t,e,n,o,s,0),Ns(l,t,e,n,o,s,0);return}r=r.next}a=a.next}while(a!==i)}function vf(i,t,e,n){const o=[];for(let s=0,a=t.length;s<a;s++){const r=t[s]*n,l=s<a-1?t[s+1]*n:i.length,c=ld(i,r,l,n,!1);c===c.next&&(c.steiner=!0),o.push(Ef(c))}o.sort(_f);for(let s=0;s<o.length;s++)e=Mf(o[s],e);return e}function _f(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),o=(t.next.y-t.y)/(t.next.x-t.x);e=n-o}return e}function Mf(i,t){const e=wf(i,t);if(!e)return t;const n=dd(e,i);return _o(n,n.next),_o(e,e.next)}function wf(i,t){let e=t;const n=i.x,o=i.y;let s=-1/0,a;if(es(i,e))return e;do{if(es(i,e.next))return e.next;if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const h=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>s&&(s=h,a=e.x<e.next.x?e:e.next,h===n))return a}e=e.next}while(e!==t);if(!a)return null;const r=a,l=a.x,c=a.y;let d=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&cd(o<c?n:s,o,l,c,o<c?s:n,o,e.x,e.y)){const h=Math.abs(o-e.y)/(n-e.x);Bs(e,i)&&(h<d||h===d&&(e.x>a.x||e.x===a.x&&Sf(a,e)))&&(a=e,d=h)}e=e.next}while(e!==r);return a}function Sf(i,t){return on(i.prev,i,t.prev)<0&&on(t.next,i,i.next)<0}function yf(i,t,e,n){let o=i;do o.z===0&&(o.z=Al(o.x,o.y,t,e,n)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==i);o.prevZ.nextZ=null,o.prevZ=null,bf(o)}function bf(i){let t,e=1;do{let n=i,o;i=null;let s=null;for(t=0;n;){t++;let a=n,r=0;for(let c=0;c<e&&(r++,a=a.nextZ,!!a);c++);let l=e;for(;r>0||l>0&&a;)r!==0&&(l===0||!a||n.z<=a.z)?(o=n,n=n.nextZ,r--):(o=a,a=a.nextZ,l--),s?s.nextZ=o:i=o,o.prevZ=s,s=o;n=a}s.nextZ=null,e*=2}while(t>1);return i}function Al(i,t,e,n,o){return i=(i-e)*o|0,t=(t-n)*o|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ef(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function cd(i,t,e,n,o,s,a,r){return(o-a)*(t-r)>=(i-a)*(s-r)&&(i-a)*(n-r)>=(e-a)*(t-r)&&(e-a)*(s-r)>=(o-a)*(n-r)}function Ms(i,t,e,n,o,s,a,r){return!(i===a&&t===r)&&cd(i,t,e,n,o,s,a,r)}function Tf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Af(i,t)&&(Bs(i,t)&&Bs(t,i)&&Cf(i,t)&&(on(i.prev,i,t.prev)||on(i,t.prev,t))||es(i,t)&&on(i.prev,i,i.next)>0&&on(t.prev,t,t.next)>0)}function on(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function es(i,t){return i.x===t.x&&i.y===t.y}function hd(i,t,e,n){const o=ca(on(i,t,e)),s=ca(on(i,t,n)),a=ca(on(e,n,i)),r=ca(on(e,n,t));return!!(o!==s&&a!==r||o===0&&la(i,e,t)||s===0&&la(i,n,t)||a===0&&la(e,i,n)||r===0&&la(e,t,n))}function la(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ca(i){return i>0?1:i<0?-1:0}function Af(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&hd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Bs(i,t){return on(i.prev,i,i.next)<0?on(i,t,i.next)>=0&&on(i,i.prev,t)>=0:on(i,t,i.prev)<0||on(i,i.next,t)<0}function Cf(i,t){let e=i,n=!1;const o=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&o<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function dd(i,t){const e=Cl(i.i,i.x,i.y),n=Cl(t.i,t.x,t.y),o=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=o,o.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Gc(i,t,e,n){const o=Cl(i,t,e);return n?(o.next=n.next,o.prev=n,n.next.prev=o,n.next=o):(o.prev=o,o.next=o),o}function Fs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Cl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pf(i,t,e,n){let o=0;for(let s=t,a=e-n;s<e;s+=n)o+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return o}class Rf{static triangulate(t,e,n=2){return ff(t,e,n)}}class Xo{static area(t){const e=t.length;let n=0;for(let o=e-1,s=0;s<e;o=s++)n+=t[o].x*t[s].y-t[s].x*t[o].y;return n*.5}static isClockWise(t){return Xo.area(t)<0}static triangulateShape(t,e){const n=[],o=[],s=[];Hc(t),Vc(n,t);let a=t.length;e.forEach(Hc);for(let l=0;l<e.length;l++)o.push(a),a+=e[l].length,Vc(n,e[l]);const r=Rf.triangulate(n,o);for(let l=0;l<r.length;l+=3)s.push(r.slice(l,l+3));return s}}function Hc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Vc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class ze extends Ke{constructor(t=new Ze([new k(.5,.5),new k(-.5,.5),new k(-.5,-.5),new k(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,o=[],s=[];for(let r=0,l=t.length;r<l;r++){const c=t[r];a(c)}this.setAttribute("position",new Ee(o,3)),this.setAttribute("uv",new Ee(s,2)),this.computeVertexNormals();function a(r){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:If;let w,_=!1,y,S,E,M;if(m){w=m.getSpacedPoints(d),_=!0,u=!1;const lt=m.isCatmullRomCurve3?m.closed:!1;y=m.computeFrenetFrames(d,lt),S=new F,E=new F,M=new F}u||(p=0,f=0,g=0,x=0);const T=r.extractPoints(c);let C=T.shape;const N=T.holes;if(!Xo.isClockWise(C)){C=C.reverse();for(let lt=0,rt=N.length;lt<rt;lt++){const gt=N[lt];Xo.isClockWise(gt)&&(N[lt]=gt.reverse())}}function U(lt){const gt=10000000000000001e-36;let vt=lt[0];for(let q=1;q<=lt.length;q++){const W=q%lt.length,ut=lt[W],ot=ut.x-vt.x,$=ut.y-vt.y,P=ot*ot+$*$,bt=Math.max(Math.abs(ut.x),Math.abs(ut.y),Math.abs(vt.x),Math.abs(vt.y)),Pt=gt*bt*bt;if(P<=Pt){lt.splice(W,1),q--;continue}vt=ut}}U(C),N.forEach(U);const I=N.length,B=C;for(let lt=0;lt<I;lt++){const rt=N[lt];C=C.concat(rt)}function Y(lt,rt,gt){return rt||Ne("ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(rt,gt)}const V=C.length;function Q(lt,rt,gt){let vt,q,W;const ut=lt.x-rt.x,ot=lt.y-rt.y,$=gt.x-lt.x,P=gt.y-lt.y,bt=ut*ut+ot*ot,Pt=ut*P-ot*$;if(Math.abs(Pt)>Number.EPSILON){const L=Math.sqrt(bt),b=Math.sqrt($*$+P*P),O=rt.x-ot/L,H=rt.y+ut/L,J=gt.x-P/b,Tt=gt.y+$/b,St=((J-O)*P-(Tt-H)*$)/(ut*P-ot*$);vt=O+ut*St-lt.x,q=H+ot*St-lt.y;const ct=vt*vt+q*q;if(ct<=2)return new k(vt,q);W=Math.sqrt(ct/2)}else{let L=!1;ut>Number.EPSILON?$>Number.EPSILON&&(L=!0):ut<-Number.EPSILON?$<-Number.EPSILON&&(L=!0):Math.sign(ot)===Math.sign(P)&&(L=!0),L?(vt=-ot,q=ut,W=Math.sqrt(bt)):(vt=ut,q=ot,W=Math.sqrt(bt/2))}return new k(vt/W,q/W)}const G=[];for(let lt=0,rt=B.length,gt=rt-1,vt=lt+1;lt<rt;lt++,gt++,vt++)gt===rt&&(gt=0),vt===rt&&(vt=0),G[lt]=Q(B[lt],B[gt],B[vt]);const j=[];let st,Rt=G.concat();for(let lt=0,rt=I;lt<rt;lt++){const gt=N[lt];st=[];for(let vt=0,q=gt.length,W=q-1,ut=vt+1;vt<q;vt++,W++,ut++)W===q&&(W=0),ut===q&&(ut=0),st[vt]=Q(gt[vt],gt[W],gt[ut]);j.push(st),Rt=Rt.concat(st)}let dt;if(p===0)dt=Xo.triangulateShape(B,N);else{const lt=[],rt=[];for(let gt=0;gt<p;gt++){const vt=gt/p,q=f*Math.cos(vt*Math.PI/2),W=g*Math.sin(vt*Math.PI/2)+x;for(let ut=0,ot=B.length;ut<ot;ut++){const $=Y(B[ut],G[ut],W);_t($.x,$.y,-q),vt===0&&lt.push($)}for(let ut=0,ot=I;ut<ot;ut++){const $=N[ut];st=j[ut];const P=[];for(let bt=0,Pt=$.length;bt<Pt;bt++){const L=Y($[bt],st[bt],W);_t(L.x,L.y,-q),vt===0&&P.push(L)}vt===0&&rt.push(P)}}dt=Xo.triangulateShape(lt,rt)}const pt=dt.length,Mt=g+x;for(let lt=0;lt<V;lt++){const rt=u?Y(C[lt],Rt[lt],Mt):C[lt];_?(E.copy(y.normals[0]).multiplyScalar(rt.x),S.copy(y.binormals[0]).multiplyScalar(rt.y),M.copy(w[0]).add(E).add(S),_t(M.x,M.y,M.z)):_t(rt.x,rt.y,0)}for(let lt=1;lt<=d;lt++)for(let rt=0;rt<V;rt++){const gt=u?Y(C[rt],Rt[rt],Mt):C[rt];_?(E.copy(y.normals[lt]).multiplyScalar(gt.x),S.copy(y.binormals[lt]).multiplyScalar(gt.y),M.copy(w[lt]).add(E).add(S),_t(M.x,M.y,M.z)):_t(gt.x,gt.y,h/d*lt)}for(let lt=p-1;lt>=0;lt--){const rt=lt/p,gt=f*Math.cos(rt*Math.PI/2),vt=g*Math.sin(rt*Math.PI/2)+x;for(let q=0,W=B.length;q<W;q++){const ut=Y(B[q],G[q],vt);_t(ut.x,ut.y,h+gt)}for(let q=0,W=N.length;q<W;q++){const ut=N[q];st=j[q];for(let ot=0,$=ut.length;ot<$;ot++){const P=Y(ut[ot],st[ot],vt);_?_t(P.x,P.y+w[d-1].y,w[d-1].x+gt):_t(P.x,P.y,h+gt)}}}Nt(),K();function Nt(){const lt=o.length/3;if(u){let rt=0,gt=V*rt;for(let vt=0;vt<pt;vt++){const q=dt[vt];Lt(q[2]+gt,q[1]+gt,q[0]+gt)}rt=d+p*2,gt=V*rt;for(let vt=0;vt<pt;vt++){const q=dt[vt];Lt(q[0]+gt,q[1]+gt,q[2]+gt)}}else{for(let rt=0;rt<pt;rt++){const gt=dt[rt];Lt(gt[2],gt[1],gt[0])}for(let rt=0;rt<pt;rt++){const gt=dt[rt];Lt(gt[0]+V*d,gt[1]+V*d,gt[2]+V*d)}}n.addGroup(lt,o.length/3-lt,0)}function K(){const lt=o.length/3;let rt=0;it(B,rt),rt+=B.length;for(let gt=0,vt=N.length;gt<vt;gt++){const q=N[gt];it(q,rt),rt+=q.length}n.addGroup(lt,o.length/3-lt,1)}function it(lt,rt){let gt=lt.length;for(;--gt>=0;){const vt=gt;let q=gt-1;q<0&&(q=lt.length-1);for(let W=0,ut=d+p*2;W<ut;W++){const ot=V*W,$=V*(W+1),P=rt+vt+ot,bt=rt+q+ot,Pt=rt+q+$,L=rt+vt+$;wt(P,bt,Pt,L)}}}function _t(lt,rt,gt){l.push(lt),l.push(rt),l.push(gt)}function Lt(lt,rt,gt){Dt(lt),Dt(rt),Dt(gt);const vt=o.length/3,q=v.generateTopUV(n,o,vt-3,vt-2,vt-1);Yt(q[0]),Yt(q[1]),Yt(q[2])}function wt(lt,rt,gt,vt){Dt(lt),Dt(rt),Dt(vt),Dt(rt),Dt(gt),Dt(vt);const q=o.length/3,W=v.generateSideWallUV(n,o,q-6,q-3,q-2,q-1);Yt(W[0]),Yt(W[1]),Yt(W[3]),Yt(W[1]),Yt(W[2]),Yt(W[3])}function Dt(lt){o.push(l[lt*3+0]),o.push(l[lt*3+1]),o.push(l[lt*3+2])}function Yt(lt){s.push(lt.x),s.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Lf(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,a=t.shapes.length;s<a;s++){const r=e[t.shapes[s]];n.push(r)}const o=t.options.extrudePath;return o!==void 0&&(t.options.extrudePath=new Va[o.type]().fromJSON(o)),new ze(n,t.options)}}const If={generateTopUV:function(i,t,e,n,o){const s=t[e*3],a=t[e*3+1],r=t[n*3],l=t[n*3+1],c=t[o*3],d=t[o*3+1];return[new k(s,a),new k(r,l),new k(c,d)]},generateSideWallUV:function(i,t,e,n,o,s){const a=t[e*3],r=t[e*3+1],l=t[e*3+2],c=t[n*3],d=t[n*3+1],h=t[n*3+2],u=t[o*3],f=t[o*3+1],g=t[o*3+2],x=t[s*3],p=t[s*3+1],m=t[s*3+2];return Math.abs(r-d)<Math.abs(a-c)?[new k(a,1-l),new k(c,1-h),new k(u,1-g),new k(x,1-m)]:[new k(r,1-l),new k(d,1-h),new k(f,1-g),new k(p,1-m)]}};function Lf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,o=i.length;n<o;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ks extends zs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,o=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ks(t.radius,t.detail)}}class Nn extends Ke{constructor(t=[new k(0,-.5),new k(.5,0),new k(0,.5)],e=12,n=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:o},e=Math.floor(e),o=ye(o,0,Math.PI*2);const s=[],a=[],r=[],l=[],c=[],d=1/e,h=new F,u=new k,f=new F,g=new F,x=new F;let p=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let v=0;v<=e;v++){const w=n+v*d*o,_=Math.sin(w),y=Math.cos(w);for(let S=0;S<=t.length-1;S++){h.x=t[S].x*_,h.y=t[S].y,h.z=t[S].x*y,a.push(h.x,h.y,h.z),u.x=v/e,u.y=S/(t.length-1),r.push(u.x,u.y);const E=l[3*S+0]*_,M=l[3*S+1],T=l[3*S+0]*y;c.push(E,M,T)}}for(let v=0;v<e;v++)for(let w=0;w<t.length-1;w++){const _=w+v*t.length,y=_,S=_+t.length,E=_+t.length+1,M=_+1;s.push(y,S,M),s.push(E,M,S)}this.setIndex(s),this.setAttribute("position",new Ee(a,3)),this.setAttribute("uv",new Ee(r,2)),this.setAttribute("normal",new Ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nn(t.points,t.segments,t.phiStart,t.phiLength)}}class oc extends zs{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],o=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,o,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new oc(t.radius,t.detail)}}class tn extends Ke{constructor(t=1,e=1,n=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:o};const s=t/2,a=e/2,r=Math.floor(n),l=Math.floor(o),c=r+1,d=l+1,h=t/r,u=e/l,f=[],g=[],x=[],p=[];for(let m=0;m<d;m++){const v=m*u-a;for(let w=0;w<c;w++){const _=w*h-s;g.push(_,-v,0),x.push(0,0,1),p.push(w/r),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<r;v++){const w=v+c*m,_=v+c*(m+1),y=v+1+c*(m+1),S=v+1+c*m;f.push(w,_,S),f.push(_,y,S)}this.setIndex(f),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(x,3)),this.setAttribute("uv",new Ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Jn extends Ke{constructor(t=.5,e=1,n=32,o=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:o,thetaStart:s,thetaLength:a},n=Math.max(3,n),o=Math.max(1,o);const r=[],l=[],c=[],d=[];let h=t;const u=(e-t)/o,f=new F,g=new k;for(let x=0;x<=o;x++){for(let p=0;p<=n;p++){const m=s+p/n*a;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,d.push(g.x,g.y)}h+=u}for(let x=0;x<o;x++){const p=x*(n+1);for(let m=0;m<n;m++){const v=m+p,w=v,_=v+n+1,y=v+n+2,S=v+1;r.push(w,_,S),r.push(_,y,S)}}this.setIndex(r),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jn(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class yi extends Ke{constructor(t=1,e=32,n=16,o=0,s=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:o,phiLength:s,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+r,Math.PI);let c=0;const d=[],h=new F,u=new F,f=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){const v=[],w=m/n,_=a+w*r,y=t*Math.cos(_),S=Math.sqrt(t*t-y*y);let E=0;m===0&&a===0?E=.5/e:m===n&&l===Math.PI&&(E=-.5/e);for(let M=0;M<=e;M++){const T=M/e,C=o+T*s;h.x=-S*Math.cos(C),h.y=y,h.z=S*Math.sin(C),g.push(h.x,h.y,h.z),u.copy(h).normalize(),x.push(u.x,u.y,u.z),p.push(T+E,1-w),v.push(c++)}d.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){const w=d[m][v+1],_=d[m][v],y=d[m+1][v],S=d[m+1][v+1];(m!==0||a>0)&&f.push(w,_,S),(m!==n-1||l<Math.PI)&&f.push(_,y,S)}this.setIndex(f),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(x,3)),this.setAttribute("uv",new Ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class mi extends Ke{constructor(t=1,e=.4,n=12,o=48,s=Math.PI*2,a=0,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:o,arc:s,thetaStart:a,thetaLength:r},n=Math.floor(n),o=Math.floor(o);const l=[],c=[],d=[],h=[],u=new F,f=new F,g=new F;for(let x=0;x<=n;x++){const p=a+x/n*r;for(let m=0;m<=o;m++){const v=m/o*s;f.x=(t+e*Math.cos(p))*Math.cos(v),f.y=(t+e*Math.cos(p))*Math.sin(v),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),g.subVectors(f,u).normalize(),d.push(g.x,g.y,g.z),h.push(m/o),h.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=o;p++){const m=(o+1)*x+p-1,v=(o+1)*(x-1)+p-1,w=(o+1)*(x-1)+p,_=(o+1)*x+p;l.push(m,v,_),l.push(v,w,_)}this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(d,3)),this.setAttribute("uv",new Ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Wa extends Ke{constructor(t=new ad(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,o=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:o,closed:s};const a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const r=new F,l=new F,c=new k;let d=new F;const h=[],u=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ee(h,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(f,2));function x(){for(let w=0;w<e;w++)p(w);p(s===!1?e:0),v(),m()}function p(w){d=t.getPointAt(w/e,d);const _=a.normals[w],y=a.binormals[w];for(let S=0;S<=o;S++){const E=S/o*Math.PI*2,M=Math.sin(E),T=-Math.cos(E);l.x=T*_.x+M*y.x,l.y=T*_.y+M*y.y,l.z=T*_.z+M*y.z,l.normalize(),u.push(l.x,l.y,l.z),r.x=d.x+n*l.x,r.y=d.y+n*l.y,r.z=d.z+n*l.z,h.push(r.x,r.y,r.z)}}function m(){for(let w=1;w<=e;w++)for(let _=1;_<=o;_++){const y=(o+1)*(w-1)+(_-1),S=(o+1)*w+(_-1),E=(o+1)*w+_,M=(o+1)*(w-1)+_;g.push(y,S,M),g.push(S,E,M)}}function v(){for(let w=0;w<=e;w++)for(let _=0;_<=o;_++)c.x=w/e,c.y=_/o,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Wa(new Va[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function ns(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const o=i[e][n];if(Wc(o))o.isRenderTargetTexture?(pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=o.clone();else if(Array.isArray(o))if(Wc(o[0])){const s=[];for(let a=0,r=o.length;a<r;a++)s[a]=o[a].clone();t[e][n]=s}else t[e][n]=o.slice();else t[e][n]=o}}return t}function Dn(i){const t={};for(let e=0;e<i.length;e++){const n=ns(i[e]);for(const o in n)t[o]=n[o]}return t}function Wc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Df(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ud(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}const is={clone:ns,merge:Dn};var Uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Je extends as{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uf,this.fragmentShader=Nf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=Df(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const o in this.uniforms){const a=this.uniforms[o].value;a&&a.isTexture?e.uniforms[o]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[o]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[o]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[o]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[o]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[o]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[o]={type:"m4",value:a.toArray()}:e.uniforms[o]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const o in this.extensions)this.extensions[o]===!0&&(n[o]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const o=t.uniforms[n];switch(this.uniforms[n]={},o.type){case"t":this.uniforms[n].value=e[o.value]||null;break;case"c":this.uniforms[n].value=new $t().setHex(o.value);break;case"v2":this.uniforms[n].value=new k().fromArray(o.value);break;case"v3":this.uniforms[n].value=new F().fromArray(o.value);break;case"v4":this.uniforms[n].value=new nn().fromArray(o.value);break;case"m3":this.uniforms[n].value=new we().fromArray(o.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(o.value);break;default:this.uniforms[n].value=o.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class fd extends Je{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ue extends as{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new k(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Bf extends as{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=eu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ff extends as{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class qa extends ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class kf extends qa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Tr=new qe,Xc=new F,Yc=new F;class sc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new k(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tc,this._frameExtents=new k(1,1),this._viewportCount=1,this._viewports=[new nn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Xc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xc),Yc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,o){Tr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Tr,t.coordinateSystem,t.reversedDepth);const s=this._frameExtents,a=o?o.z/s.x:1,r=o?o.w/s.y:1,l=o?o.x/s.x:0,c=o?o.y/s.y:0;t.coordinateSystem===Ls||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*r,0,.5*r+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*r,0,.5*r+c,0,0,.5,.5,0,0,0,1),e.multiply(Tr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ha=new F,da=new ji,gi=new F;class pd extends ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ha,da,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,da,gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ha,da,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,da,gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Zi=new F,Zc=new k,qc=new k;class Hn extends pd{constructor(t=50,e=1,n=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ts*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(bs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ts*2*Math.atan(Math.tan(bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z)}getViewSize(t,e){return this.getViewBounds(t,Zc,qc),e.subVectors(qc,Zc)}setViewOffset(t,e,n,o,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(bs*.5*this.fov)/this.zoom,n=2*e,o=this.aspect*n,s=-.5*o;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*o/l,e-=a.offsetY*n/c,o*=a.width/l,n*=a.height/c}const r=this.filmOffset;r!==0&&(s+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Of extends sc{constructor(){super(new Hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=ts*2*t.angle*this.focus,o=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||o!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=o,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class zf extends qa{constructor(t,e,n=0,o=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.distance=n,this.angle=o,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Of}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class Gf extends sc{constructor(){super(new Hn(90,1,.5,500)),this.isPointLightShadow=!0}}class md extends qa{constructor(t,e,n=0,o=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=o,this.shadow=new Gf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Ka extends pd{constructor(t=-1,e=1,n=1,o=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=o,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,o,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let s=n-t,a=n+t,r=o+e,l=o-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,r-=d*this.view.offsetY,l=r-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,r,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Hf extends sc{constructor(){super(new Ka(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Vf extends qa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.shadow=new Hf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const No=-90,Bo=1;class Wf extends ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Hn(No,Bo,t,e);o.layers=this.layers,this.add(o);const s=new Hn(No,Bo,t,e);s.layers=this.layers,this.add(s);const a=new Hn(No,Bo,t,e);a.layers=this.layers,this.add(a);const r=new Hn(No,Bo,t,e);r.layers=this.layers,this.add(r);const l=new Hn(No,Bo,t,e);l.layers=this.layers,this.add(l);const c=new Hn(No,Bo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,o,s,a,r,l]=e;for(const c of e)this.remove(c);if(t===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ls)n.up.set(0,-1,0),n.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,r,l,c,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,o),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,o),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,o),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,3,o),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,o),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,o),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Xf extends Hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class ac{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Yf.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Yf(){this._document.hidden===!1&&this.reset()}class Kc{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ye(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ye(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class gd{static{gd.prototype.isMatrix2=!0}constructor(t,e,n,o){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,o)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,o){const s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=o,this}}class xd extends to{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function $c(i,t,e,n){const o=Zf(n);switch(e){case Wh:return i*t;case Wl:return i*t/o.components*o.byteLength;case Xl:return i*t/o.components*o.byteLength;case xo:return i*t*2/o.components*o.byteLength;case Yl:return i*t*2/o.components*o.byteLength;case Xh:return i*t*3/o.components*o.byteLength;case pi:return i*t*4/o.components*o.byteLength;case Zl:return i*t*4/o.components*o.byteLength;case La:case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ua:case Na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $r:case Qr:return Math.max(i,16)*Math.max(t,8)/4;case Kr:case Jr:return Math.max(i,8)*Math.max(t,8)/2;case jr:case tl:case nl:case il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case el:case ka:case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case dl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case xl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _l:case Ml:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Sl:case yl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Oa:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zf(i){switch(i){case Qn:case zh:return{byteLength:1,components:1};case Rs:case Gh:case Fn:return{byteLength:2,components:1};case Hl:case Vl:return{byteLength:2,components:4};case bi:case Gl:case fi:return{byteLength:4,components:1};case Hh:case Vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ul}}));typeof window<"u"&&(window.__THREE__?pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ul);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function vd(){let i=null,t=!1,e=null,n=null;function o(s,a){n=i.requestAnimationFrame(o),e(s,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(o),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function qf(i){const t=new WeakMap;function e(r,l){const c=r.array,d=r.usage,h=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,d),r.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:h}}function n(r,l,c){const d=l.array,h=l.updateRanges;if(i.bindBuffer(c,r),h.length===0)i.bufferSubData(c,0,d);else{h.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<h.length;f++){const g=h[u],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,h[u]=x)}h.length=u+1;for(let f=0,g=h.length;f<g;f++){const x=h[f];i.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function o(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function s(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(i.deleteBuffer(l.buffer),t.delete(r))}function a(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const d=t.get(r);(!d||d.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,r,l),c.version=r.version}}return{get:o,remove:s,update:a}}var Kf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$f=`#ifdef USE_ALPHAHASH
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
#endif`,Jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ep=`#ifdef USE_AOMAP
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
#endif`,np=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ip=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,op=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lp=`#ifdef USE_IRIDESCENCE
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
#endif`,cp=`#ifdef USE_BUMPMAP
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
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,vp=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,_p=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mp=`vec3 transformedNormal = objectNormal;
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
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ep="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ap=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Cp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ip=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Up=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bp=`#ifdef USE_GRADIENTMAP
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
}`,Fp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zp=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Gp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Hp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Zp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,qp=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$p=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jp=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s0=`#if defined( USE_POINTS_UV )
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
#endif`,a0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,r0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,h0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`#ifdef USE_MORPHTARGETS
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
#endif`,u0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,p0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,v0=`#ifdef USE_NORMALMAP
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
#endif`,_0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,y0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,E0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,P0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,D0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,U0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,N0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,F0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k0=`#ifdef USE_SKINNING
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
#endif`,O0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V0=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const K0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$0=`uniform sampler2D t2D;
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,em=`#include <common>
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
}`,nm=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,im=`#define DISTANCE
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
}`,om=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,am=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rm=`uniform float scale;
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
}`,lm=`uniform vec3 diffuse;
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
}`,cm=`#include <common>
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
}`,hm=`uniform vec3 diffuse;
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
}`,dm=`#define LAMBERT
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
}`,um=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,fm=`#define MATCAP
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
}`,pm=`#define MATCAP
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
}`,mm=`#define NORMAL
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
}`,gm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,xm=`#define PHONG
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
}`,vm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,_m=`#define STANDARD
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
}`,Mm=`#define STANDARD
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
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,wm=`#define TOON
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
}`,Sm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,ym=`uniform float size;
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
}`,bm=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,Tm=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Am=`uniform float rotation;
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Te={alphahash_fragment:Kf,alphahash_pars_fragment:$f,alphamap_fragment:Jf,alphamap_pars_fragment:Qf,alphatest_fragment:jf,alphatest_pars_fragment:tp,aomap_fragment:ep,aomap_pars_fragment:np,batching_pars_vertex:ip,batching_vertex:op,begin_vertex:sp,beginnormal_vertex:ap,bsdfs:rp,iridescence_fragment:lp,bumpmap_pars_fragment:cp,clipping_planes_fragment:hp,clipping_planes_pars_fragment:dp,clipping_planes_pars_vertex:up,clipping_planes_vertex:fp,color_fragment:pp,color_pars_fragment:mp,color_pars_vertex:gp,color_vertex:xp,common:vp,cube_uv_reflection_fragment:_p,defaultnormal_vertex:Mp,displacementmap_pars_vertex:wp,displacementmap_vertex:Sp,emissivemap_fragment:yp,emissivemap_pars_fragment:bp,colorspace_fragment:Ep,colorspace_pars_fragment:Tp,envmap_fragment:Ap,envmap_common_pars_fragment:Cp,envmap_pars_fragment:Pp,envmap_pars_vertex:Rp,envmap_physical_pars_fragment:Gp,envmap_vertex:Ip,fog_vertex:Lp,fog_pars_vertex:Dp,fog_fragment:Up,fog_pars_fragment:Np,gradientmap_pars_fragment:Bp,lightmap_pars_fragment:Fp,lights_lambert_fragment:kp,lights_lambert_pars_fragment:Op,lights_pars_begin:zp,lights_toon_fragment:Hp,lights_toon_pars_fragment:Vp,lights_phong_fragment:Wp,lights_phong_pars_fragment:Xp,lights_physical_fragment:Yp,lights_physical_pars_fragment:Zp,lights_fragment_begin:qp,lights_fragment_maps:Kp,lights_fragment_end:$p,lightprobes_pars_fragment:Jp,logdepthbuf_fragment:Qp,logdepthbuf_pars_fragment:jp,logdepthbuf_pars_vertex:t0,logdepthbuf_vertex:e0,map_fragment:n0,map_pars_fragment:i0,map_particle_fragment:o0,map_particle_pars_fragment:s0,metalnessmap_fragment:a0,metalnessmap_pars_fragment:r0,morphinstance_vertex:l0,morphcolor_vertex:c0,morphnormal_vertex:h0,morphtarget_pars_vertex:d0,morphtarget_vertex:u0,normal_fragment_begin:f0,normal_fragment_maps:p0,normal_pars_fragment:m0,normal_pars_vertex:g0,normal_vertex:x0,normalmap_pars_fragment:v0,clearcoat_normal_fragment_begin:_0,clearcoat_normal_fragment_maps:M0,clearcoat_pars_fragment:w0,iridescence_pars_fragment:S0,opaque_fragment:y0,packing:b0,premultiplied_alpha_fragment:E0,project_vertex:T0,dithering_fragment:A0,dithering_pars_fragment:C0,roughnessmap_fragment:P0,roughnessmap_pars_fragment:R0,shadowmap_pars_fragment:I0,shadowmap_pars_vertex:L0,shadowmap_vertex:D0,shadowmask_pars_fragment:U0,skinbase_vertex:N0,skinning_pars_vertex:B0,skinning_vertex:F0,skinnormal_vertex:k0,specularmap_fragment:O0,specularmap_pars_fragment:z0,tonemapping_fragment:G0,tonemapping_pars_fragment:H0,transmission_fragment:V0,transmission_pars_fragment:W0,uv_pars_fragment:X0,uv_pars_vertex:Y0,uv_vertex:Z0,worldpos_vertex:q0,background_vert:K0,background_frag:$0,backgroundCube_vert:J0,backgroundCube_frag:Q0,cube_vert:j0,cube_frag:tm,depth_vert:em,depth_frag:nm,distance_vert:im,distance_frag:om,equirect_vert:sm,equirect_frag:am,linedashed_vert:rm,linedashed_frag:lm,meshbasic_vert:cm,meshbasic_frag:hm,meshlambert_vert:dm,meshlambert_frag:um,meshmatcap_vert:fm,meshmatcap_frag:pm,meshnormal_vert:mm,meshnormal_frag:gm,meshphong_vert:xm,meshphong_frag:vm,meshphysical_vert:_m,meshphysical_frag:Mm,meshtoon_vert:wm,meshtoon_frag:Sm,points_vert:ym,points_frag:bm,shadow_vert:Em,shadow_frag:Tm,sprite_vert:Am,sprite_frag:Cm},jt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new we}},envmap:{envMap:{value:null},envMapRotation:{value:new we},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new we}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new we}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new we},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new we},normalScale:{value:new k(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new we},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new we}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new we}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new we}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F},probesMax:{value:new F},probesResolution:{value:new F}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0},uvTransform:{value:new we}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new k(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}}},_i={basic:{uniforms:Dn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.fog]),vertexShader:Te.meshbasic_vert,fragmentShader:Te.meshbasic_frag},lambert:{uniforms:Dn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:Te.meshlambert_vert,fragmentShader:Te.meshlambert_frag},phong:{uniforms:Dn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Te.meshphong_vert,fragmentShader:Te.meshphong_frag},standard:{uniforms:Dn([jt.common,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.roughnessmap,jt.metalnessmap,jt.fog,jt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag},toon:{uniforms:Dn([jt.common,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.gradientmap,jt.fog,jt.lights,{emissive:{value:new $t(0)}}]),vertexShader:Te.meshtoon_vert,fragmentShader:Te.meshtoon_frag},matcap:{uniforms:Dn([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,{matcap:{value:null}}]),vertexShader:Te.meshmatcap_vert,fragmentShader:Te.meshmatcap_frag},points:{uniforms:Dn([jt.points,jt.fog]),vertexShader:Te.points_vert,fragmentShader:Te.points_frag},dashed:{uniforms:Dn([jt.common,jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Te.linedashed_vert,fragmentShader:Te.linedashed_frag},depth:{uniforms:Dn([jt.common,jt.displacementmap]),vertexShader:Te.depth_vert,fragmentShader:Te.depth_frag},normal:{uniforms:Dn([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,{opacity:{value:1}}]),vertexShader:Te.meshnormal_vert,fragmentShader:Te.meshnormal_frag},sprite:{uniforms:Dn([jt.sprite,jt.fog]),vertexShader:Te.sprite_vert,fragmentShader:Te.sprite_frag},background:{uniforms:{uvTransform:{value:new we},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Te.background_vert,fragmentShader:Te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new we}},vertexShader:Te.backgroundCube_vert,fragmentShader:Te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Te.cube_vert,fragmentShader:Te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Te.equirect_vert,fragmentShader:Te.equirect_frag},distance:{uniforms:Dn([jt.common,jt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Te.distance_vert,fragmentShader:Te.distance_frag},shadow:{uniforms:Dn([jt.lights,jt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Te.shadow_vert,fragmentShader:Te.shadow_frag}};_i.physical={uniforms:Dn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new we},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new we},clearcoatNormalScale:{value:new k(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new we},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new we},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new we},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new we},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new we},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new we},transmissionSamplerSize:{value:new k},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new we},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new we},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new we},anisotropyVector:{value:new k},anisotropyMap:{value:null},anisotropyMapTransform:{value:new we}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag};const ua={r:0,b:0,g:0},Pm=new qe,_d=new we;_d.set(-1,0,0,0,1,0,0,0,1);function Rm(i,t,e,n,o,s){const a=new $t(0);let r=o===!0?0:1,l,c,d=null,h=0,u=null;function f(v){let w=v.isScene===!0?v.background:null;if(w&&w.isTexture){const _=v.backgroundBlurriness>0;w=t.get(w,_)}return w}function g(v){let w=!1;const _=f(v);_===null?p(a,r):_&&_.isColor&&(p(_,1),w=!0);const y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,w){const _=f(w);_&&(_.isCubeTexture||_.mapping===Za)?(c===void 0&&(c=new R(new z(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:ns(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Pm.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_d),c.material.toneMapped=Ie.getTransfer(_.colorSpace)!==Oe,(d!==_||h!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=_,h=_.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new R(new tn(2,2),new Je({name:"BackgroundMaterial",uniforms:ns(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:po,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Ie.getTransfer(_.colorSpace)!==Oe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||h!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=_,h=_.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,w){v.getRGB(ua,ud(i)),e.buffers.color.setClear(ua.r,ua.g,ua.b,w,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,w=1){a.set(v),r=w,p(a,r)},getClearAlpha:function(){return r},setClearAlpha:function(v){r=v,p(a,r)},render:g,addToRenderList:x,dispose:m}}function Im(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},o=u(null);let s=o,a=!1;function r(N,D,U,I,B){let Y=!1;const V=h(N,I,U,D);s!==V&&(s=V,c(s.object)),Y=f(N,I,U,B),Y&&g(N,I,U,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,_(N,D,U,I),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function d(N){return i.deleteVertexArray(N)}function h(N,D,U,I){const B=I.wireframe===!0;let Y=n[D.id];Y===void 0&&(Y={},n[D.id]=Y);const V=N.isInstancedMesh===!0?N.id:0;let Q=Y[V];Q===void 0&&(Q={},Y[V]=Q);let G=Q[U.id];G===void 0&&(G={},Q[U.id]=G);let j=G[B];return j===void 0&&(j=u(l()),G[B]=j),j}function u(N){const D=[],U=[],I=[];for(let B=0;B<e;B++)D[B]=0,U[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:I,object:N,attributes:{},index:null}}function f(N,D,U,I){const B=s.attributes,Y=D.attributes;let V=0;const Q=U.getAttributes();for(const G in Q)if(Q[G].location>=0){const st=B[G];let Rt=Y[G];if(Rt===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(Rt=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(Rt=N.instanceColor)),st===void 0||st.attribute!==Rt||Rt&&st.data!==Rt.data)return!0;V++}return s.attributesNum!==V||s.index!==I}function g(N,D,U,I){const B={},Y=D.attributes;let V=0;const Q=U.getAttributes();for(const G in Q)if(Q[G].location>=0){let st=Y[G];st===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(st=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(st=N.instanceColor));const Rt={};Rt.attribute=st,st&&st.data&&(Rt.data=st.data),B[G]=Rt,V++}s.attributes=B,s.attributesNum=V,s.index=I}function x(){const N=s.newAttributes;for(let D=0,U=N.length;D<U;D++)N[D]=0}function p(N){m(N,0)}function m(N,D){const U=s.newAttributes,I=s.enabledAttributes,B=s.attributeDivisors;U[N]=1,I[N]===0&&(i.enableVertexAttribArray(N),I[N]=1),B[N]!==D&&(i.vertexAttribDivisor(N,D),B[N]=D)}function v(){const N=s.newAttributes,D=s.enabledAttributes;for(let U=0,I=D.length;U<I;U++)D[U]!==N[U]&&(i.disableVertexAttribArray(U),D[U]=0)}function w(N,D,U,I,B,Y,V){V===!0?i.vertexAttribIPointer(N,D,U,B,Y):i.vertexAttribPointer(N,D,U,I,B,Y)}function _(N,D,U,I){x();const B=I.attributes,Y=U.getAttributes(),V=D.defaultAttributeValues;for(const Q in Y){const G=Y[Q];if(G.location>=0){let j=B[Q];if(j===void 0&&(Q==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),Q==="instanceColor"&&N.instanceColor&&(j=N.instanceColor)),j!==void 0){const st=j.normalized,Rt=j.itemSize,dt=t.get(j);if(dt===void 0)continue;const pt=dt.buffer,Mt=dt.type,Nt=dt.bytesPerElement,K=Mt===i.INT||Mt===i.UNSIGNED_INT||j.gpuType===Gl;if(j.isInterleavedBufferAttribute){const it=j.data,_t=it.stride,Lt=j.offset;if(it.isInstancedInterleavedBuffer){for(let wt=0;wt<G.locationSize;wt++)m(G.location+wt,it.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let wt=0;wt<G.locationSize;wt++)p(G.location+wt);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let wt=0;wt<G.locationSize;wt++)w(G.location+wt,Rt/G.locationSize,Mt,st,_t*Nt,(Lt+Rt/G.locationSize*wt)*Nt,K)}else{if(j.isInstancedBufferAttribute){for(let it=0;it<G.locationSize;it++)m(G.location+it,j.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let it=0;it<G.locationSize;it++)p(G.location+it);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let it=0;it<G.locationSize;it++)w(G.location+it,Rt/G.locationSize,Mt,st,Rt*Nt,Rt/G.locationSize*it*Nt,K)}}else if(V!==void 0){const st=V[Q];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(G.location,st);break;case 3:i.vertexAttrib3fv(G.location,st);break;case 4:i.vertexAttrib4fv(G.location,st);break;default:i.vertexAttrib1fv(G.location,st)}}}}v()}function y(){T();for(const N in n){const D=n[N];for(const U in D){const I=D[U];for(const B in I){const Y=I[B];for(const V in Y)d(Y[V].object),delete Y[V];delete I[B]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;const D=n[N.id];for(const U in D){const I=D[U];for(const B in I){const Y=I[B];for(const V in Y)d(Y[V].object),delete Y[V];delete I[B]}}delete n[N.id]}function E(N){for(const D in n){const U=n[D];for(const I in U){const B=U[I];if(B[N.id]===void 0)continue;const Y=B[N.id];for(const V in Y)d(Y[V].object),delete Y[V];delete B[N.id]}}}function M(N){for(const D in n){const U=n[D],I=N.isInstancedMesh===!0?N.id:0,B=U[I];if(B!==void 0){for(const Y in B){const V=B[Y];for(const Q in V)d(V[Q].object),delete V[Q];delete B[Y]}delete U[I],Object.keys(U).length===0&&delete n[D]}}}function T(){C(),a=!0,s!==o&&(s=o,c(s.object))}function C(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:r,reset:T,resetDefaultState:C,dispose:y,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function Lm(i,t,e){let n;function o(l){n=l}function s(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),e.update(c,n,d))}function r(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let u=0;for(let f=0;f<d;f++)u+=c[f];e.update(u,n,1)}this.setMode=o,this.render=s,this.renderInstances=a,this.renderMultiDraw=r}function Dm(i,t,e,n){let o;function s(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");o=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function a(E){return!(E!==pi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(E){const M=E===Fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Qn&&E!==fi&&!M&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(pe("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:_,maxSamples:y,samples:S}}function Um(i){const t=this;let e=null,n=0,o=!1,s=!1;const a=new Ni,r=new we,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||o;return o=u,n=h.length,f},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){const g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!o||g===null||g.length===0||s&&!p)s?d(null):c();else{const v=s?0:n,w=v*4;let _=m.clippingState||null;l.value=_,_=d(g,u,w,f);for(let y=0;y!==w;++y)_[y]=e[y];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,u,f,g){const x=h!==null?h.length:0;let p=null;if(x!==0){if(p=l.value,g!==!0||p===null){const m=f+x*4,v=u.matrixWorldInverse;r.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,_=f;w!==x;++w,_+=4)a.copy(h[w]).applyMatrix4(v,r),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}const Yo=4,Nm=6,Bm=20,Fm=256,ms=new Ka,Jc=new $t;let Ar=null,Cr=0,Pr=0,Rr=!1;const km=new F,ro=new F;class Pl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,o=100,s={}){const{size:a=256,position:r=km}=s;Ar=this._renderer.getRenderTarget(),Cr=this._renderer.getActiveCubeFace(),Pr=this._renderer.getActiveMipmapLevel(),Rr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,o,l,r),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Ar,Cr,Pr),this._renderer.xr.enabled=Rr,t.scissorTest=!1,Fo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===go||t.mapping===jo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ar=this._renderer.getRenderTarget(),Cr=this._renderer.getActiveCubeFace(),Pr=this._renderer.getActiveMipmapLevel(),Rr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:Fn,format:pi,colorSpace:za,depthBuffer:!1},o=Qc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qc(t,e,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Om(s)),this._blurMaterial=Gm(s,t,e),this._ggxMaterial=zm(s,t,e)}return o}_compileMaterial(t){const e=new R(new Ke,t);this._renderer.compile(e,ms)}_sceneToCubeUV(t,e,n,o,s){const l=new Hn(90,1,e,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Jc),h.toneMapping=Si,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(o),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new R(new z,new vo({name:"PMREM.Background",side:Bn,depthWrite:!1,depthTest:!1})));const x=this._backgroundBox,p=x.material;let m=!1;const v=t.background;v?v.isColor&&(p.color.copy(v),t.background=null,m=!0):(p.color.copy(Jc),m=!0);for(let w=0;w<6;w++){const _=w%3;_===0?(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+d[w],s.y,s.z)):_===1?(l.up.set(0,0,c[w]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+d[w],s.z)):(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+d[w]));const y=this._cubeSize;Fo(o,_*y,w>2?y:0,y,y),h.setRenderTarget(o),m&&h.render(x,l),h.render(t,l)}h.toneMapping=f,h.autoClear=u,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,o=t.mapping===go||t.mapping===jo;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=th()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jc());const s=o?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const r=s.uniforms;r.envMap.value=t;const l=this._cubeSize;Fo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ms)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const o=this._lodMeshes.length;for(let s=1;s<o;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){const o=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,r=this._lodMeshes[n];r.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),d=e/(this._lodMeshes.length-1),h=Math.sqrt(c*c-d*d),u=c*1.25,f=h*u,{_lodMax:g}=this,x=this._sizeLods[n],p=3*x*(n>g-Yo?n-g+Yo:0),m=4*(this._cubeSize-x);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=g-e,Fo(s,p,m,3*x,2*x),o.setRenderTarget(s),o.render(r,ms),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=g-n,Fo(t,p,m,3*x,2*x),o.setRenderTarget(t),o.render(r,ms)}_blur(t,e,n,o){const s=this._pingPongRenderTarget,a=Math.min(o,Math.PI)/Math.SQRT2;this._blurPass(t,s,e,n,a),this._blurPass(s,t,n,n,a)}_blurPass(t,e,n,o,s){const a=this._renderer,r=this._blurMaterial,l=this._lodMeshes[o];l.material=r;const c=r.uniforms;c.envMap.value=t.texture,c.sigma.value=s,c.mipInt.value=this._lodMax-n;const d=this._sizeLods[o],h=3*d*(o>this._lodMax-Yo?o-this._lodMax+Yo:0),u=4*(this._cubeSize-d);Fo(e,h,u,3*d,2*d),a.setRenderTarget(e),a.render(l,ms)}}function Om(i){const t=[],e=[];let n=i;const o=i-Yo+1+Nm;for(let s=0;s<o;s++){const a=Math.pow(2,n);t.push(a);const r=1/(a-2),l=-r,c=1+r,d=[l,l,c,l,c,c,l,l,c,c,l,c],h=6,u=6,f=3,g=new Float32Array(f*u*h),x=new Float32Array(f*u*h);for(let m=0;m<h;m++){const v=m%3*2/3-1,w=m>2?0:-1,_=[v,w,0,v+2/3,w,0,v+2/3,w+1,0,v,w,0,v+2/3,w+1,0,v,w+1,0];g.set(_,f*u*m);for(let y=0;y<u;y++){const S=d[y*2]*2-1,E=d[y*2+1]*2-1;m===0?ro.set(1,E,S):m===1?ro.set(-S,1,-E):m===2?ro.set(-S,E,1):m===3?ro.set(-1,E,-S):m===4?ro.set(-S,-1,E):ro.set(S,E,-1),ro.toArray(x,(m*u+y)*f)}}const p=new Ke;p.setAttribute("position",new sn(g,f)),p.setAttribute("outputDirection",new sn(x,f)),e.push(new R(p,null)),n>Yo&&n--}return{lodMeshes:e,sizeLods:t}}function Qc(i,t,e){const n=new In(i,t,e);return n.texture.mapping=Za,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fo(i,t,e,n,o){i.viewport.set(t,e,n,o),i.scissor.set(t,e,n,o)}function zm(i,t,e){return new Je({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Fm,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:$a(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Gm(i,t,e){return new Je({name:"SphericalGaussianBlur",defines:{SAMPLES:Bm,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:$a(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function jc(){return new Je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$a(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function th(){return new Je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$a(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function $a(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class Md extends In{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},o=[n,n,n,n,n,n];this.texture=new td(o),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new z(5,5,5),s=new Je({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:wi});s.uniforms.tEquirect.value=e;const a=new R(o,s),r=e.minFilter;return e.minFilter===co&&(e.minFilter=Pn),new Wf(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,o=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,o);t.setRenderTarget(s)}}function Hm(i){let t=new WeakMap,e=new WeakMap,n=null;function o(u,f=!1){return u==null?null:f?a(u):s(u)}function s(u){if(u&&u.isTexture){const f=u.mapping;if(f===ja||f===tr)if(t.has(u)){const g=t.get(u).texture;return r(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const x=new Md(g.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),r(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){const f=u.mapping,g=f===ja||f===tr,x=f===go||f===jo;if(g||x){let p=e.get(u);const m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Pl(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{const v=u.image;return g&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Pl(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",d),p.texture):null}}}return u}function r(u,f){return f===ja?u.mapping=go:f===tr&&(u.mapping=jo),u}function l(u){let f=0;const g=6;for(let x=0;x<g;x++)u[x]!==void 0&&f++;return f===g}function c(u){const f=u.target;f.removeEventListener("dispose",c);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(u){const f=u.target;f.removeEventListener("dispose",d);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:o,dispose:h}}function Vm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const o=i.getExtension(n);return t[n]=o,o}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const o=e(n);return o===null&&Ko("WebGLRenderer: "+n+" extension not supported."),o}}}function Wm(i,t,e,n){const o={},s=new WeakMap;function a(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete o[u.id];const f=s.get(u);f&&(t.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function r(h,u){return o[u.id]===!0||(u.addEventListener("dispose",a),o[u.id]=!0,e.memory.geometries++),u}function l(h){const u=h.attributes;for(const f in u)t.update(u[f],i.ARRAY_BUFFER)}function c(h){const u=[],f=h.index,g=h.attributes.position;let x=0;if(g===void 0)return;if(f!==null){const v=f.array;x=f.version;for(let w=0,_=v.length;w<_;w+=3){const y=v[w+0],S=v[w+1],E=v[w+2];u.push(y,S,S,E,E,y)}}else{const v=g.array;x=g.version;for(let w=0,_=v.length/3-1;w<_;w+=3){const y=w+0,S=w+1,E=w+2;u.push(y,S,S,E,E,y)}}const p=new(g.count>=65535?Qh:Jh)(u,1);p.version=x;const m=s.get(h);m&&t.remove(m),s.set(h,p)}function d(h){const u=s.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:r,update:l,getWireframeAttribute:d}}function Xm(i,t,e){let n;function o(h){n=h}let s,a;function r(h){s=h.type,a=h.bytesPerElement}function l(h,u){i.drawElements(n,u,s,h*a),e.update(u,n,1)}function c(h,u,f){f!==0&&(i.drawElementsInstanced(n,u,s,h*a,f),e.update(u,n,f))}function d(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,h,0,f);let x=0;for(let p=0;p<f;p++)x+=u[p];e.update(x,n,1)}this.setMode=o,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Ym(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,r){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=r*(s/3);break;case i.LINES:e.lines+=r*(s/2);break;case i.LINE_STRIP:e.lines+=r*(s-1);break;case i.LINE_LOOP:e.lines+=r*s;break;case i.POINTS:e.points+=r*s;break;default:Ne("WebGLInfo: Unknown draw mode:",a);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:n}}function Zm(i,t,e){const n=new WeakMap,o=new nn;function s(a,r,l){const c=a.morphTargetInfluences,d=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(r);if(u===void 0||u.count!==h){let C=function(){M.dispose(),n.delete(r),r.removeEventListener("dispose",C)};var f=C;u!==void 0&&u.texture.dispose();const g=r.morphAttributes.position!==void 0,x=r.morphAttributes.normal!==void 0,p=r.morphAttributes.color!==void 0,m=r.morphAttributes.position||[],v=r.morphAttributes.normal||[],w=r.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),p===!0&&(_=3);let y=r.attributes.position.count*_,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const E=new Float32Array(y*S*4*h),M=new Zh(E,y,S,h);M.type=fi,M.needsUpdate=!0;const T=_*4;for(let N=0;N<h;N++){const D=m[N],U=v[N],I=w[N],B=y*S*4*N;for(let Y=0;Y<D.count;Y++){const V=Y*T;g===!0&&(o.fromBufferAttribute(D,Y),E[B+V+0]=o.x,E[B+V+1]=o.y,E[B+V+2]=o.z,E[B+V+3]=0),x===!0&&(o.fromBufferAttribute(U,Y),E[B+V+4]=o.x,E[B+V+5]=o.y,E[B+V+6]=o.z,E[B+V+7]=0),p===!0&&(o.fromBufferAttribute(I,Y),E[B+V+8]=o.x,E[B+V+9]=o.y,E[B+V+10]=o.z,E[B+V+11]=I.itemSize===4?o.w:1)}}u={count:h,texture:M,size:new k(y,S)},n.set(r,u),r.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const x=r.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function qm(i,t,e,n,o){let s=new WeakMap;function a(c){const d=o.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==d&&(t.update(u),s.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==d&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,d))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==d&&(f.update(),s.set(f,d))}return u}function r(){s=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:r}}const Km={[Nl]:"LINEAR_TONE_MAPPING",[Bl]:"REINHARD_TONE_MAPPING",[Fl]:"CINEON_TONE_MAPPING",[Ya]:"ACES_FILMIC_TONE_MAPPING",[Ol]:"AGX_TONE_MAPPING",[zl]:"NEUTRAL_TONE_MAPPING",[kl]:"CUSTOM_TONE_MAPPING"};function $m(i,t,e,n,o,s){const a=new In(t,e,{type:i,depthBuffer:o,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let r=null,l=null;const c=new Ke;c.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ee([0,2,0,0,2,0],2));const d=new fd({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new R(c,d),u=new Ka(-1,1,1,-1,0,1);let f=null,g=null,x=!1,p,m=null,v=[],w=!1;this.setSize=function(_,y){a.setSize(_,y),r!==null&&r.setSize(_,y),l!==null&&l.setSize(_,y);for(let S=0;S<v.length;S++){const E=v[S];E.setSize&&E.setSize(_,y)}},this.setEffects=function(_){v=_,w=v.length>0&&v[0].isRenderPass===!0;const y=a.width,S=a.height;v.length>0&&r===null&&(r=new In(y,S,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),l=new In(y,S,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));for(let E=0;E<v.length;E++){const M=v[E];M.setSize&&M.setSize(y,S)}},this.begin=function(_,y){if(x||_.toneMapping===Si&&v.length===0)return!1;if(m=y,y!==null){const S=y.width,E=y.height;(a.width!==S||a.height!==E)&&this.setSize(S,E)}return w===!1&&_.setRenderTarget(a),p=_.toneMapping,_.toneMapping=Si,!0},this.hasRenderPass=function(){return w},this.end=function(_,y){_.toneMapping=p,x=!0;let S=a,E=r;for(let M=0;M<v.length;M++){const T=v[M];T.enabled!==!1&&(T.render(_,E,S,y),T.needsSwap!==!1&&(S=E,E=E===r?l:r))}if(f!==_.outputColorSpace||g!==_.toneMapping){f=_.outputColorSpace,g=_.toneMapping,d.defines={},Ie.getTransfer(f)===Oe&&(d.defines.SRGB_TRANSFER="");const M=Km[g];M&&(d.defines[M]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=S.texture,_.setRenderTarget(m),_.render(h,u),m=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),r!==null&&r.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}const wd=new Rn,Rl=new Ds(1,1),Sd=new Zh,yd=new Bu,bd=new td,eh=[],nh=[],ih=new Float32Array(16),oh=new Float32Array(9),sh=new Float32Array(4);function rs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const o=t*e;let s=eh[o];if(s===void 0&&(s=new Float32Array(o),eh[o]=s),t!==0){n.toArray(s,0);for(let a=1,r=0;a!==t;++a)r+=e,i[a].toArray(s,r)}return s}function vn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _n(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ja(i,t){let e=nh[t];e===void 0&&(e=new Int32Array(t),nh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Jm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2fv(this.addr,t),_n(e,t)}}function jm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;i.uniform3fv(this.addr,t),_n(e,t)}}function tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4fv(this.addr,t),_n(e,t)}}function eg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,n))return;sh.set(n),i.uniformMatrix2fv(this.addr,!1,sh),_n(e,n)}}function ng(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,n))return;oh.set(n),i.uniformMatrix3fv(this.addr,!1,oh),_n(e,n)}}function ig(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,n))return;ih.set(n),i.uniformMatrix4fv(this.addr,!1,ih),_n(e,n)}}function og(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2iv(this.addr,t),_n(e,t)}}function ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3iv(this.addr,t),_n(e,t)}}function rg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4iv(this.addr,t),_n(e,t)}}function lg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2uiv(this.addr,t),_n(e,t)}}function hg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3uiv(this.addr,t),_n(e,t)}}function dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4uiv(this.addr,t),_n(e,t)}}function ug(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o);let s;this.type===i.SAMPLER_2D_SHADOW?(Rl.compareFunction=e.isReversedDepthBuffer()?Kl:ql,s=Rl):s=wd,e.setTexture2D(t||s,o)}function fg(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTexture3D(t||yd,o)}function pg(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTextureCube(t||bd,o)}function mg(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTexture2DArray(t||Sd,o)}function gg(i){switch(i){case 5126:return Jm;case 35664:return Qm;case 35665:return jm;case 35666:return tg;case 35674:return eg;case 35675:return ng;case 35676:return ig;case 5124:case 35670:return og;case 35667:case 35671:return sg;case 35668:case 35672:return ag;case 35669:case 35673:return rg;case 5125:return lg;case 36294:return cg;case 36295:return hg;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return fg;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return mg}}function xg(i,t){i.uniform1fv(this.addr,t)}function vg(i,t){const e=rs(t,this.size,2);i.uniform2fv(this.addr,e)}function _g(i,t){const e=rs(t,this.size,3);i.uniform3fv(this.addr,e)}function Mg(i,t){const e=rs(t,this.size,4);i.uniform4fv(this.addr,e)}function wg(i,t){const e=rs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Sg(i,t){const e=rs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function yg(i,t){const e=rs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function bg(i,t){i.uniform1iv(this.addr,t)}function Eg(i,t){i.uniform2iv(this.addr,t)}function Tg(i,t){i.uniform3iv(this.addr,t)}function Ag(i,t){i.uniform4iv(this.addr,t)}function Cg(i,t){i.uniform1uiv(this.addr,t)}function Pg(i,t){i.uniform2uiv(this.addr,t)}function Rg(i,t){i.uniform3uiv(this.addr,t)}function Ig(i,t){i.uniform4uiv(this.addr,t)}function Lg(i,t,e){const n=this.cache,o=t.length,s=Ja(e,o);vn(n,s)||(i.uniform1iv(this.addr,s),_n(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=Rl:a=wd;for(let r=0;r!==o;++r)e.setTexture2D(t[r]||a,s[r])}function Dg(i,t,e){const n=this.cache,o=t.length,s=Ja(e,o);vn(n,s)||(i.uniform1iv(this.addr,s),_n(n,s));for(let a=0;a!==o;++a)e.setTexture3D(t[a]||yd,s[a])}function Ug(i,t,e){const n=this.cache,o=t.length,s=Ja(e,o);vn(n,s)||(i.uniform1iv(this.addr,s),_n(n,s));for(let a=0;a!==o;++a)e.setTextureCube(t[a]||bd,s[a])}function Ng(i,t,e){const n=this.cache,o=t.length,s=Ja(e,o);vn(n,s)||(i.uniform1iv(this.addr,s),_n(n,s));for(let a=0;a!==o;++a)e.setTexture2DArray(t[a]||Sd,s[a])}function Bg(i){switch(i){case 5126:return xg;case 35664:return vg;case 35665:return _g;case 35666:return Mg;case 35674:return wg;case 35675:return Sg;case 35676:return yg;case 5124:case 35670:return bg;case 35667:case 35671:return Eg;case 35668:case 35672:return Tg;case 35669:case 35673:return Ag;case 5125:return Cg;case 36294:return Pg;case 36295:return Rg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Lg;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Ng}}class Fg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gg(e.type)}}class kg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bg(e.type)}}class Og{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const o=this.seq;for(let s=0,a=o.length;s!==a;++s){const r=o[s];r.setValue(t,e[r.id],n)}}}const Ir=/(\w+)(\])?(\[|\.)?/g;function ah(i,t){i.seq.push(t),i.map[t.id]=t}function zg(i,t,e){const n=i.name,o=n.length;for(Ir.lastIndex=0;;){const s=Ir.exec(n),a=Ir.lastIndex;let r=s[1];const l=s[2]==="]",c=s[3];if(l&&(r=r|0),c===void 0||c==="["&&a+2===o){ah(e,c===void 0?new Fg(r,i,t):new kg(r,i,t));break}else{let h=e.map[r];h===void 0&&(h=new Og(r),ah(e,h)),e=h}}}class Ba{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const r=t.getActiveUniform(e,a),l=t.getUniformLocation(e,r.name);zg(r,l,this)}const o=[],s=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?o.push(a):s.push(a);o.length>0&&(this.seq=o.concat(s))}setValue(t,e,n,o){const s=this.map[e];s!==void 0&&s.setValue(t,n,o)}setOptional(t,e,n){const o=e[n];o!==void 0&&this.setValue(t,n,o)}static upload(t,e,n,o){for(let s=0,a=e.length;s!==a;++s){const r=e[s],l=n[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,o)}}static seqWithValue(t,e){const n=[];for(let o=0,s=t.length;o!==s;++o){const a=t[o];a.id in e&&n.push(a)}return n}}function rh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Gg=37297;let Hg=0;function Vg(i,t){const e=i.split(`
`),n=[],o=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=o;a<s;a++){const r=a+1;n.push(`${r===t?">":" "} ${r}: ${e[a]}`)}return n.join(`
`)}const lh=new we;function Wg(i){Ie._getMatrix(lh,Ie.workingColorSpace,i);const t=`mat3( ${lh.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(i)){case Ga:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return pe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ch(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+Vg(i.getShaderSource(t),r)}else return s}function Xg(i,t){const e=Wg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const Yg={[Nl]:"Linear",[Bl]:"Reinhard",[Fl]:"Cineon",[Ya]:"ACESFilmic",[Ol]:"AgX",[zl]:"Neutral",[kl]:"Custom"};function Zg(i,t){const e=Yg[t];return e===void 0?(pe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const fa=new F;function qg(){Ie.getLuminanceCoefficients(fa);const i=fa.x.toFixed(4),t=fa.y.toFixed(4),e=fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ws).join(`
`)}function $g(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Jg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let o=0;o<n;o++){const s=i.getActiveAttrib(t,o),a=s.name;let r=1;s.type===i.FLOAT_MAT2&&(r=2),s.type===i.FLOAT_MAT3&&(r=3),s.type===i.FLOAT_MAT4&&(r=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:r}}return e}function ws(i){return i!==""}function hh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Il(i){return i.replace(Qg,tx)}const jg=new Map;function tx(i,t){let e=Te[t];if(e===void 0){const n=jg.get(t);if(n!==void 0)e=Te[n],pe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Il(e)}const ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uh(i){return i.replace(ex,nx)}function nx(i,t,e,n){let o="";for(let s=parseInt(t);s<parseInt(e);s++)o+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function fh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const ix={[ys]:"SHADOWMAP_TYPE_PCF",[_s]:"SHADOWMAP_TYPE_VSM"};function ox(i){return ix[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const sx={[go]:"ENVMAP_TYPE_CUBE",[jo]:"ENVMAP_TYPE_CUBE",[Za]:"ENVMAP_TYPE_CUBE_UV"};function ax(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":sx[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const rx={[jo]:"ENVMAP_MODE_REFRACTION"};function lx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":rx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const cx={[kh]:"ENVMAP_BLENDING_MULTIPLY",[Qd]:"ENVMAP_BLENDING_MIX",[jd]:"ENVMAP_BLENDING_ADD"};function hx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":cx[i.combine]||"ENVMAP_BLENDING_NONE"}function dx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ux(i,t,e,n){const o=i.getContext(),s=e.defines;let a=e.vertexShader,r=e.fragmentShader;const l=ox(e),c=ax(e),d=lx(e),h=hx(e),u=dx(e),f=Kg(e),g=$g(s),x=o.createProgram();let p,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ws).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ws).join(`
`),m.length>0&&(m+=`
`)):(p=[fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ws).join(`
`),m=[fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?Te.tonemapping_pars_fragment:"",e.toneMapping!==Si?Zg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Te.colorspace_pars_fragment,Xg("linearToOutputTexel",e.outputColorSpace),qg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ws).join(`
`)),a=Il(a),a=hh(a,e),a=dh(a,e),r=Il(r),r=hh(r,e),r=dh(r,e),a=uh(a),r=uh(r),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const w=v+p+a,_=v+m+r,y=rh(o,o.VERTEX_SHADER,w),S=rh(o,o.FRAGMENT_SHADER,_);o.attachShader(x,y),o.attachShader(x,S),e.index0AttributeName!==void 0?o.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&o.bindAttribLocation(x,0,"position"),o.linkProgram(x);function E(N){if(i.debug.checkShaderErrors){const D=o.getProgramInfoLog(x)||"",U=o.getShaderInfoLog(y)||"",I=o.getShaderInfoLog(S)||"",B=D.trim(),Y=U.trim(),V=I.trim();let Q=!0,G=!0;if(o.getProgramParameter(x,o.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(o,x,y,S);else{const j=ch(o,y,"vertex"),st=ch(o,S,"fragment");Ne("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(x,o.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+B+`
`+j+`
`+st)}else B!==""?pe("WebGLProgram: Program Info Log:",B):(Y===""||V==="")&&(G=!1);G&&(N.diagnostics={runnable:Q,programLog:B,vertexShader:{log:Y,prefix:p},fragmentShader:{log:V,prefix:m}})}o.deleteShader(y),o.deleteShader(S),M=new Ba(o,x),T=Jg(o,x)}let M;this.getUniforms=function(){return M===void 0&&E(this),M};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=o.getProgramParameter(x,Gg)),C},this.destroy=function(){n.releaseStatesOfProgram(this),o.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=S,this}let fx=0;class px{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const o=this._getShaderCacheForMaterial(t);return o.has(e)===!1&&(o.add(e),e.usedTimes++),o.has(n)===!1&&(o.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new mx(t),e.set(t,n)),n}}class mx{constructor(t){this.id=fx++,this.code=t,this.usedTimes=0}}function gx(i){return i===xo||i===ka||i===Oa}function xx(i,t,e,n,o,s){const a=new qh,r=new px,l=new Set,c=[],d=new Map,h=n.logarithmicDepthBuffer;let u=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return l.add(M),M===0?"uv":`uv${M}`}function x(M,T,C,N,D,U){const I=N.fog,B=D.geometry,Y=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?N.environment:null,V=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,Q=t.get(M.envMap||Y,V),G=Q&&Q.mapping===Za?Q.image.height:null,j=f[M.type];M.precision!==null&&(u=n.getMaxPrecision(M.precision),u!==M.precision&&pe("WebGLProgram.getParameters:",M.precision,"not supported, using",u,"instead."));const st=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Rt=st!==void 0?st.length:0;let dt=0;B.morphAttributes.position!==void 0&&(dt=1),B.morphAttributes.normal!==void 0&&(dt=2),B.morphAttributes.color!==void 0&&(dt=3);let pt,Mt,Nt,K;if(j){const ue=_i[j];pt=ue.vertexShader,Mt=ue.fragmentShader}else{pt=M.vertexShader,Mt=M.fragmentShader;const ue=r.getVertexShaderStage(M),Ae=r.getFragmentShaderStage(M);r.update(M,ue,Ae),Nt=ue.id,K=Ae.id}const it=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Lt=D.isInstancedMesh===!0,wt=D.isBatchedMesh===!0,Dt=!!M.map,Yt=!!M.matcap,lt=!!Q,rt=!!M.aoMap,gt=!!M.lightMap,vt=!!M.bumpMap&&M.wireframe===!1,q=!!M.normalMap,W=!!M.displacementMap,ut=!!M.emissiveMap,ot=!!M.metalnessMap,$=!!M.roughnessMap,P=M.anisotropy>0,bt=M.clearcoat>0,Pt=M.dispersion>0,L=M.retroreflectivity>0,b=M.iridescence>0,O=M.sheen>0,H=M.transmission>0,J=P&&!!M.anisotropyMap,Tt=bt&&!!M.clearcoatMap,St=bt&&!!M.clearcoatNormalMap,ct=bt&&!!M.clearcoatRoughnessMap,ht=b&&!!M.iridescenceMap,nt=b&&!!M.iridescenceThicknessMap,xt=O&&!!M.sheenColorMap,ft=O&&!!M.sheenRoughnessMap,yt=!!M.specularMap,Bt=!!M.specularColorMap,Ft=!!M.specularIntensityMap,Vt=H&&!!M.transmissionMap,Z=H&&!!M.thicknessMap,It=!!M.gradientMap,mt=!!M.alphaMap,Ot=M.alphaTest>0,Wt=!!M.alphaHash,At=!!M.extensions;let se=Si;M.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(se=i.toneMapping);const Zt={shaderID:j,shaderType:M.type,shaderName:M.name,vertexShader:pt,fragmentShader:Mt,defines:M.defines,customVertexShaderID:Nt,customFragmentShaderID:K,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:u,batching:wt,batchingColor:wt&&D._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&D.instanceColor!==null,instancingMorph:Lt&&D.morphTexture!==null,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Ie.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Dt,matcap:Yt,envMap:lt,envMapMode:lt&&Q.mapping,envMapCubeUVHeight:G,aoMap:rt,lightMap:gt,bumpMap:vt,normalMap:q,displacementMap:W,emissiveMap:ut,normalMapObjectSpace:q&&M.normalMapType===nu,normalMapTangentSpace:q&&M.normalMapType===El,packedNormalMap:q&&M.normalMapType===El&&gx(M.normalMap.format),metalnessMap:ot,roughnessMap:$,anisotropy:P,anisotropyMap:J,clearcoat:bt,clearcoatMap:Tt,clearcoatNormalMap:St,clearcoatRoughnessMap:ct,dispersion:Pt,retroreflection:L,iridescence:b,iridescenceMap:ht,iridescenceThicknessMap:nt,sheen:O,sheenColorMap:xt,sheenRoughnessMap:ft,specularMap:yt,specularColorMap:Bt,specularIntensityMap:Ft,transmission:H,transmissionMap:Vt,thicknessMap:Z,gradientMap:It,opaque:M.transparent===!1&&M.blending===qo&&M.alphaToCoverage===!1,alphaMap:mt,alphaTest:Ot,alphaHash:Wt,combine:M.combine,mapUv:Dt&&g(M.map.channel),aoMapUv:rt&&g(M.aoMap.channel),lightMapUv:gt&&g(M.lightMap.channel),bumpMapUv:vt&&g(M.bumpMap.channel),normalMapUv:q&&g(M.normalMap.channel),displacementMapUv:W&&g(M.displacementMap.channel),emissiveMapUv:ut&&g(M.emissiveMap.channel),metalnessMapUv:ot&&g(M.metalnessMap.channel),roughnessMapUv:$&&g(M.roughnessMap.channel),anisotropyMapUv:J&&g(M.anisotropyMap.channel),clearcoatMapUv:Tt&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:St&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ht&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:ft&&g(M.sheenRoughnessMap.channel),specularMapUv:yt&&g(M.specularMap.channel),specularColorMapUv:Bt&&g(M.specularColorMap.channel),specularIntensityMapUv:Ft&&g(M.specularIntensityMap.channel),transmissionMapUv:Vt&&g(M.transmissionMap.channel),thicknessMapUv:Z&&g(M.thicknessMap.channel),alphaMapUv:mt&&g(M.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(q||P),vertexNormals:!!B.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(Dt||mt),fog:!!I,useFog:M.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||B.attributes.normal===void 0&&q===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:_t,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Rt,morphTextureStride:dt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:U.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:Dt&&M.map.isVideoTexture===!0&&Ie.getTransfer(M.map.colorSpace)===Oe,decodeVideoTextureEmissive:ut&&M.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(M.emissiveMap.colorSpace)===Oe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===yn,flipSided:M.side===Bn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:At&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&M.extensions.multiDraw===!0||wt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Zt.vertexUv1s=l.has(1),Zt.vertexUv2s=l.has(2),Zt.vertexUv3s=l.has(3),l.clear(),Zt}function p(M){const T=[];if(M.shaderID?T.push(M.shaderID):(T.push(M.customVertexShaderID),T.push(M.customFragmentShaderID)),M.defines!==void 0)for(const C in M.defines)T.push(C),T.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(m(T,M),v(T,M),T.push(i.outputColorSpace)),T.push(M.customProgramCacheKey),T.join()}function m(M,T){M.push(T.precision),M.push(T.outputColorSpace),M.push(T.envMapMode),M.push(T.envMapCubeUVHeight),M.push(T.mapUv),M.push(T.alphaMapUv),M.push(T.lightMapUv),M.push(T.aoMapUv),M.push(T.bumpMapUv),M.push(T.normalMapUv),M.push(T.displacementMapUv),M.push(T.emissiveMapUv),M.push(T.metalnessMapUv),M.push(T.roughnessMapUv),M.push(T.anisotropyMapUv),M.push(T.clearcoatMapUv),M.push(T.clearcoatNormalMapUv),M.push(T.clearcoatRoughnessMapUv),M.push(T.iridescenceMapUv),M.push(T.iridescenceThicknessMapUv),M.push(T.sheenColorMapUv),M.push(T.sheenRoughnessMapUv),M.push(T.specularMapUv),M.push(T.specularColorMapUv),M.push(T.specularIntensityMapUv),M.push(T.transmissionMapUv),M.push(T.thicknessMapUv),M.push(T.combine),M.push(T.fogExp2),M.push(T.sizeAttenuation),M.push(T.morphTargetsCount),M.push(T.morphAttributeCount),M.push(T.numSunLights),M.push(T.numDirLights),M.push(T.numPointLights),M.push(T.numSpotLights),M.push(T.numSpotLightMaps),M.push(T.numHemiLights),M.push(T.numRectAreaLights),M.push(T.numSunLightShadows),M.push(T.numDirLightShadows),M.push(T.numPointLightShadows),M.push(T.numSpotLightShadows),M.push(T.numSpotLightShadowsWithMaps),M.push(T.numLightProbes),M.push(T.shadowMapType),M.push(T.toneMapping),M.push(T.numClippingPlanes),M.push(T.numClipIntersection),M.push(T.depthPacking)}function v(M,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function w(M){const T=f[M.type];let C;if(T){const N=_i[T];C=is.clone(N.uniforms)}else C=M.uniforms;return C}function _(M,T){let C=d.get(T);return C!==void 0?++C.usedTimes:(C=new ux(i,T,M,o),c.push(C),d.set(T,C)),C}function y(M){if(--M.usedTimes===0){const T=c.indexOf(M);c[T]=c[c.length-1],c.pop(),d.delete(M.cacheKey),M.destroy()}}function S(M){r.remove(M)}function E(){r.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:w,acquireProgram:_,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:E}}function vx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let r=i.get(a);return r===void 0&&(r={},i.set(a,r)),r}function n(a){i.delete(a)}function o(a,r,l){i.get(a)[r]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:o,dispose:s}}function _x(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ph(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function mh(){const i=[];let t=0;const e=[],n=[],o=[];function s(){t=0,e.length=0,n.length=0,o.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function r(u,f,g,x,p,m){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:m},i[t]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=g,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=p,v.group=m),t++,v}function l(u,f,g,x,p,m,v){v.reversedDepth===!0&&(p=-p);const w=r(u,f,g,x,p,m);g.transmission>0?n.push(w):g.transparent===!0?o.push(w):e.push(w)}function c(u,f,g,x,p,m){const v=r(u,f,g,x,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?o.unshift(v):e.unshift(v)}function d(u,f){e.length>1&&e.sort(u||_x),n.length>1&&n.sort(f||ph),o.length>1&&o.sort(f||ph)}function h(){for(let u=t,f=i.length;u<f;u++){const g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:o,init:s,push:l,unshift:c,finish:h,sort:d}}function Mx(){let i=new WeakMap;function t(n,o){const s=i.get(n);let a;return s===void 0?(a=new mh,i.set(n,[a])):o>=s.length?(a=new mh,s.push(a)):a=s[o],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function wx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new $t};break;case"SpotLight":e={position:new F,direction:new F,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function Sx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new k};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new k};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new k,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let yx=0;function bx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ex(i){const t=new wx,e=Sx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);const o=new F,s=new qe,a=new qe;function r(c){let d=0,h=0,u=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,v=0,w=0,_=0,y=0,S=0,E=0,M=0,T=0,C=0;c.sort(bx);for(let D=0,U=c.length;D<U;D++){const I=c[D],B=I.color,Y=I.intensity,V=I.distance;let Q=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===xo?Q=I.shadow.map.texture:Q=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)d+=B.r*Y,h+=B.g*Y,u+=B.b*Y;else if(I.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(I.sh.coefficients[G],Y);C++}else if(I.isSunLight){const G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const j=I.shadow,st=e.get(I);st.shadowIntensity=j.intensity,st.shadowBias=j.bias,st.shadowNormalBias=j.normalBias,st.shadowRadius=j.radius,st.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[g]=st,n.sunShadowMap[g]=Q;const Rt=j.getViewportCount();for(let dt=0;dt<Rt;dt++)n.sunShadowMatrix[x+dt]=j.getMatrix(dt),n.sunShadowCascade[x+dt]=j._cascadeData[dt];x+=Rt,g++}n.sun[f]=G,f++}else if(I.isDirectionalLight){const G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const j=I.shadow,st=e.get(I);st.shadowIntensity=j.intensity,st.shadowBias=j.bias,st.shadowNormalBias=j.normalBias,st.shadowRadius=j.radius,st.shadowMapSize=j.mapSize,n.directionalShadow[p]=st,n.directionalShadowMap[p]=Q,n.directionalShadowMatrix[p]=I.shadow.matrix,y++}n.directional[p]=G,p++}else if(I.isSpotLight){const G=t.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(B).multiplyScalar(Y),G.distance=V,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[v]=G;const j=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,j.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[v]=j.matrix,I.castShadow){const st=e.get(I);st.shadowIntensity=j.intensity,st.shadowBias=j.bias,st.shadowNormalBias=j.normalBias,st.shadowRadius=j.radius,st.shadowMapSize=j.mapSize,n.spotShadow[v]=st,n.spotShadowMap[v]=Q,E++}v++}else if(I.isRectAreaLight){const G=t.get(I);G.color.copy(B).multiplyScalar(Y),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[w]=G,w++}else if(I.isPointLight){const G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){const j=I.shadow,st=e.get(I);st.shadowIntensity=j.intensity,st.shadowBias=j.bias,st.shadowNormalBias=j.normalBias,st.shadowRadius=j.radius,st.shadowMapSize=j.mapSize,st.shadowCameraNear=j.camera.near,st.shadowCameraFar=j.camera.far,n.pointShadow[m]=st,n.pointShadowMap[m]=Q,n.pointShadowMatrix[m]=I.shadow.matrix,S++}n.point[m]=G,m++}else if(I.isHemisphereLight){const G=t.get(I);G.skyColor.copy(I.color).multiplyScalar(Y),G.groundColor.copy(I.groundColor).multiplyScalar(Y),n.hemi[_]=G,_++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=jt.LTC_FLOAT_1,n.rectAreaLTC2=jt.LTC_FLOAT_2):(n.rectAreaLTC1=jt.LTC_HALF_1,n.rectAreaLTC2=jt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const N=n.hash;(N.sunLength!==f||N.directionalLength!==p||N.pointLength!==m||N.spotLength!==v||N.rectAreaLength!==w||N.hemiLength!==_||N.numSunShadows!==g||N.numDirectionalShadows!==y||N.numPointShadows!==S||N.numSpotShadows!==E||N.numSpotMaps!==M||N.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=w,n.point.length=m,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=E,n.spotShadowMap.length=E,n.spotLightMatrix.length=E+M-T,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,N.sunLength=f,N.directionalLength=p,N.pointLength=m,N.spotLength=v,N.rectAreaLength=w,N.hemiLength=_,N.numSunShadows=g,N.numDirectionalShadows=y,N.numPointShadows=S,N.numSpotShadows=E,N.numSpotMaps=M,N.numLightProbes=C,n.version=yx++)}function l(c,d){let h=0,u=0,f=0,g=0,x=0,p=0;const m=d.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){const _=c[v];if(_.isSunLight){const y=n.sun[h];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),h++}else if(_.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),o.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(o),y.direction.transformDirection(m),u++}else if(_.isSpotLight){const y=n.spot[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),o.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(o),y.direction.transformDirection(m),g++}else if(_.isRectAreaLight){const y=n.rectArea[x];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(_.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){const y=n.hemi[p];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),p++}}}return{setup:r,setupView:l,state:n}}function gh(i){const t=new Ex(i),e=[],n=[],o=[];function s(u){h.camera=u,e.length=0,n.length=0,o.length=0}function a(u){e.push(u)}function r(u){n.push(u)}function l(u){o.push(u)}function c(){t.setup(e)}function d(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:o,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:d,pushLight:a,pushShadow:r,pushLightProbeGrid:l}}function Tx(i){let t=new WeakMap;function e(o,s=0){const a=t.get(o);let r;return a===void 0?(r=new gh(i),t.set(o,[r])):s>=a.length?(r=new gh(i),a.push(r)):r=a[s],r}function n(){t=new WeakMap}return{get:e,dispose:n}}const Ax=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Px=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Rx=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],xh=new qe,gs=new F,Lr=new F;function Ix(i,t,e){let n=new tc;const o=new k,s=new k,a=new nn,r=new Bf,l=new Ff,c={},d=e.maxTextureSize,h={[po]:Bn,[Bn]:po,[yn]:yn},u=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new k},radius:{value:4}},vertexShader:Ax,fragmentShader:Cx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ke;g.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new R(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ys;let m=this.type;this.render=function(S,E,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Dd&&(pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ys);const T=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),D=i.state;D.setBlending(wi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const U=m!==this.type;U&&E.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(B=>B.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,B=S.length;I<B;I++){const Y=S[I],V=Y.shadow;if(V===void 0){pe("WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;o.copy(V.mapSize);const Q=V.getFrameExtents();o.multiply(Q),s.copy(V.mapSize),(o.x>d||o.y>d)&&(o.x>d&&(s.x=Math.floor(d/Q.x),o.x=s.x*Q.x,V.mapSize.x=s.x),o.y>d&&(s.y=Math.floor(d/Q.y),o.y=s.y*Q.y,V.mapSize.y=s.y));const G=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=G,V.map===null||U===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===_s){if(Y.isPointLight){pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new In(o.x,o.y,{format:xo,type:Fn,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),V.map.texture.name=Y.name+".shadowMap",V.map.depthTexture=new Ds(o.x,o.y,fi),V.map.depthTexture.name=Y.name+".shadowMapDepth",V.map.depthTexture.format=Oi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=En,V.map.depthTexture.magFilter=En}else Y.isPointLight?(V.map=new Md(o.x),V.map.depthTexture=new tf(o.x,bi)):(V.map=new In(o.x,o.y),V.map.depthTexture=new Ds(o.x,o.y,bi)),V.map.depthTexture.name=Y.name+".shadowMap",V.map.depthTexture.format=Oi,this.type===ys?(V.map.depthTexture.compareFunction=G?Kl:ql,V.map.depthTexture.minFilter=Pn,V.map.depthTexture.magFilter=Pn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=En,V.map.depthTexture.magFilter=En);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==o.x||V.map.height!==o.y)&&V.map.setSize(o.x,o.y);const j=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Y.isPointLight!==!0&&V.updateMatrices(Y,M);for(let st=0;st<j;st++){const Rt=V.getCamera(st);if(Y.isPointLight){const dt=V.camera,pt=V.matrix,Mt=Y.distance||dt.far;Mt!==dt.far&&(dt.far=Mt,dt.updateProjectionMatrix()),gs.setFromMatrixPosition(Y.matrixWorld),dt.position.copy(gs),Lr.copy(dt.position),Lr.add(Px[st]),dt.up.copy(Rx[st]),dt.lookAt(Lr),dt.updateMatrixWorld(),pt.makeTranslation(-gs.x,-gs.y,-gs.z),xh.multiplyMatrices(dt.projectionMatrix,dt.matrixWorldInverse),V._frustum.setFromProjectionMatrix(xh,dt.coordinateSystem,dt.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,st),i.clear();else{st===0&&(i.setRenderTarget(V.map),i.clear());const dt=V.getViewport(st);a.set(s.x*dt.x,s.y*dt.y,s.x*dt.z,s.y*dt.w),D.viewport(a)}n=V.getFrustum(st),_(E,M,Rt,Y,this.type)}V.isPointLightShadow!==!0&&this.type===_s&&v(V,M),V.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(T,C,N)};function v(S,E){const M=t.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new In(o.x,o.y,{format:xo,type:Fn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,M,u,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,M,f,x,null)}function w(S,E,M,T){let C=null;const N=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)C=N;else if(C=M.isPointLight===!0?l:r,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const D=C.uuid,U=E.uuid;let I=c[D];I===void 0&&(I={},c[D]=I);let B=I[U];B===void 0&&(B=C.clone(),I[U]=B,E.addEventListener("dispose",y)),C=B}if(C.visible=E.visible,C.wireframe=E.wireframe,T===_s?C.side=E.shadowSide!==null?E.shadowSide:E.side:C.side=E.shadowSide!==null?E.shadowSide:h[E.side],C.alphaMap=E.alphaMap,C.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,C.map=E.map,C.clipShadows=E.clipShadows,C.clippingPlanes=E.clippingPlanes,C.clipIntersection=E.clipIntersection,C.displacementMap=E.displacementMap,C.displacementScale=E.displacementScale,C.displacementBias=E.displacementBias,C.wireframeLinewidth=E.wireframeLinewidth,C.linewidth=E.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const D=i.properties.get(C);D.light=M}return C}function _(S,E,M,T,C){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===_s)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);const U=t.update(S),I=S.material;if(Array.isArray(I)){const B=U.groups;for(let Y=0,V=B.length;Y<V;Y++){const Q=B[Y],G=I[Q.materialIndex];if(G&&G.visible){const j=w(S,G,T,C);S.onBeforeShadow(i,S,E,M,U,j,Q),i.renderBufferDirect(M,null,U,j,S,Q),S.onAfterShadow(i,S,E,M,U,j,Q)}}}else if(I.visible){const B=w(S,I,T,C);S.onBeforeShadow(i,S,E,M,U,B,null),i.renderBufferDirect(M,null,U,B,S,null),S.onAfterShadow(i,S,E,M,U,B,null)}}const D=S.children;for(let U=0,I=D.length;U<I;U++)_(D[U],E,M,T,C)}function y(S){S.target.removeEventListener("dispose",y);for(const M in c){const T=c[M],C=S.target.uuid;C in T&&(T[C].dispose(),delete T[C])}}}function Lx(i,t){function e(){let Z=!1;const It=new nn;let mt=null;const Ot=new nn(0,0,0,0);return{setMask:function(Wt){mt!==Wt&&!Z&&(i.colorMask(Wt,Wt,Wt,Wt),mt=Wt)},setLocked:function(Wt){Z=Wt},setClear:function(Wt,At,se,Zt,ue){ue===!0&&(Wt*=Zt,At*=Zt,se*=Zt),It.set(Wt,At,se,Zt),Ot.equals(It)===!1&&(i.clearColor(Wt,At,se,Zt),Ot.copy(It))},reset:function(){Z=!1,mt=null,Ot.set(-1,0,0,0)}}}function n(){let Z=!1,It=!1,mt=null,Ot=null,Wt=null;return{setReversed:function(At){if(It!==At){const se=t.get("EXT_clip_control");At?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT),It=At;const Zt=Wt;Wt=null,this.setClear(Zt)}},getReversed:function(){return It},setTest:function(At){At?it(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(At){mt!==At&&!Z&&(i.depthMask(At),mt=At)},setFunc:function(At){if(It&&(At=pu[At]),Ot!==At){switch(At){case Gr:i.depthFunc(i.NEVER);break;case Hr:i.depthFunc(i.ALWAYS);break;case Vr:i.depthFunc(i.LESS);break;case Cs:i.depthFunc(i.LEQUAL);break;case Wr:i.depthFunc(i.EQUAL);break;case Xr:i.depthFunc(i.GEQUAL);break;case Yr:i.depthFunc(i.GREATER);break;case Zr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ot=At}},setLocked:function(At){Z=At},setClear:function(At){Wt!==At&&(Wt=At,It&&(At=1-At),i.clearDepth(At))},reset:function(){Z=!1,mt=null,Ot=null,Wt=null,It=!1}}}function o(){let Z=!1,It=null,mt=null,Ot=null,Wt=null,At=null,se=null,Zt=null,ue=null;return{setTest:function(Ae){Z||(Ae?it(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(Ae){It!==Ae&&!Z&&(i.stencilMask(Ae),It=Ae)},setFunc:function(Ae,Qe,rn){(mt!==Ae||Ot!==Qe||Wt!==rn)&&(i.stencilFunc(Ae,Qe,rn),mt=Ae,Ot=Qe,Wt=rn)},setOp:function(Ae,Qe,rn){(At!==Ae||se!==Qe||Zt!==rn)&&(i.stencilOp(Ae,Qe,rn),At=Ae,se=Qe,Zt=rn)},setLocked:function(Ae){Z=Ae},setClear:function(Ae){ue!==Ae&&(i.clearStencil(Ae),ue=Ae)},reset:function(){Z=!1,It=null,mt=null,Ot=null,Wt=null,At=null,se=null,Zt=null,ue=null}}}const s=new e,a=new n,r=new o,l=new WeakMap,c=new WeakMap;let d={},h={},u={},f=new WeakMap,g=[],x=null,p=!1,m=null,v=null,w=null,_=null,y=null,S=null,E=null,M=new $t(0,0,0),T=0,C=!1,N=null,D=null,U=null,I=null,B=null;const Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,Q=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=Q>=2);let j=null,st={};const Rt=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),pt=new nn().fromArray(Rt),Mt=new nn().fromArray(dt);function Nt(Z,It,mt,Ot){const Wt=new Uint8Array(4),At=i.createTexture();i.bindTexture(Z,At),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let se=0;se<mt;se++)Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?i.texImage3D(It,0,i.RGBA,1,1,Ot,0,i.RGBA,i.UNSIGNED_BYTE,Wt):i.texImage2D(It+se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Wt);return At}const K={};K[i.TEXTURE_2D]=Nt(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=Nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=Nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=Nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),r.setClear(0),it(i.DEPTH_TEST),a.setFunc(Cs),vt(!1),q(dc),it(i.CULL_FACE),rt(wi);function it(Z){d[Z]!==!0&&(i.enable(Z),d[Z]=!0)}function _t(Z){d[Z]!==!1&&(i.disable(Z),d[Z]=!1)}function Lt(Z,It){return u[Z]!==It?(i.bindFramebuffer(Z,It),u[Z]=It,Z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=It),Z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=It),!0):!1}function wt(Z,It){let mt=g,Ot=!1;if(Z){mt=f.get(It),mt===void 0&&(mt=[],f.set(It,mt));const Wt=Z.textures;if(mt.length!==Wt.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let At=0,se=Wt.length;At<se;At++)mt[At]=i.COLOR_ATTACHMENT0+At;mt.length=Wt.length,Ot=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,Ot=!0);Ot&&i.drawBuffers(mt)}function Dt(Z){return x!==Z?(i.useProgram(Z),x=Z,!0):!1}const Yt={[Ho]:i.FUNC_ADD,[Nd]:i.FUNC_SUBTRACT,[Bd]:i.FUNC_REVERSE_SUBTRACT};Yt[Fd]=i.MIN,Yt[kd]=i.MAX;const lt={[Od]:i.ZERO,[zd]:i.ONE,[Gd]:i.SRC_COLOR,[Bh]:i.SRC_ALPHA,[Zd]:i.SRC_ALPHA_SATURATE,[Xd]:i.DST_COLOR,[Vd]:i.DST_ALPHA,[Hd]:i.ONE_MINUS_SRC_COLOR,[Fh]:i.ONE_MINUS_SRC_ALPHA,[Yd]:i.ONE_MINUS_DST_COLOR,[Wd]:i.ONE_MINUS_DST_ALPHA,[qd]:i.CONSTANT_COLOR,[Kd]:i.ONE_MINUS_CONSTANT_COLOR,[$d]:i.CONSTANT_ALPHA,[Jd]:i.ONE_MINUS_CONSTANT_ALPHA};function rt(Z,It,mt,Ot,Wt,At,se,Zt,ue,Ae){if(Z===wi){p===!0&&(_t(i.BLEND),p=!1);return}if(p===!1&&(it(i.BLEND),p=!0),Z!==Ud){if(Z!==m||Ae!==C){if((v!==Ho||y!==Ho)&&(i.blendEquation(i.FUNC_ADD),v=Ho,y=Ho),Ae)switch(Z){case qo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mo:i.blendFunc(i.ONE,i.ONE);break;case uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ne("WebGLState: Invalid blending: ",Z);break}else switch(Z){case qo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uc:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fc:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",Z);break}w=null,_=null,S=null,E=null,M.set(0,0,0),T=0,m=Z,C=Ae}return}Wt=Wt||It,At=At||mt,se=se||Ot,(It!==v||Wt!==y)&&(i.blendEquationSeparate(Yt[It],Yt[Wt]),v=It,y=Wt),(mt!==w||Ot!==_||At!==S||se!==E)&&(i.blendFuncSeparate(lt[mt],lt[Ot],lt[At],lt[se]),w=mt,_=Ot,S=At,E=se),(Zt.equals(M)===!1||ue!==T)&&(i.blendColor(Zt.r,Zt.g,Zt.b,ue),M.copy(Zt),T=ue),m=Z,C=!1}function gt(Z,It){Z.side===yn?_t(i.CULL_FACE):it(i.CULL_FACE);let mt=Z.side===Bn;It&&(mt=!mt),vt(mt),Z.blending===qo&&Z.transparent===!1?rt(wi):rt(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),a.setFunc(Z.depthFunc),a.setTest(Z.depthTest),a.setMask(Z.depthWrite),s.setMask(Z.colorWrite);const Ot=Z.stencilWrite;r.setTest(Ot),Ot&&(r.setMask(Z.stencilWriteMask),r.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),r.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),ut(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(Z){N!==Z&&(Z?i.frontFace(i.CW):i.frontFace(i.CCW),N=Z)}function q(Z){Z!==Id?(it(i.CULL_FACE),Z!==D&&(Z===dc?i.cullFace(i.BACK):Z===Ld?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),D=Z}function W(Z){Z!==U&&(V&&i.lineWidth(Z),U=Z)}function ut(Z,It,mt){Z?(it(i.POLYGON_OFFSET_FILL),(I!==It||B!==mt)&&(I=It,B=mt,a.getReversed()&&(It=-It),i.polygonOffset(It,mt))):_t(i.POLYGON_OFFSET_FILL)}function ot(Z){Z?it(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function $(Z){Z===void 0&&(Z=i.TEXTURE0+Y-1),j!==Z&&(i.activeTexture(Z),j=Z)}function P(Z,It,mt){mt===void 0&&(j===null?mt=i.TEXTURE0+Y-1:mt=j);let Ot=st[mt];Ot===void 0&&(Ot={type:void 0,texture:void 0},st[mt]=Ot),(Ot.type!==Z||Ot.texture!==It)&&(j!==mt&&(i.activeTexture(mt),j=mt),i.bindTexture(Z,It||K[Z]),Ot.type=Z,Ot.texture=It)}function bt(){const Z=st[j];Z!==void 0&&Z.type!==void 0&&(i.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function Pt(){try{i.compressedTexImage2D(...arguments)}catch(Z){Ne("WebGLState:",Z)}}function L(){try{i.compressedTexImage3D(...arguments)}catch(Z){Ne("WebGLState:",Z)}}function b(){try{i.texSubImage2D(...arguments)}catch(Z){Ne("WebGLState:",Z)}}function O(){try{i.texSubImage3D(...arguments)}catch(Z){Ne("WebGLState:",Z)}}function H(){try{i.compressedTexSubImage2D(...arguments)}catch(Z){Ne("WebGLState:",Z)}}function J(){try{i.compressedTexSubImage3D(...arguments)}catch(Z){Ne("WebGLState:",Z)}}function Tt(){try{i.texStorage2D(...arguments)}catch(Z){Ne("WebGLState:",Z)}}function St(){try{i.texStorage3D(...arguments)}catch(Z){Ne("WebGLState:",Z)}}function ct(){try{i.texImage2D(...arguments)}catch(Z){Ne("WebGLState:",Z)}}function ht(){try{i.texImage3D(...arguments)}catch(Z){Ne("WebGLState:",Z)}}function nt(Z){return h[Z]!==void 0?h[Z]:i.getParameter(Z)}function xt(Z,It){h[Z]!==It&&(i.pixelStorei(Z,It),h[Z]=It)}function ft(Z){pt.equals(Z)===!1&&(i.scissor(Z.x,Z.y,Z.z,Z.w),pt.copy(Z))}function yt(Z){Mt.equals(Z)===!1&&(i.viewport(Z.x,Z.y,Z.z,Z.w),Mt.copy(Z))}function Bt(Z,It){let mt=c.get(It);mt===void 0&&(mt=new WeakMap,c.set(It,mt));let Ot=mt.get(Z);Ot===void 0&&(Ot=i.getUniformBlockIndex(It,Z.name),mt.set(Z,Ot))}function Ft(Z,It){const Ot=c.get(It).get(Z);l.get(It)!==Ot&&(i.uniformBlockBinding(It,Ot,Z.__bindingPointIndex),l.set(It,Ot))}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},h={},j=null,st={},u={},f=new WeakMap,g=[],x=null,p=!1,m=null,v=null,w=null,_=null,y=null,S=null,E=null,M=new $t(0,0,0),T=0,C=!1,N=null,D=null,U=null,I=null,B=null,pt.set(0,0,i.canvas.width,i.canvas.height),Mt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),r.reset()}return{buffers:{color:s,depth:a,stencil:r},enable:it,disable:_t,bindFramebuffer:Lt,drawBuffers:wt,useProgram:Dt,setBlending:rt,setMaterial:gt,setFlipSided:vt,setCullFace:q,setLineWidth:W,setPolygonOffset:ut,setScissorTest:ot,activeTexture:$,bindTexture:P,unbindTexture:bt,compressedTexImage2D:Pt,compressedTexImage3D:L,texImage2D:ct,texImage3D:ht,pixelStorei:xt,getParameter:nt,updateUBOMapping:Bt,uniformBlockBinding:Ft,texStorage2D:Tt,texStorage3D:St,texSubImage2D:b,texSubImage3D:O,compressedTexSubImage2D:H,compressedTexSubImage3D:J,scissor:ft,viewport:yt,reset:Vt}}function Dx(i,t,e,n,o,s,a){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new k,d=new WeakMap,h=new Set;let u;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,b){return g?new OffscreenCanvas(L,b):Ha("canvas")}function p(L,b,O){let H=1;const J=Pt(L);if((J.width>O||J.height>O)&&(H=O/Math.max(J.width,J.height)),H<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Tt=Math.floor(H*J.width),St=Math.floor(H*J.height);u===void 0&&(u=x(Tt,St));const ct=b?x(Tt,St):u;return ct.width=Tt,ct.height=St,ct.getContext("2d").drawImage(L,0,0,Tt,St),pe("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Tt+"x"+St+")."),ct}else return"data"in L&&pe("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),L;return L}function m(L){return L.generateMipmaps}function v(L){i.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(L,b,O,H,J,Tt=!1){if(L!==null){if(i[L]!==void 0)return i[L];pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let St;H&&(St=t.get("EXT_texture_norm16"),St||pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ct=b;if(b===i.RED&&(O===i.FLOAT&&(ct=i.R32F),O===i.HALF_FLOAT&&(ct=i.R16F),O===i.UNSIGNED_BYTE&&(ct=i.R8),O===i.UNSIGNED_SHORT&&St&&(ct=St.R16_EXT),O===i.SHORT&&St&&(ct=St.R16_SNORM_EXT)),b===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(ct=i.R8UI),O===i.UNSIGNED_SHORT&&(ct=i.R16UI),O===i.UNSIGNED_INT&&(ct=i.R32UI),O===i.BYTE&&(ct=i.R8I),O===i.SHORT&&(ct=i.R16I),O===i.INT&&(ct=i.R32I)),b===i.RG&&(O===i.FLOAT&&(ct=i.RG32F),O===i.HALF_FLOAT&&(ct=i.RG16F),O===i.UNSIGNED_BYTE&&(ct=i.RG8),O===i.UNSIGNED_SHORT&&St&&(ct=St.RG16_EXT),O===i.SHORT&&St&&(ct=St.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(ct=i.RG8UI),O===i.UNSIGNED_SHORT&&(ct=i.RG16UI),O===i.UNSIGNED_INT&&(ct=i.RG32UI),O===i.BYTE&&(ct=i.RG8I),O===i.SHORT&&(ct=i.RG16I),O===i.INT&&(ct=i.RG32I)),b===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),O===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),O===i.UNSIGNED_INT&&(ct=i.RGB32UI),O===i.BYTE&&(ct=i.RGB8I),O===i.SHORT&&(ct=i.RGB16I),O===i.INT&&(ct=i.RGB32I)),b===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),O===i.UNSIGNED_INT&&(ct=i.RGBA32UI),O===i.BYTE&&(ct=i.RGBA8I),O===i.SHORT&&(ct=i.RGBA16I),O===i.INT&&(ct=i.RGBA32I)),b===i.RGB&&(O===i.UNSIGNED_SHORT&&St&&(ct=St.RGB16_EXT),O===i.SHORT&&St&&(ct=St.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(ct=i.R11F_G11F_B10F)),b===i.RGBA){const ht=Tt?Ga:Ie.getTransfer(J);O===i.FLOAT&&(ct=i.RGBA32F),O===i.HALF_FLOAT&&(ct=i.RGBA16F),O===i.UNSIGNED_BYTE&&(ct=ht===Oe?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&St&&(ct=St.RGBA16_EXT),O===i.SHORT&&St&&(ct=St.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function y(L,b){let O;return L?b===null||b===bi||b===Is?O=i.DEPTH24_STENCIL8:b===fi?O=i.DEPTH32F_STENCIL8:b===Rs&&(O=i.DEPTH24_STENCIL8,pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===bi||b===Is?O=i.DEPTH_COMPONENT24:b===fi?O=i.DEPTH_COMPONENT32F:b===Rs&&(O=i.DEPTH_COMPONENT16),O}function S(L,b){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==En&&L.minFilter!==Pn?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function E(L){const b=L.target;b.removeEventListener("dispose",E),T(b),b.isVideoTexture&&d.delete(b),b.isHTMLTexture&&h.delete(b)}function M(L){const b=L.target;b.removeEventListener("dispose",M),N(b)}function T(L){const b=n.get(L);if(b.__webglInit===void 0)return;const O=L.source,H=f.get(O);if(H){const J=H[b.__cacheKey];J.usedTimes--,J.usedTimes===0&&C(L),Object.keys(H).length===0&&f.delete(O)}n.remove(L)}function C(L){const b=n.get(L);i.deleteTexture(b.__webglTexture);const O=L.source,H=f.get(O);delete H[b.__cacheKey],a.memory.textures--}function N(L){const b=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(b.__webglFramebuffer[H]))for(let J=0;J<b.__webglFramebuffer[H].length;J++)i.deleteFramebuffer(b.__webglFramebuffer[H][J]);else i.deleteFramebuffer(b.__webglFramebuffer[H]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[H])}else{if(Array.isArray(b.__webglFramebuffer))for(let H=0;H<b.__webglFramebuffer.length;H++)i.deleteFramebuffer(b.__webglFramebuffer[H]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let H=0;H<b.__webglColorRenderbuffer.length;H++)b.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[H]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const O=L.textures;for(let H=0,J=O.length;H<J;H++){const Tt=n.get(O[H]);Tt.__webglTexture&&(i.deleteTexture(Tt.__webglTexture),a.memory.textures--),n.remove(O[H])}n.remove(L)}let D=0;function U(){D=0}function I(){return D}function B(L){D=L}function Y(){const L=D;return L>=o.maxTextures&&pe("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+o.maxTextures),D+=1,L}function V(L){const b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function Q(L,b){const O=n.get(L);if(L.isVideoTexture&&P(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&O.__version!==L.version){const H=L.image;if(H===null)pe("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)pe("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(O,L,b);return}}else L.isExternalTexture&&(O.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+b)}function G(L,b){const O=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&O.__version!==L.version){_t(O,L,b);return}else L.isExternalTexture&&(O.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+b)}function j(L,b){const O=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&O.__version!==L.version){_t(O,L,b);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+b)}function st(L,b){const O=n.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&O.__version!==L.version){Lt(O,L,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+b)}const Rt={[Ps]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[qr]:i.MIRRORED_REPEAT},dt={[En]:i.NEAREST,[tu]:i.NEAREST_MIPMAP_NEAREST,[Gs]:i.NEAREST_MIPMAP_LINEAR,[Pn]:i.LINEAR,[er]:i.LINEAR_MIPMAP_NEAREST,[co]:i.LINEAR_MIPMAP_LINEAR},pt={[ou]:i.NEVER,[cu]:i.ALWAYS,[su]:i.LESS,[ql]:i.LEQUAL,[au]:i.EQUAL,[Kl]:i.GEQUAL,[ru]:i.GREATER,[lu]:i.NOTEQUAL};function Mt(L,b){if(b.type===fi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Pn||b.magFilter===er||b.magFilter===Gs||b.magFilter===co||b.minFilter===Pn||b.minFilter===er||b.minFilter===Gs||b.minFilter===co)&&pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,Rt[b.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Rt[b.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Rt[b.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,dt[b.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,dt[b.minFilter]),b.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,pt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===En||b.minFilter!==Gs&&b.minFilter!==co||b.type===fi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,o.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Nt(L,b){let O=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",E));const H=b.source;let J=f.get(H);J===void 0&&(J={},f.set(H,J));const Tt=V(b);if(Tt!==L.__cacheKey){J[Tt]===void 0&&(J[Tt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),J[Tt].usedTimes++;const St=J[L.__cacheKey];St!==void 0&&(J[L.__cacheKey].usedTimes--,St.usedTimes===0&&C(b)),L.__cacheKey=Tt,L.__webglTexture=J[Tt].texture}return O}function K(L,b,O){return Math.floor(Math.floor(L/O)/b)}function it(L,b,O,H){const Tt=L.updateRanges;if(Tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,O,H,b.data);else{Tt.sort((xt,ft)=>xt.start-ft.start);let St=0;for(let xt=1;xt<Tt.length;xt++){const ft=Tt[St],yt=Tt[xt],Bt=ft.start+ft.count,Ft=K(yt.start,b.width,4),Vt=K(ft.start,b.width,4);yt.start<=Bt+1&&Ft===Vt&&K(yt.start+yt.count-1,b.width,4)===Ft?ft.count=Math.max(ft.count,yt.start+yt.count-ft.start):(++St,Tt[St]=yt)}Tt.length=St+1;const ct=e.getParameter(i.UNPACK_ROW_LENGTH),ht=e.getParameter(i.UNPACK_SKIP_PIXELS),nt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let xt=0,ft=Tt.length;xt<ft;xt++){const yt=Tt[xt],Bt=Math.floor(yt.start/4),Ft=Math.ceil(yt.count/4),Vt=Bt%b.width,Z=Math.floor(Bt/b.width),It=Ft,mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Z),e.texSubImage2D(i.TEXTURE_2D,0,Vt,Z,It,mt,O,H,b.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ct),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,nt)}}function _t(L,b,O){let H=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(H=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(H=i.TEXTURE_3D);const J=Nt(L,b),Tt=b.source;e.bindTexture(H,L.__webglTexture,i.TEXTURE0+O);const St=n.get(Tt);if(Tt.version!==St.__version||J===!0){if(e.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const mt=Ie.getPrimaries(Ie.workingColorSpace),Ot=b.colorSpace===Bi?null:Ie.getPrimaries(b.colorSpace),Wt=b.colorSpace===Bi||mt===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let ht=p(b.image,!1,o.maxTextureSize);ht=bt(b,ht);const nt=s.convert(b.format,b.colorSpace),xt=s.convert(b.type);let ft=_(b.internalFormat,nt,xt,b.normalized,b.colorSpace,b.isVideoTexture);Mt(H,b);let yt;const Bt=b.mipmaps,Ft=b.isVideoTexture!==!0,Vt=St.__version===void 0||J===!0,Z=Tt.dataReady,It=S(b,ht);if(b.isDepthTexture)ft=y(b.format===ho,b.type),Vt&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,ft,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,ft,ht.width,ht.height,0,nt,xt,null));else if(b.isDataTexture)if(Bt.length>0){Ft&&Vt&&e.texStorage2D(i.TEXTURE_2D,It,ft,Bt[0].width,Bt[0].height);for(let mt=0,Ot=Bt.length;mt<Ot;mt++)yt=Bt[mt],Ft?Z&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,yt.width,yt.height,nt,xt,yt.data):e.texImage2D(i.TEXTURE_2D,mt,ft,yt.width,yt.height,0,nt,xt,yt.data);b.generateMipmaps=!1}else Ft?(Vt&&e.texStorage2D(i.TEXTURE_2D,It,ft,ht.width,ht.height),Z&&it(b,ht,nt,xt)):e.texImage2D(i.TEXTURE_2D,0,ft,ht.width,ht.height,0,nt,xt,ht.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ft&&Vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,ft,Bt[0].width,Bt[0].height,ht.depth);for(let mt=0,Ot=Bt.length;mt<Ot;mt++)if(yt=Bt[mt],b.format!==pi)if(nt!==null)if(Ft){if(Z)if(b.layerUpdates.size>0){const Wt=$c(yt.width,yt.height,b.format,b.type);for(const At of b.layerUpdates){const se=yt.data.subarray(At*Wt/yt.data.BYTES_PER_ELEMENT,(At+1)*Wt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,At,yt.width,yt.height,1,nt,se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,yt.width,yt.height,ht.depth,nt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,ft,yt.width,yt.height,ht.depth,0,yt.data,0,0);else pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?Z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,yt.width,yt.height,ht.depth,nt,xt,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,ft,yt.width,yt.height,ht.depth,0,nt,xt,yt.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Ft&&Vt&&e.texStorage2D(i.TEXTURE_2D,It,ft,Bt[0].width,Bt[0].height);for(let mt=0,Ot=Bt.length;mt<Ot;mt++)yt=Bt[mt],b.format!==pi?nt!==null?Ft?Z&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,yt.width,yt.height,nt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,ft,yt.width,yt.height,0,yt.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?Z&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,yt.width,yt.height,nt,xt,yt.data):e.texImage2D(i.TEXTURE_2D,mt,ft,yt.width,yt.height,0,nt,xt,yt.data)}else if(b.isDataArrayTexture)if(Ft){if(Vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,ft,ht.width,ht.height,ht.depth),Z)if(b.layerUpdates.size>0){const mt=$c(ht.width,ht.height,b.format,b.type);for(const Ot of b.layerUpdates){const Wt=ht.data.subarray(Ot*mt/ht.data.BYTES_PER_ELEMENT,(Ot+1)*mt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ot,ht.width,ht.height,1,nt,xt,Wt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,nt,xt,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ft,ht.width,ht.height,ht.depth,0,nt,xt,ht.data);else if(b.isData3DTexture)Ft?(Vt&&e.texStorage3D(i.TEXTURE_3D,It,ft,ht.width,ht.height,ht.depth),Z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,nt,xt,ht.data)):e.texImage3D(i.TEXTURE_3D,0,ft,ht.width,ht.height,ht.depth,0,nt,xt,ht.data);else if(b.isFramebufferTexture){if(Vt)if(Ft)e.texStorage2D(i.TEXTURE_2D,It,ft,ht.width,ht.height);else{let mt=ht.width,Ot=ht.height;for(let Wt=0;Wt<It;Wt++)e.texImage2D(i.TEXTURE_2D,Wt,ft,mt,Ot,0,nt,xt,null),mt>>=1,Ot>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){const mt=i.canvas;if(mt.hasAttribute("layoutsubtree")||mt.setAttribute("layoutsubtree","true"),ht.parentNode!==mt){mt.appendChild(ht),h.add(b),mt.onpaint=Ot=>{const Wt=Ot.changedElements;for(const At of h)Wt.includes(At.image)&&(At.needsUpdate=!0)},mt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ht);else{const Wt=i.RGBA,At=i.RGBA,se=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Wt,At,se,ht)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Bt.length>0){if(Ft&&Vt){const mt=Pt(Bt[0]);e.texStorage2D(i.TEXTURE_2D,It,ft,mt.width,mt.height)}for(let mt=0,Ot=Bt.length;mt<Ot;mt++)yt=Bt[mt],Ft?Z&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,nt,xt,yt):e.texImage2D(i.TEXTURE_2D,mt,ft,nt,xt,yt);b.generateMipmaps=!1}else if(Ft){if(Vt){const mt=Pt(ht);e.texStorage2D(i.TEXTURE_2D,It,ft,mt.width,mt.height)}Z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt,xt,ht)}else e.texImage2D(i.TEXTURE_2D,0,ft,nt,xt,ht);m(b)&&v(H),St.__version=Tt.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Lt(L,b,O){if(b.image.length!==6)return;const H=Nt(L,b),J=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+O);const Tt=n.get(J);if(J.version!==Tt.__version||H===!0){e.activeTexture(i.TEXTURE0+O);const St=Ie.getPrimaries(Ie.workingColorSpace),ct=b.colorSpace===Bi?null:Ie.getPrimaries(b.colorSpace),ht=b.colorSpace===Bi||St===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);const nt=b.isCompressedTexture||b.image[0].isCompressedTexture,xt=b.image[0]&&b.image[0].isDataTexture,ft=[];for(let At=0;At<6;At++)!nt&&!xt?ft[At]=p(b.image[At],!0,o.maxCubemapSize):ft[At]=xt?b.image[At].image:b.image[At],ft[At]=bt(b,ft[At]);const yt=ft[0],Bt=s.convert(b.format,b.colorSpace),Ft=s.convert(b.type),Vt=_(b.internalFormat,Bt,Ft,b.normalized,b.colorSpace),Z=b.isVideoTexture!==!0,It=Tt.__version===void 0||H===!0,mt=J.dataReady;let Ot=S(b,yt);Mt(i.TEXTURE_CUBE_MAP,b);let Wt;if(nt){Z&&It&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,Vt,yt.width,yt.height);for(let At=0;At<6;At++){Wt=ft[At].mipmaps;for(let se=0;se<Wt.length;se++){const Zt=Wt[se];b.format!==pi?Bt!==null?Z?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,se,0,0,Zt.width,Zt.height,Bt,Zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,se,Vt,Zt.width,Zt.height,0,Zt.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,se,0,0,Zt.width,Zt.height,Bt,Ft,Zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,se,Vt,Zt.width,Zt.height,0,Bt,Ft,Zt.data)}}}else{if(Wt=b.mipmaps,Z&&It){Wt.length>0&&Ot++;const At=Pt(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,Vt,At.width,At.height)}for(let At=0;At<6;At++)if(xt){Z?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,ft[At].width,ft[At].height,Bt,Ft,ft[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Vt,ft[At].width,ft[At].height,0,Bt,Ft,ft[At].data);for(let se=0;se<Wt.length;se++){const ue=Wt[se].image[At].image;Z?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,se+1,0,0,ue.width,ue.height,Bt,Ft,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,se+1,Vt,ue.width,ue.height,0,Bt,Ft,ue.data)}}else{Z?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,Bt,Ft,ft[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Vt,Bt,Ft,ft[At]);for(let se=0;se<Wt.length;se++){const Zt=Wt[se];Z?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,se+1,0,0,Bt,Ft,Zt.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,se+1,Vt,Bt,Ft,Zt.image[At])}}}m(b)&&v(i.TEXTURE_CUBE_MAP),Tt.__version=J.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function wt(L,b,O,H,J,Tt){const St=s.convert(O.format,O.colorSpace),ct=s.convert(O.type),ht=_(O.internalFormat,St,ct,O.normalized,O.colorSpace),nt=n.get(b),xt=n.get(O);if(xt.__renderTarget=b,!nt.__hasExternalTextures){const ft=Math.max(1,b.width>>Tt),yt=Math.max(1,b.height>>Tt);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,Tt,ht,ft,yt,b.depth,0,St,ct,null):e.texImage2D(J,Tt,ht,ft,yt,0,St,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),$(b)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,J,xt.__webglTexture,0,ot(b)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,H,J,xt.__webglTexture,Tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(L,b,O){if(i.bindRenderbuffer(i.RENDERBUFFER,L),b.depthBuffer){const H=b.depthTexture,J=H&&H.isDepthTexture?H.type:null,Tt=y(b.stencilBuffer,J),St=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;$(b)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot(b),Tt,b.width,b.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot(b),Tt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,L)}else{const H=b.textures;for(let J=0;J<H.length;J++){const Tt=H[J],St=s.convert(Tt.format,Tt.colorSpace),ct=s.convert(Tt.type),ht=_(Tt.internalFormat,St,ct,Tt.normalized,Tt.colorSpace);$(b)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot(b),ht,b.width,b.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot(b),ht,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ht,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Yt(L,b,O){const H=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const J=n.get(b.depthTexture);if(J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),H){if(J.__webglInit===void 0&&(J.__webglInit=!0,b.depthTexture.addEventListener("dispose",E)),J.__webglTexture===void 0){J.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Mt(i.TEXTURE_CUBE_MAP,b.depthTexture);const nt=s.convert(b.depthTexture.format),xt=s.convert(b.depthTexture.type);let ft;b.depthTexture.format===Oi?ft=i.DEPTH_COMPONENT24:b.depthTexture.format===ho&&(ft=i.DEPTH24_STENCIL8);for(let yt=0;yt<6;yt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ft,b.width,b.height,0,nt,xt,null)}}else Q(b.depthTexture,0);const Tt=J.__webglTexture,St=ot(b),ct=H?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,ht=b.depthTexture.format===ho?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Oi)$(b)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,ct,Tt,0,St):i.framebufferTexture2D(i.FRAMEBUFFER,ht,ct,Tt,0);else if(b.depthTexture.format===ho)$(b)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,ct,Tt,0,St):i.framebufferTexture2D(i.FRAMEBUFFER,ht,ct,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(L){const b=n.get(L),O=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){const H=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),H){const J=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,H.removeEventListener("dispose",J)};H.addEventListener("dispose",J),b.__depthDisposeCallback=J}b.__boundDepthTexture=H}if(L.depthTexture&&!b.__autoAllocateDepthBuffer)if(O)for(let H=0;H<6;H++)Yt(b.__webglFramebuffer[H],L,H);else{const H=L.texture.mipmaps;H&&H.length>0?Yt(b.__webglFramebuffer[0],L,0):Yt(b.__webglFramebuffer,L,0)}else if(O){b.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[H]),b.__webglDepthbuffer[H]===void 0)b.__webglDepthbuffer[H]=i.createRenderbuffer(),Dt(b.__webglDepthbuffer[H],L,!1);else{const J=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=b.__webglDepthbuffer[H];i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Tt)}}else{const H=L.texture.mipmaps;if(H&&H.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Dt(b.__webglDepthbuffer,L,!1);else{const J=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Tt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(L,b,O){const H=n.get(L);b!==void 0&&wt(H.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&lt(L)}function gt(L){const b=L.texture,O=n.get(L),H=n.get(b);L.addEventListener("dispose",M);const J=L.textures,Tt=L.isWebGLCubeRenderTarget===!0,St=J.length>1;if(St||(H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture()),H.__version=b.version,a.memory.textures++),Tt){O.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[ct]=[];for(let ht=0;ht<b.mipmaps.length;ht++)O.__webglFramebuffer[ct][ht]=i.createFramebuffer()}else O.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let ct=0;ct<b.mipmaps.length;ct++)O.__webglFramebuffer[ct]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(St)for(let ct=0,ht=J.length;ct<ht;ct++){const nt=n.get(J[ct]);nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&$(L)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ct=0;ct<J.length;ct++){const ht=J[ct];O.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ct]);const nt=s.convert(ht.format,ht.colorSpace),xt=s.convert(ht.type),ft=_(ht.internalFormat,nt,xt,ht.normalized,ht.colorSpace,L.isXRRenderTarget===!0),yt=ot(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,ft,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,O.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Dt(O.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),Mt(i.TEXTURE_CUBE_MAP,b);for(let ct=0;ct<6;ct++)if(b.mipmaps&&b.mipmaps.length>0)for(let ht=0;ht<b.mipmaps.length;ht++)wt(O.__webglFramebuffer[ct][ht],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,ht);else wt(O.__webglFramebuffer[ct],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(b)&&v(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let ct=0,ht=J.length;ct<ht;ct++){const nt=J[ct],xt=n.get(nt);let ft=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ft=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,xt.__webglTexture),Mt(ft,nt),wt(O.__webglFramebuffer,L,nt,i.COLOR_ATTACHMENT0+ct,ft,0),m(nt)&&v(ft)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ct=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,H.__webglTexture),Mt(ct,b),b.mipmaps&&b.mipmaps.length>0)for(let ht=0;ht<b.mipmaps.length;ht++)wt(O.__webglFramebuffer[ht],L,b,i.COLOR_ATTACHMENT0,ct,ht);else wt(O.__webglFramebuffer,L,b,i.COLOR_ATTACHMENT0,ct,0);m(b)&&v(ct),e.unbindTexture()}L.depthBuffer&&lt(L)}function vt(L){const b=L.textures;for(let O=0,H=b.length;O<H;O++){const J=b[O];if(m(J)){const Tt=w(L),St=n.get(J).__webglTexture;e.bindTexture(Tt,St),v(Tt),e.unbindTexture()}}}const q=[],W=[];function ut(L){if(L.samples>0){if($(L)===!1){const b=L.textures,O=L.width,H=L.height;let J=i.COLOR_BUFFER_BIT;const Tt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(L),ct=b.length>1;if(ct)for(let nt=0;nt<b.length;nt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer);const ht=L.texture.mipmaps;ht&&ht.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let nt=0;nt<b.length;nt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[nt]);const xt=n.get(b[nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xt,0)}i.blitFramebuffer(0,0,O,H,0,0,O,H,J,i.NEAREST),l===!0&&(q.length=0,W.length=0,q.push(i.COLOR_ATTACHMENT0+nt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&(q.push(Tt),W.push(Tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,W)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,q))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let nt=0;nt<b.length;nt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,St.__webglColorRenderbuffer[nt]);const xt=n.get(b[nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.TEXTURE_2D,xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){const b=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ot(L){return Math.min(o.maxSamples,L.samples)}function $(L){const b=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function P(L){const b=a.render.frame;d.get(L)!==b&&(d.set(L,b),L.update())}function bt(L,b){const O=L.colorSpace,H=L.format,J=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||O!==za&&O!==Bi&&(Ie.getTransfer(O)===Oe?(H!==pi||J!==Qn)&&pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",O)),b}function Pt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=U,this.getTextureUnits=I,this.setTextureUnits=B,this.setTexture2D=Q,this.setTexture2DArray=G,this.setTexture3D=j,this.setTextureCube=st,this.rebindTextures=rt,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=$,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Ux(i,t){function e(n,o=Bi){let s;const a=Ie.getTransfer(o);if(n===Qn)return i.UNSIGNED_BYTE;if(n===Hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zh)return i.BYTE;if(n===Gh)return i.SHORT;if(n===Rs)return i.UNSIGNED_SHORT;if(n===Gl)return i.INT;if(n===bi)return i.UNSIGNED_INT;if(n===fi)return i.FLOAT;if(n===Fn)return i.HALF_FLOAT;if(n===Wh)return i.ALPHA;if(n===Xh)return i.RGB;if(n===pi)return i.RGBA;if(n===Oi)return i.DEPTH_COMPONENT;if(n===ho)return i.DEPTH_STENCIL;if(n===Wl)return i.RED;if(n===Xl)return i.RED_INTEGER;if(n===xo)return i.RG;if(n===Yl)return i.RG_INTEGER;if(n===Zl)return i.RGBA_INTEGER;if(n===La||n===Da||n===Ua||n===Na)if(a===Oe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===La)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ua)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===La)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Da)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ua)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Na)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kr||n===$r||n===Jr||n===Qr)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Kr)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$r)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jr)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qr)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jr||n===tl||n===el||n===nl||n===il||n===ka||n===ol)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===jr||n===tl)return a===Oe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===el)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===nl)return s.COMPRESSED_R11_EAC;if(n===il)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ka)return s.COMPRESSED_RG11_EAC;if(n===ol)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===sl||n===al||n===rl||n===ll||n===cl||n===hl||n===dl||n===ul||n===fl||n===pl||n===ml||n===gl||n===xl||n===vl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===sl)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===al)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rl)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ll)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cl)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hl)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dl)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ul)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fl)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pl)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ml)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gl)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xl)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vl)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_l||n===Ml||n===wl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===_l)return a===Oe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ml)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sl||n===yl||n===Oa||n===bl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Sl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===yl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Nx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bx=`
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

}`;class Fx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new nd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Je({vertexShader:Nx,fragmentShader:Bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new R(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kx extends to{constructor(t,e){super();const n=this;let o=null,s=1,a=null,r="local-floor",l=1,c=null,d=null,h=null,u=null,f=null,g=null;const x=typeof XRWebGLBinding<"u",p=new Fx,m={},v=e.getContextAttributes();let w=null,_=null;const y=[],S=[],E=new k;let M=null,T=null;const C=new Hn;C.viewport=new nn;const N=new Hn;N.viewport=new nn;const D=[C,N],U=new Xf;let I=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let it=y[K];return it===void 0&&(it=new lr,y[K]=it),it.getTargetRaySpace()},this.getControllerGrip=function(K){let it=y[K];return it===void 0&&(it=new lr,y[K]=it),it.getGripSpace()},this.getHand=function(K){let it=y[K];return it===void 0&&(it=new lr,y[K]=it),it.getHandSpace()};function Y(K){const it=S.indexOf(K.inputSource);if(it===-1)return;const _t=y[it];_t!==void 0&&(_t.update(K.inputSource,K.frame,c||a),_t.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){o.removeEventListener("select",Y),o.removeEventListener("selectstart",Y),o.removeEventListener("selectend",Y),o.removeEventListener("squeeze",Y),o.removeEventListener("squeezestart",Y),o.removeEventListener("squeezeend",Y),o.removeEventListener("end",V),o.removeEventListener("inputsourceschange",Q);for(let K=0;K<y.length;K++){const it=S[K];it!==null&&(S[K]=null,y[K].disconnect(it))}I=null,B=null,p.reset();for(const K in m)delete m[K];if(t.setRenderTarget(w),f=null,u=null,h=null,o=null,_=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(E.width,E.height,!1),T!==null){const K=T.camera;K.fov=T.fov,K.zoom=T.zoom,K.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){r=K,n.isPresenting===!0&&pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(o,e)),h},this.getFrame=function(){return g},this.getSession=function(){return o},this.setSession=async function(K){if(o=K,o!==null){if(w=t.getRenderTarget(),o.addEventListener("select",Y),o.addEventListener("selectstart",Y),o.addEventListener("selectend",Y),o.addEventListener("squeeze",Y),o.addEventListener("squeezestart",Y),o.addEventListener("squeezeend",Y),o.addEventListener("end",V),o.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Lt=null,wt=null;v.depth&&(wt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=v.stencil?ho:Oi,Lt=v.stencil?Is:bi);const Dt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(Dt),o.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new In(u.textureWidth,u.textureHeight,{format:pi,type:Qn,depthTexture:new Ds(u.textureWidth,u.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const _t={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(o,e,_t),o.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new In(f.framebufferWidth,f.framebufferHeight,{format:pi,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await o.requestReferenceSpace(r),Nt.setContext(o),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(K){for(let it=0;it<K.removed.length;it++){const _t=K.removed[it],Lt=S.indexOf(_t);Lt>=0&&(S[Lt]=null,y[Lt].disconnect(_t))}for(let it=0;it<K.added.length;it++){const _t=K.added[it];let Lt=S.indexOf(_t);if(Lt===-1){for(let Dt=0;Dt<y.length;Dt++)if(Dt>=S.length){S.push(_t),Lt=Dt;break}else if(S[Dt]===null){S[Dt]=_t,Lt=Dt;break}if(Lt===-1)break}const wt=y[Lt];wt&&wt.connect(_t)}}const G=new F,j=new F;function st(K,it,_t){G.setFromMatrixPosition(it.matrixWorld),j.setFromMatrixPosition(_t.matrixWorld);const Lt=G.distanceTo(j),wt=it.projectionMatrix.elements,Dt=_t.projectionMatrix.elements,Yt=wt[14]/(wt[10]-1),lt=wt[14]/(wt[10]+1),rt=(wt[9]+1)/wt[5],gt=(wt[9]-1)/wt[5],vt=(wt[8]-1)/wt[0],q=(Dt[8]+1)/Dt[0],W=Yt*vt,ut=Yt*q,ot=Lt/(-vt+q),$=ot*-vt;if(it.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX($),K.translateZ(ot),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),wt[10]===-1)K.projectionMatrix.copy(it.projectionMatrix),K.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const P=Yt+ot,bt=lt+ot,Pt=W-$,L=ut+(Lt-$),b=rt*lt/bt*P,O=gt*lt/bt*P;K.projectionMatrix.makePerspective(Pt,L,b,O,P,bt),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Rt(K,it){it===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(it.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(o===null)return;let it=K.near,_t=K.far;p.texture!==null&&(p.depthNear>0&&(it=p.depthNear),p.depthFar>0&&(_t=p.depthFar)),U.near=N.near=C.near=it,U.far=N.far=C.far=_t,(I!==U.near||B!==U.far)&&(o.updateRenderState({depthNear:U.near,depthFar:U.far}),I=U.near,B=U.far),U.layers.mask=K.layers.mask|6,C.layers.mask=U.layers.mask&-5,N.layers.mask=U.layers.mask&-3;const Lt=K.parent,wt=U.cameras;Rt(U,Lt);for(let Dt=0;Dt<wt.length;Dt++)Rt(wt[Dt],Lt);wt.length===2?st(U,C,N):U.projectionMatrix.copy(C.projectionMatrix),T===null&&K.isPerspectiveCamera&&(T={camera:K,fov:K.fov,zoom:K.zoom}),dt(K,U,Lt)};function dt(K,it,_t){_t===null?K.matrix.copy(it.matrixWorld):(K.matrix.copy(_t.matrixWorld),K.matrix.invert(),K.matrix.multiply(it.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(it.projectionMatrix),K.projectionMatrixInverse.copy(it.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ts*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(K){return m[K]};let pt=null;function Mt(K,it){if(d=it.getViewerPose(c||a),g=it,d!==null){const _t=d.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Lt=!1;_t.length!==U.cameras.length&&(U.cameras.length=0,Lt=!0);for(let lt=0;lt<_t.length;lt++){const rt=_t[lt];let gt=null;if(f!==null)gt=f.getViewport(rt);else{const q=h.getViewSubImage(u,rt);gt=q.viewport,lt===0&&(t.setRenderTargetTextures(_,q.colorTexture,q.depthStencilTexture),t.setRenderTarget(_))}let vt=D[lt];vt===void 0&&(vt=new Hn,vt.layers.enable(lt),vt.viewport=new nn,D[lt]=vt),vt.matrix.fromArray(rt.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(rt.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(gt.x,gt.y,gt.width,gt.height),lt===0&&(U.matrix.copy(vt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Lt===!0&&U.cameras.push(vt)}const wt=o.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&x){h=n.getBinding();const lt=h.getDepthInformation(_t[0]);lt&&lt.isValid&&lt.texture&&p.init(lt,o.renderState)}if(wt&&wt.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let lt=0;lt<_t.length;lt++){const rt=_t[lt].camera;if(rt){let gt=m[rt];gt||(gt=new nd,m[rt]=gt);const vt=h.getCameraImage(rt);gt.sourceTexture=vt}}}}for(let _t=0;_t<y.length;_t++){const Lt=S[_t],wt=y[_t];Lt!==null&&wt!==void 0&&wt.update(Lt,it,c||a)}pt&&pt(K,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}const Nt=new vd;Nt.setAnimationLoop(Mt),this.setAnimationLoop=function(K){pt=K},this.dispose=function(){}}}const Ox=new qe,Ed=new we;Ed.set(-1,0,0,0,1,0,0,0,1);function zx(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,ud(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function o(p,m,v,w,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(p,m):m.isMeshLambertMaterial?(s(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),d(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),x(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&r(p,m)):m.isPointsMaterial?l(p,m,v,w):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Bn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Bn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const v=t.get(m),w=v.envMap,_=v.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(Ox.makeRotationFromEuler(_)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Ed),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function r(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=w*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Bn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:o}}function Gx(i,t,e,n){let o={},s={},a=[];const r=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){const S=y.program;n.uniformBlockBinding(_,S)}function c(_,y){let S=o[_.id];S===void 0&&(p(_),S=d(_),o[_.id]=S,_.addEventListener("dispose",v));const E=y.program;n.updateUBOMapping(_,E);const M=t.render.frame;s[_.id]!==M&&(u(_),s[_.id]=M)}function d(_){const y=h();_.__bindingPointIndex=y;const S=i.createBuffer(),E=_.__size,M=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,E,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,S),S}function h(){for(let _=0;_<r;_++)if(a.indexOf(_)===-1)return a.push(_),_;return Ne("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){const y=o[_.id],S=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let M=0,T=S.length;M<T;M++){const C=S[M];if(Array.isArray(C))for(let N=0,D=C.length;N<D;N++)f(C[N],M,N,E);else f(C,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,y,S,E){if(x(_,y,S,E)===!0){const M=_.__offset,T=_.value;if(Array.isArray(T)){let C=0;for(let N=0;N<T.length;N++){const D=T[N],U=m(D);g(D,_.__data,C),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(C+=U.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(T,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function g(_,y,S){typeof _=="number"||typeof _=="boolean"?y[0]=_:_.isMatrix3?(y[0]=_.elements[0],y[1]=_.elements[1],y[2]=_.elements[2],y[3]=0,y[4]=_.elements[3],y[5]=_.elements[4],y[6]=_.elements[5],y[7]=0,y[8]=_.elements[6],y[9]=_.elements[7],y[10]=_.elements[8],y[11]=0):ArrayBuffer.isView(_)?y.set(new _.constructor(_.buffer,_.byteOffset,y.length)):_.toArray(y,S)}function x(_,y,S,E){const M=_.value,T=y+"_"+S;if(E[T]===void 0)return typeof M=="number"||typeof M=="boolean"?E[T]=M:ArrayBuffer.isView(M)?E[T]=M.slice():E[T]=M.clone(),!0;{const C=E[T];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return E[T]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(C.equals(M)===!1)return C.copy(M),!0}}return!1}function p(_){const y=_.uniforms;let S=0;const E=16;for(let T=0,C=y.length;T<C;T++){const N=Array.isArray(y[T])?y[T]:[y[T]];for(let D=0,U=N.length;D<U;D++){const I=N[D],B=Array.isArray(I.value)?I.value:[I.value];for(let Y=0,V=B.length;Y<V;Y++){const Q=B[Y],G=m(Q),j=S%E,st=j%G.boundary,Rt=j+st;S+=st,Rt!==0&&E-Rt<G.storage&&(S+=E-Rt),I.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=S,S+=G.storage}}}const M=S%E;return M>0&&(S+=E-M),_.__size=S,_.__cache={},this}function m(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):pe("WebGLRenderer: Unsupported uniform value type.",_),y}function v(_){const y=_.target;y.removeEventListener("dispose",v);const S=a.indexOf(y.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(o[y.id]),delete o[y.id],delete s[y.id]}function w(){for(const _ in o)i.deleteBuffer(o[_]);a=[],o={},s={}}return{bind:l,update:c,dispose:w}}const Hx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let xi=null;function Vx(){return xi===null&&(xi=new jh(Hx,16,16,xo,Fn),xi.name="DFG_LUT",xi.minFilter=Pn,xi.magFilter=Pn,xi.wrapS=Un,xi.wrapT=Un,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}class Wx{constructor(t={}){const{canvas:e=uu(),context:n=null,depth:o=!0,stencil:s=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Qn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const x=f,p=new Set([Zl,Yl,Xl]),m=new Set([Qn,bi,Rs,Is,Hl,Vl]),v=new Uint32Array(4),w=new Int32Array(4),_=new F;let y=null,S=null;const E=[],M=[];let T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let N=!1,D=null,U=null,I=null,B=null;this._outputColorSpace=Gn;let Y=0,V=0,Q=null,G=-1,j=null;const st=new nn,Rt=new nn;let dt=null;const pt=new $t(0);let Mt=0,Nt=e.width,K=e.height,it=1,_t=null,Lt=null;const wt=new nn(0,0,Nt,K),Dt=new nn(0,0,Nt,K);let Yt=!1;const lt=new tc;let rt=!1,gt=!1;const vt=new qe,q=new F,W=new nn,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ot=!1;function $(){return Q===null?it:1}let P=n;function bt(A,X){return e.getContext(A,X)}let Pt,L,b,O,H,J,Tt,St,ct,ht,nt,xt,ft,yt,Bt,Ft,Vt,Z,It,mt,Ot,Wt,At;try{const A={alpha:!0,depth:o,stencil:s,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ul}`),e.addEventListener("webglcontextlost",ue,!1),e.addEventListener("webglcontextrestored",Ae,!1),e.addEventListener("webglcontextcreationerror",Qe,!1),P===null){const X="webgl2";if(P=bt(X,A),P===null)throw bt(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}se()}catch(A){throw e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",Ae,!1),e.removeEventListener("webglcontextcreationerror",Qe,!1),Ne("WebGLRenderer: "+A.message),A}function se(){Pt=new Vm(P),Pt.init(),Ot=new Ux(P,Pt),L=new Dm(P,Pt,t,Ot),b=new Lx(P,Pt),L.reversedDepthBuffer&&u&&b.buffers.depth.setReversed(!0),U=P.createFramebuffer(),I=P.createFramebuffer(),B=P.createFramebuffer(),O=new Ym(P),H=new vx,J=new Dx(P,Pt,b,H,L,Ot,O),Tt=new Hm(C),St=new qf(P),Wt=new Im(P,St),ct=new Wm(P,St,O,Wt),ht=new qm(P,ct,St,Wt,O),Z=new Zm(P,L,J),Bt=new Um(H),nt=new xx(C,Tt,Pt,L,Wt,Bt),xt=new zx(C,H),ft=new Mx,yt=new Tx(Pt),Vt=new Rm(C,Tt,b,ht,g,l),Ft=new Ix(C,ht,L),At=new Gx(P,O,L,b),It=new Lm(P,Pt,O),mt=new Xm(P,Pt,O),O.programs=nt.programs,C.capabilities=L,C.extensions=Pt,C.properties=H,C.renderLists=ft,C.shadowMap=Ft,C.state=b,C.info=O}x!==Qn&&(T=new $m(x,e.width,e.height,r,o,s));const Zt=new kx(C,P);this.xr=Zt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const A=Pt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Pt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(A){A!==void 0&&(it=A,this.setSize(Nt,K,!1))},this.getSize=function(A){return A.set(Nt,K)},this.setSize=function(A,X,tt=!0){if(Zt.isPresenting){pe("WebGLRenderer: Can't change size while VR device is presenting.");return}Nt=A,K=X,e.width=Math.floor(A*it),e.height=Math.floor(X*it),tt===!0&&(e.style.width=A+"px",e.style.height=X+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(Nt*it,K*it).floor()},this.setDrawingBufferSize=function(A,X,tt){Nt=A,K=X,it=tt,e.width=Math.floor(A*tt),e.height=Math.floor(X*tt),this.setViewport(0,0,A,X)},this.setEffects=function(A){if(x===Qn){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let X=0;X<A.length;X++)if(A[X].isOutputPass===!0){pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(st)},this.getViewport=function(A){return A.copy(wt)},this.setViewport=function(A,X,tt,et){A.isVector4?wt.set(A.x,A.y,A.z,A.w):wt.set(A,X,tt,et),b.viewport(st.copy(wt).multiplyScalar(it).round())},this.getScissor=function(A){return A.copy(Dt)},this.setScissor=function(A,X,tt,et){A.isVector4?Dt.set(A.x,A.y,A.z,A.w):Dt.set(A,X,tt,et),b.scissor(Rt.copy(Dt).multiplyScalar(it).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(A){b.setScissorTest(Yt=A)},this.setOpaqueSort=function(A){_t=A},this.setTransparentSort=function(A){Lt=A},this.getClearColor=function(A){return A.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor(...arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,tt=!0){let et=0;if(A){let at=!1;if(Q!==null){const qt=Q.texture.format;at=p.has(qt)}if(at){const qt=Q.texture.type,Qt=m.has(qt),Xt=Vt.getClearColor(),oe=Vt.getClearAlpha(),le=Xt.r,xe=Xt.g,_e=Xt.b;Qt?(v[0]=le,v[1]=xe,v[2]=_e,v[3]=oe,P.clearBufferuiv(P.COLOR,0,v)):(w[0]=le,w[1]=xe,w[2]=_e,w[3]=oe,P.clearBufferiv(P.COLOR,0,w))}else et|=P.COLOR_BUFFER_BIT}X&&(et|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(et|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&P.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",Ae,!1),e.removeEventListener("webglcontextcreationerror",Qe,!1),Vt.dispose(),ft.dispose(),yt.dispose(),H.dispose(),Tt.dispose(),ht.dispose(),Wt.dispose(),At.dispose(),nt.dispose(),Zt.dispose(),Zt.removeEventListener("sessionstart",ae),Zt.removeEventListener("sessionend",me),ve.stop()};function ue(A){A.preventDefault(),gc("WebGLRenderer: Context Lost."),N=!0}function Ae(){gc("WebGLRenderer: Context Restored."),N=!1;const A=O.autoReset,X=Ft.enabled,tt=Ft.autoUpdate,et=Ft.needsUpdate,at=Ft.type;se(),O.autoReset=A,Ft.enabled=X,Ft.autoUpdate=tt,Ft.needsUpdate=et,Ft.type=at}function Qe(A){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function rn(A){const X=A.target;X.removeEventListener("dispose",rn),kn(X)}function kn(A){no(A),H.remove(A)}function no(A){const X=H.get(A).programs;X!==void 0&&(X.forEach(function(tt){nt.releaseProgram(tt)}),A.isShaderMaterial&&nt.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,tt,et,at,qt){X===null&&(X=ut);const Qt=at.isMesh&&at.matrixWorld.determinantAffine()<0,Xt=Ci(A,X,tt,et,at);b.setMaterial(et,Qt);let oe=tt.index,le=1;if(et.wireframe===!0){if(oe=ct.getWireframeAttribute(tt),oe===void 0)return;le=2}const xe=tt.drawRange,_e=tt.attributes.position;let ee=xe.start*le,Ce=(xe.start+xe.count)*le;qt!==null&&(ee=Math.max(ee,qt.start*le),Ce=Math.min(Ce,(qt.start+qt.count)*le)),oe!==null?(ee=Math.max(ee,0),Ce=Math.min(Ce,oe.count)):_e!=null&&(ee=Math.max(ee,0),Ce=Math.min(Ce,_e.count));const je=Ce-ee;if(je<0||je===1/0)return;Wt.setup(at,et,Xt,tt,oe);let Ye,Fe=It;if(oe!==null&&(Ye=St.get(oe),Fe=mt,Fe.setIndex(Ye)),at.isMesh)et.wireframe===!0?(b.setLineWidth(et.wireframeLinewidth*$()),Fe.setMode(P.LINES)):Fe.setMode(P.TRIANGLES);else if(at.isLine){let wn=et.linewidth;wn===void 0&&(wn=1),b.setLineWidth(wn*$()),at.isLineSegments?Fe.setMode(P.LINES):at.isLineLoop?Fe.setMode(P.LINE_LOOP):Fe.setMode(P.LINE_STRIP)}else at.isPoints?Fe.setMode(P.POINTS):at.isSprite&&Fe.setMode(P.TRIANGLES);if(at.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))Fe.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{const wn=at._multiDrawStarts,ne=at._multiDrawCounts,mn=at._multiDrawCount,Pe=oe?St.get(oe).bytesPerElement:1,Tn=H.get(et).currentProgram.getUniforms();for(let Yn=0;Yn<mn;Yn++)Tn.setValue(P,"_gl_DrawID",Yn),Fe.render(wn[Yn]/Pe,ne[Yn])}else if(at.isInstancedMesh)Fe.renderInstances(ee,je,at.count);else if(tt.isInstancedBufferGeometry){const wn=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,ne=Math.min(tt.instanceCount,wn);Fe.renderInstances(ee,je,ne)}else Fe.render(ee,je)};function Vn(A,X,tt,et){D!==null&&A.isNodeMaterial&&D.setObject(et,A),rt===!0&&Bt.setState(A,tt,!1),A.transparent===!0&&A.side===yn&&A.forceSinglePass===!1?(A.side=Bn,A.needsUpdate=!0,ii(A,X,et),A.side=po,A.needsUpdate=!0,ii(A,X,et),A.side=yn):ii(A,X,et)}this.compile=function(A,X,tt=null){tt===null&&(tt=A),D!==null&&D.renderStart(A,X,tt),S=yt.get(tt),S.init(X),M.push(S),tt.traverseVisible(function(at){at.isLight&&at.layers.test(X.layers)&&(S.pushLight(at),at.castShadow&&S.pushShadow(at))}),A!==tt&&A.traverseVisible(function(at){at.isLight&&at.layers.test(X.layers)&&(S.pushLight(at),at.castShadow&&S.pushShadow(at))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),gt=this.localClippingEnabled,rt=Bt.init(this.clippingPlanes,gt),rt===!0&&Bt.setGlobalState(this.clippingPlanes,X),D!==null&&Ft.render(S.state.shadowsArray,tt,X);const et=new Set;return A.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;const qt=at.material;if(qt)if(Array.isArray(qt))for(let Qt=0;Qt<qt.length;Qt++){const Xt=qt[Qt];Vn(Xt,tt,X,at),et.add(Xt)}else Vn(qt,tt,X,at),et.add(qt)}),S=M.pop(),D!==null&&D.renderEnd(),et},this.compileAsync=function(A,X,tt=null){const et=this.compile(A,X,tt);return new Promise(at=>{function qt(){if(et.forEach(function(Qt){const oe=H.get(Qt).currentProgram;(oe===void 0||oe.isReady())&&et.delete(Qt)}),et.size===0){at(A);return}setTimeout(qt,10)}Pt.get("KHR_parallel_shader_compile")!==null?qt():setTimeout(qt,10)})};let Ct=null;function Ut(A){Ct&&Ct(A)}function ae(){ve.stop()}function me(){ve.start()}const ve=new vd;ve.setAnimationLoop(Ut),typeof self<"u"&&ve.setContext(self),this.setAnimationLoop=function(A){Ct=A,Zt.setAnimationLoop(A),A===null?ve.stop():ve.start()},Zt.addEventListener("sessionstart",ae),Zt.addEventListener("sessionend",me),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;D!==null&&D.renderStart(A,X);const tt=Zt.enabled===!0&&Zt.isPresenting===!0,et=T!==null&&(Q===null||tt)&&T.begin(C,Q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Zt.enabled===!0&&Zt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Zt.cameraAutoUpdate===!0&&Zt.updateCamera(X),X=Zt.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,X,Q),S=yt.get(A,M.length),S.init(X),S.state.textureUnits=J.getTextureUnits(),M.push(S),vt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),lt.setFromProjectionMatrix(vt,Mi,X.reversedDepth),gt=this.localClippingEnabled,rt=Bt.init(this.clippingPlanes,gt),y=ft.get(A,E.length),y.init(),E.push(y),Zt.enabled===!0&&Zt.isPresenting===!0){const Qt=C.xr.getDepthSensingMesh();Qt!==null&&Mn(Qt,X,-1/0,C.sortObjects)}Mn(A,X,0,C.sortObjects),y.finish(),D!==null&&D.updateLights(S.state.lightsArray),C.sortObjects===!0&&y.sort(_t,Lt),ot=Zt.enabled===!1||Zt.isPresenting===!1||Zt.hasDepthSensing()===!1,ot&&Vt.addToRenderList(y,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),rt===!0&&Bt.beginShadows();const at=S.state.shadowsArray;if(Ft.render(at,A,X),rt===!0&&Bt.endShadows(),(et&&T.hasRenderPass())===!1){const Qt=y.opaque,Xt=y.transmissive;if(S.setupLights(),X.isArrayCamera){const oe=X.cameras;if(Xt.length>0)for(let le=0,xe=oe.length;le<xe;le++){const _e=oe[le];ei(Qt,Xt,A,_e)}ot&&Vt.render(A);for(let le=0,xe=oe.length;le<xe;le++){const _e=oe[le];Wn(y,A,_e,_e.viewport)}}else Xt.length>0&&ei(Qt,Xt,A,X),ot&&Vt.render(A),Wn(y,A,X)}Q!==null&&V===0&&(J.updateMultisampleRenderTarget(Q),J.updateRenderTargetMipmap(Q)),et&&T.end(C),A.isScene===!0&&A.onAfterRender(C,A,X),Wt.resetDefaultState(),G=-1,j=null,M.pop(),M.length>0?(S=M[M.length-1],J.setTextureUnits(S.state.textureUnits),rt===!0&&Bt.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,E.pop(),E.length>0?y=E[E.length-1]:y=null,D!==null&&D.renderEnd()};function Mn(A,X,tt,et){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)tt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLightProbeGrid)S.pushLightProbeGrid(A);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||A.intersectsFrustum(lt)){et&&W.setFromMatrixPosition(A.matrixWorld).applyMatrix4(vt);const Qt=ht.update(A),Xt=A.material;Xt.visible&&y.push(A,Qt,Xt,tt,W.z,null,X)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||A.intersectsFrustum(lt))){const Qt=ht.update(A),Xt=A.material;if(et&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),W.copy(A.boundingSphere.center)):(Qt.boundingSphere===null&&Qt.computeBoundingSphere(),W.copy(Qt.boundingSphere.center)),W.applyMatrix4(A.matrixWorld).applyMatrix4(vt)),Array.isArray(Xt)){const oe=Qt.groups;for(let le=0,xe=oe.length;le<xe;le++){const _e=oe[le],ee=Xt[_e.materialIndex];ee&&ee.visible&&y.push(A,Qt,ee,tt,W.z,_e,X)}}else Xt.visible&&y.push(A,Qt,Xt,tt,W.z,null,X)}}const qt=A.children;for(let Qt=0,Xt=qt.length;Qt<Xt;Qt++)Mn(qt[Qt],X,tt,et)}function Wn(A,X,tt,et){const{opaque:at,transmissive:qt,transparent:Qt}=A;S.setupLightsView(tt),rt===!0&&Bt.setGlobalState(C.clippingPlanes,tt),et&&b.viewport(st.copy(et)),at.length>0&&ni(at,X,tt),qt.length>0&&ni(qt,X,tt),Qt.length>0&&ni(Qt,X,tt),b.buffers.depth.setTest(!0),b.buffers.depth.setMask(!0),b.buffers.color.setMask(!0),b.setPolygonOffset(!1)}function ei(A,X,tt,et){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[et.id]===void 0){const ee=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[et.id]=new In(1,1,{generateMipmaps:!0,type:ee?Fn:Qn,minFilter:co,samples:Math.max(4,L.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ie.workingColorSpace})}const qt=S.state.transmissionRenderTarget[et.id],Qt=et.viewport||st;qt.setSize(Qt.z*C.transmissionResolutionScale,Qt.w*C.transmissionResolutionScale);const Xt=C.getRenderTarget(),oe=C.getActiveCubeFace(),le=C.getActiveMipmapLevel();C.setRenderTarget(qt),C.getClearColor(pt),Mt=C.getClearAlpha(),Mt<1&&C.setClearColor(16777215,.5),C.clear(),ot&&Vt.render(tt);const xe=C.toneMapping;C.toneMapping=Si;const _e=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),S.setupLightsView(et),rt===!0&&Bt.setGlobalState(C.clippingPlanes,et),ni(A,tt,et),J.updateMultisampleRenderTarget(qt),J.updateRenderTargetMipmap(qt),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let Ce=0,je=X.length;Ce<je;Ce++){const Ye=X[Ce],{object:Fe,geometry:wn,material:ne,group:mn}=Ye;if(ne.side===yn&&Fe.layers.test(et.layers)){const Pe=ne.side;ne.side=Bn,ne.needsUpdate=!0,Xn(Fe,tt,et,wn,ne,mn),ne.side=Pe,ne.needsUpdate=!0,ee=!0}}ee===!0&&(J.updateMultisampleRenderTarget(qt),J.updateRenderTargetMipmap(qt))}C.setRenderTarget(Xt,oe,le),C.setClearColor(pt,Mt),_e!==void 0&&(et.viewport=_e),C.toneMapping=xe}function ni(A,X,tt){const et=X.isScene===!0?X.overrideMaterial:null;for(let at=0,qt=A.length;at<qt;at++){const Qt=A[at],{object:Xt,geometry:oe,group:le}=Qt;let xe=Qt.material;xe.allowOverride===!0&&et!==null&&(xe=et),Xt.layers.test(tt.layers)&&Xn(Xt,X,tt,oe,xe,le)}}function Xn(A,X,tt,et,at,qt){D!==null&&at.isNodeMaterial&&D.setObject(A,at),A.onBeforeRender(C,X,tt,et,at,qt),A.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),at.onBeforeRender(C,X,tt,et,A,qt),at.transparent===!0&&at.side===yn&&at.forceSinglePass===!1?(at.side=Bn,at.needsUpdate=!0,C.renderBufferDirect(tt,X,et,at,A,qt),at.side=po,at.needsUpdate=!0,C.renderBufferDirect(tt,X,et,at,A,qt),at.side=yn):C.renderBufferDirect(tt,X,et,at,A,qt),A.onAfterRender(C,X,tt,et,at,qt)}function ii(A,X,tt){X.isScene!==!0&&(X=ut);const et=H.get(A),at=S.state.lights,qt=S.state.shadowsArray,Qt=at.state.version,Xt=nt.getParameters(A,at.state,qt,X,tt,S.state.lightProbeGridArray),oe=nt.getProgramCacheKey(Xt);let le=et.programs;et.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?X.environment:null,et.fog=X.fog;const xe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;et.envMap=Tt.get(A.envMap||et.environment,xe),et.envMapRotation=et.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,le===void 0&&(A.addEventListener("dispose",rn),le=new Map,et.programs=le);let _e=le.get(oe);if(_e!==void 0){if(et.currentProgram===_e&&et.lightsStateVersion===Qt)return oi(A,Xt),_e}else Xt.uniforms=nt.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,tt,Xt),A.onBeforeCompile(Xt,C),_e=nt.acquireProgram(Xt,oe),le.set(oe,_e),et.uniforms=Xt.uniforms;const ee=et.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ee.clippingPlanes=Bt.uniform),oi(A,Xt),et.needsLights=kt(A),et.lightsStateVersion=Qt,et.needsLights&&(ee.ambientLightColor.value=at.state.ambient,ee.lightProbe.value=at.state.probe,ee.sunLights.value=at.state.sun,ee.sunLightShadows.value=at.state.sunShadow,ee.directionalLights.value=at.state.directional,ee.directionalLightShadows.value=at.state.directionalShadow,ee.spotLights.value=at.state.spot,ee.spotLightShadows.value=at.state.spotShadow,ee.rectAreaLights.value=at.state.rectArea,ee.ltc_1.value=at.state.rectAreaLTC1,ee.ltc_2.value=at.state.rectAreaLTC2,ee.pointLights.value=at.state.point,ee.pointLightShadows.value=at.state.pointShadow,ee.hemisphereLights.value=at.state.hemi,ee.sunShadowMatrix.value=at.state.sunShadowMatrix,ee.sunShadowCascade.value=at.state.sunShadowCascade,ee.directionalShadowMatrix.value=at.state.directionalShadowMatrix,ee.spotLightMatrix.value=at.state.spotLightMatrix,ee.spotLightMap.value=at.state.spotLightMap,ee.pointShadowMatrix.value=at.state.pointShadowMatrix),et.lightProbeGrid=S.state.lightProbeGridArray.length>0,et.currentProgram=_e,et.uniformsList=null,_e}function ai(A){if(A.uniformsList===null){const X=A.currentProgram.getUniforms();A.uniformsList=Ba.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function oi(A,X){const tt=H.get(A);tt.outputColorSpace=X.outputColorSpace,tt.batching=X.batching,tt.batchingColor=X.batchingColor,tt.instancing=X.instancing,tt.instancingColor=X.instancingColor,tt.instancingMorph=X.instancingMorph,tt.skinning=X.skinning,tt.morphTargets=X.morphTargets,tt.morphNormals=X.morphNormals,tt.morphColors=X.morphColors,tt.morphTargetsCount=X.morphTargetsCount,tt.numClippingPlanes=X.numClippingPlanes,tt.numIntersection=X.numClipIntersection,tt.vertexAlphas=X.vertexAlphas,tt.vertexTangents=X.vertexTangents,tt.toneMapping=X.toneMapping}function ri(A,X){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;_.setFromMatrixPosition(X.matrixWorld);for(let tt=0,et=A.length;tt<et;tt++){const at=A[tt];if(at.texture!==null&&at.boundingBox.containsPoint(_))return at}return null}function Ci(A,X,tt,et,at){X.isScene!==!0&&(X=ut),J.resetTextureUnits();const qt=X.fog,Qt=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?X.environment:null,Xt=Q===null?C.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ie.workingColorSpace,oe=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,le=Tt.get(et.envMap||Qt,oe),xe=et.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,_e=!!tt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),ee=!!tt.morphAttributes.position,Ce=!!tt.morphAttributes.normal,je=!!tt.morphAttributes.color;let Ye=Si;et.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ye=C.toneMapping);const Fe=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,wn=Fe!==void 0?Fe.length:0,ne=H.get(et),mn=S.state.lights;if(rt===!0&&(gt===!0||A!==j)){const $e=A===j&&et.id===G;Bt.setState(et,A,$e)}let Pe=!1;et.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==mn.state.version||ne.outputColorSpace!==Xt||at.isBatchedMesh&&ne.batching===!1||!at.isBatchedMesh&&ne.batching===!0||at.isBatchedMesh&&ne.batchingColor===!0&&at._colorsTexture===null||at.isBatchedMesh&&ne.batchingColor===!1&&at._colorsTexture!==null||at.isInstancedMesh&&ne.instancing===!1||!at.isInstancedMesh&&ne.instancing===!0||at.isSkinnedMesh&&ne.skinning===!1||!at.isSkinnedMesh&&ne.skinning===!0||at.isInstancedMesh&&ne.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&ne.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&ne.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&ne.instancingMorph===!1&&at.morphTexture!==null||ne.envMap!==le||et.fog===!0&&ne.fog!==qt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==Bt.numPlanes||ne.numIntersection!==Bt.numIntersection)||ne.vertexAlphas!==xe||ne.vertexTangents!==_e||ne.morphTargets!==ee||ne.morphNormals!==Ce||ne.morphColors!==je||ne.toneMapping!==Ye||ne.morphTargetsCount!==wn||!!ne.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(Pe=!0):(Pe=!0,ne.__version=et.version);let Tn=ne.currentProgram;Pe===!0&&(Tn=ii(et,X,at),D&&et.isNodeMaterial&&D.onUpdateProgram(et,Tn,ne));let Yn=!1,zt=!1,re=!1;const fe=Tn.getUniforms(),Le=ne.uniforms;if(b.useProgram(Tn.program)&&(Yn=!0,zt=!0,re=!0),et.id!==G&&(G=et.id,zt=!0),ne.needsLights){const $e=ri(S.state.lightProbeGridArray,at);ne.lightProbeGrid!==$e&&(ne.lightProbeGrid=$e,zt=!0)}if(Yn||j!==A){b.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),fe.setValue(P,"projectionMatrix",A.projectionMatrix),fe.setValue(P,"viewMatrix",A.matrixWorldInverse);const Hi=fe.map.cameraPosition;Hi!==void 0&&Hi.setValue(P,q.setFromMatrixPosition(A.matrixWorld)),L.logarithmicDepthBuffer&&fe.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&fe.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),j!==A&&(j=A,zt=!0,re=!0)}if(ne.needsLights&&(mn.state.sunShadowMap.length>0&&fe.setValue(P,"sunShadowMap",mn.state.sunShadowMap,J),mn.state.directionalShadowMap.length>0&&fe.setValue(P,"directionalShadowMap",mn.state.directionalShadowMap,J),mn.state.spotShadowMap.length>0&&fe.setValue(P,"spotShadowMap",mn.state.spotShadowMap,J),mn.state.pointShadowMap.length>0&&fe.setValue(P,"pointShadowMap",mn.state.pointShadowMap,J)),at.isSkinnedMesh){fe.setOptional(P,at,"bindMatrix"),fe.setOptional(P,at,"bindMatrixInverse");const $e=at.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),fe.setValue(P,"boneTexture",$e.boneTexture,J))}at.isBatchedMesh&&(fe.setOptional(P,at,"batchingTexture"),fe.setValue(P,"batchingTexture",at._matricesTexture,J),fe.setOptional(P,at,"batchingIdTexture"),fe.setValue(P,"batchingIdTexture",at._indirectTexture,J),fe.setOptional(P,at,"batchingColorTexture"),at._colorsTexture!==null&&fe.setValue(P,"batchingColorTexture",at._colorsTexture,J));const Gi=tt.morphAttributes;if((Gi.position!==void 0||Gi.normal!==void 0||Gi.color!==void 0)&&Z.update(at,tt,Tn),(zt||ne.receiveShadow!==at.receiveShadow)&&(ne.receiveShadow=at.receiveShadow,fe.setValue(P,"receiveShadow",at.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&X.environment!==null&&(Le.envMapIntensity.value=X.environmentIntensity),Le.dfgLUT!==void 0&&(Le.dfgLUT.value=Vx()),zt){if(fe.setValue(P,"toneMappingExposure",C.toneMappingExposure),ne.needsLights&&Et(Le,re),qt&&et.fog===!0&&xt.refreshFogUniforms(Le,qt),xt.refreshMaterialUniforms(Le,et,it,K,S.state.transmissionRenderTarget[A.id]),ne.needsLights&&ne.lightProbeGrid){const $e=ne.lightProbeGrid;Le.probesSH.value=$e.texture,Le.probesMin.value.copy($e.boundingBox.min),Le.probesMax.value.copy($e.boundingBox.max),Le.probesResolution.value.copy($e.resolution)}Ba.upload(P,ai(ne),Le,J)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Ba.upload(P,ai(ne),Le,J),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&fe.setValue(P,"center",at.center),fe.setValue(P,"modelViewMatrix",at.modelViewMatrix),fe.setValue(P,"normalMatrix",at.normalMatrix),fe.setValue(P,"modelMatrix",at.matrixWorld),et.uniformsGroups!==void 0){const $e=et.uniformsGroups;for(let Hi=0,yo=$e.length;Hi<yo;Hi++){const hc=$e[Hi];At.update(hc,Tn),At.bind(hc,Tn)}}return Tn}function Et(A,X){A.ambientLightColor.needsUpdate=X,A.lightProbe.needsUpdate=X,A.sunLights.needsUpdate=X,A.sunLightShadows.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function kt(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(A,X,tt){const et=H.get(A);et.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),H.get(A.texture).__webglTexture=X,H.get(A.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:tt,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,X){const tt=H.get(A);tt.__webglFramebuffer=X,tt.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(A,X=0,tt=0){Q=A,Y=X,V=tt;let et=null,at=!1,qt=!1;if(A){const Xt=H.get(A);if(Xt.__useDefaultFramebuffer!==void 0){b.bindFramebuffer(P.FRAMEBUFFER,Xt.__webglFramebuffer),st.copy(A.viewport),Rt.copy(A.scissor),dt=A.scissorTest,b.viewport(st),b.scissor(Rt),b.setScissorTest(dt),G=-1;return}else if(Xt.__webglFramebuffer===void 0)J.setupRenderTarget(A);else if(Xt.__hasExternalTextures)J.rebindTextures(A,H.get(A.texture).__webglTexture,H.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const xe=A.depthTexture;if(Xt.__boundDepthTexture!==xe){if(xe!==null&&H.has(xe)&&(A.width!==xe.image.width||A.height!==xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(A)}}const oe=A.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(qt=!0);const le=H.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(le[X])?et=le[X][tt]:et=le[X],at=!0):A.samples>0&&J.useMultisampledRTT(A)===!1?et=H.get(A).__webglMultisampledFramebuffer:Array.isArray(le)?et=le[tt]:et=le,st.copy(A.viewport),Rt.copy(A.scissor),dt=A.scissorTest}else st.copy(wt).multiplyScalar(it).floor(),Rt.copy(Dt).multiplyScalar(it).floor(),dt=Yt;if(tt!==0&&(et=U),b.bindFramebuffer(P.FRAMEBUFFER,et)&&b.drawBuffers(A,et),b.viewport(st),b.scissor(Rt),b.setScissorTest(dt),at){const Xt=H.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+X,Xt.__webglTexture,tt)}else if(qt){const Xt=X;for(let oe=0;oe<A.textures.length;oe++){const le=H.get(A.textures[oe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+oe,le.__webglTexture,tt,Xt)}}else if(A!==null&&tt!==0){const Xt=H.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Xt.__webglTexture,tt)}G=-1};function te(A){const X=H.get(A);return(X.__readFormat!==A.format||X.__readType!==A.type)&&(X.__readFormat=A.format,X.__readType=A.type,X.__formatReadable=L.textureFormatReadable(A.format),X.__typeReadable=L.textureTypeReadable(A.type)),X}this.readRenderTargetPixels=function(A,X,tt,et,at,qt,Qt,Xt=0){if(!(A&&A.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let oe=H.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Qt!==void 0&&(oe=oe[Qt]),oe){b.bindFramebuffer(P.FRAMEBUFFER,oe);try{const le=A.textures[Xt],xe=le.format,_e=le.type;A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Xt);const ee=te(le);if(ee.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ee.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-et&&tt>=0&&tt<=A.height-at&&P.readPixels(X,tt,et,at,Ot.convert(xe),Ot.convert(_e),qt)}finally{const le=Q!==null?H.get(Q).__webglFramebuffer:null;b.bindFramebuffer(P.FRAMEBUFFER,le)}}},this.readRenderTargetPixelsAsync=async function(A,X,tt,et,at,qt,Qt,Xt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let oe=H.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Qt!==void 0&&(oe=oe[Qt]),oe)if(X>=0&&X<=A.width-et&&tt>=0&&tt<=A.height-at){b.bindFramebuffer(P.FRAMEBUFFER,oe);const le=A.textures[Xt],xe=le.format,_e=le.type;A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Xt);const ee=te(le);if(ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ce=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ce),P.bufferData(P.PIXEL_PACK_BUFFER,qt.byteLength,P.STREAM_READ),P.readPixels(X,tt,et,at,Ot.convert(xe),Ot.convert(_e),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);const je=Q!==null?H.get(Q).__webglFramebuffer:null;b.bindFramebuffer(P.FRAMEBUFFER,je);const Ye=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await fu(P,Ye,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ce),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,qt),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Ce),P.deleteSync(Ye),qt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,X=null,tt=0){const et=Math.pow(2,-tt),at=Math.floor(A.image.width*et),qt=Math.floor(A.image.height*et),Qt=X!==null?X.x:0,Xt=X!==null?X.y:0;J.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,tt,0,0,Qt,Xt,at,qt),b.unbindTexture()},this.copyTextureToTexture=function(A,X,tt=null,et=null,at=0,qt=0){let Qt,Xt,oe,le,xe,_e,ee,Ce,je;const Ye=A.isCompressedTexture?A.mipmaps[qt]:A.image;if(tt!==null)Qt=tt.max.x-tt.min.x,Xt=tt.max.y-tt.min.y,oe=tt.isBox3?tt.max.z-tt.min.z:1,le=tt.min.x,xe=tt.min.y,_e=tt.isBox3?tt.min.z:0;else{const Le=Math.pow(2,-at);Qt=Math.floor(Ye.width*Le),Xt=Math.floor(Ye.height*Le),A.isDataArrayTexture?oe=Ye.depth:A.isData3DTexture?oe=Math.floor(Ye.depth*Le):oe=1,le=0,xe=0,_e=0}et!==null?(ee=et.x,Ce=et.y,je=et.z):(ee=0,Ce=0,je=0);const Fe=Ot.convert(X.format),wn=Ot.convert(X.type);let ne;X.isData3DTexture?(J.setTexture3D(X,0),ne=P.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(J.setTexture2DArray(X,0),ne=P.TEXTURE_2D_ARRAY):(J.setTexture2D(X,0),ne=P.TEXTURE_2D),b.activeTexture(P.TEXTURE0),b.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,X.flipY),b.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),b.pixelStorei(P.UNPACK_ALIGNMENT,X.unpackAlignment);const mn=b.getParameter(P.UNPACK_ROW_LENGTH),Pe=b.getParameter(P.UNPACK_IMAGE_HEIGHT),Tn=b.getParameter(P.UNPACK_SKIP_PIXELS),Yn=b.getParameter(P.UNPACK_SKIP_ROWS),zt=b.getParameter(P.UNPACK_SKIP_IMAGES);b.pixelStorei(P.UNPACK_ROW_LENGTH,Ye.width),b.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ye.height),b.pixelStorei(P.UNPACK_SKIP_PIXELS,le),b.pixelStorei(P.UNPACK_SKIP_ROWS,xe),b.pixelStorei(P.UNPACK_SKIP_IMAGES,_e);const re=A.isDataArrayTexture||A.isData3DTexture,fe=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){const Le=H.get(A),Gi=H.get(X),$e=H.get(Le.__renderTarget),Hi=H.get(Gi.__renderTarget);b.bindFramebuffer(P.READ_FRAMEBUFFER,$e.__webglFramebuffer),b.bindFramebuffer(P.DRAW_FRAMEBUFFER,Hi.__webglFramebuffer);for(let yo=0;yo<oe;yo++)re&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,H.get(A).__webglTexture,at,_e+yo),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,H.get(X).__webglTexture,qt,je+yo)),P.blitFramebuffer(le,xe,Qt,Xt,ee,Ce,Qt,Xt,P.DEPTH_BUFFER_BIT,P.NEAREST);b.bindFramebuffer(P.READ_FRAMEBUFFER,null),b.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(at!==0||A.isRenderTargetTexture||H.has(A)){const Le=H.get(A),Gi=H.get(X);b.bindFramebuffer(P.READ_FRAMEBUFFER,I),b.bindFramebuffer(P.DRAW_FRAMEBUFFER,B);for(let $e=0;$e<oe;$e++)re?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Le.__webglTexture,at,_e+$e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Le.__webglTexture,at),fe?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Gi.__webglTexture,qt,je+$e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Gi.__webglTexture,qt),at!==0?P.blitFramebuffer(le,xe,Qt,Xt,ee,Ce,Qt,Xt,P.COLOR_BUFFER_BIT,P.NEAREST):fe?P.copyTexSubImage3D(ne,qt,ee,Ce,je+$e,le,xe,Qt,Xt):P.copyTexSubImage2D(ne,qt,ee,Ce,le,xe,Qt,Xt);b.bindFramebuffer(P.READ_FRAMEBUFFER,null),b.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else fe?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(ne,qt,ee,Ce,je,Qt,Xt,oe,Fe,wn,Ye.data):X.isCompressedArrayTexture?P.compressedTexSubImage3D(ne,qt,ee,Ce,je,Qt,Xt,oe,Fe,Ye.data):P.texSubImage3D(ne,qt,ee,Ce,je,Qt,Xt,oe,Fe,wn,Ye):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,qt,ee,Ce,Qt,Xt,Fe,wn,Ye.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,qt,ee,Ce,Ye.width,Ye.height,Fe,Ye.data):P.texSubImage2D(P.TEXTURE_2D,qt,ee,Ce,Qt,Xt,Fe,wn,Ye);b.pixelStorei(P.UNPACK_ROW_LENGTH,mn),b.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Pe),b.pixelStorei(P.UNPACK_SKIP_PIXELS,Tn),b.pixelStorei(P.UNPACK_SKIP_ROWS,Yn),b.pixelStorei(P.UNPACK_SKIP_IMAGES,zt),qt===0&&X.generateMipmaps&&P.generateMipmap(ne),b.unbindTexture()},this.initRenderTarget=function(A){H.get(A).__webglFramebuffer===void 0&&J.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?J.setTextureCube(A,0):A.isData3DTexture?J.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?J.setTexture2DArray(A,0):J.setTexture2D(A,0),b.unbindTexture()},this.resetState=function(){Y=0,V=0,Q=null,b.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}}const Fa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class ls{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Xx=new Ka(-1,1,1,-1,0,1);class Yx extends Ke{constructor(){super(),this.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ee([0,2,0,0,2,0],2))}}const Zx=new Yx;class rc{constructor(t){this._mesh=new R(Zx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Xx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class qx extends ls{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Je?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=is.clone(t.uniforms),this.material=new Je({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new rc(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class vh extends ls{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const o=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,r;this.inverse?(a=0,r=1):(a=1,r=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),s.buffers.stencil.setFunc(o.ALWAYS,a,4294967295),s.buffers.stencil.setClear(r),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(o.EQUAL,1,4294967295),s.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),s.buffers.stencil.setLocked(!0)}}class Kx extends ls{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class $x{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new k);this._width=n.width,this._height=n.height,e=new In(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qx(Fa),this.copyPass.material.blending=wi,this.timer=new ac}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let o=0,s=this.passes.length;o<s;o++){const a=this.passes[o];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}vh!==void 0&&(a instanceof vh?n=!0:a instanceof Kx&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new k);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(n,o),this.renderTarget2.setSize(n,o);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,o)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Jx extends ls{constructor(t,e,n=null,o=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=o,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new $t}render(t,e,n){const o=t.autoClear;t.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=o}}const Qx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new $t(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class os extends ls{constructor(t,e=1,n,o){super(),this.strength=e,this.radius=n,this.threshold=o,this.resolution=t!==void 0?new k(t.x,t.y):new k(256,256),this.clearColor=new $t(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new In(s,a,{type:Fn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const h=new In(s,a,{type:Fn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+d,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const u=new In(s,a,{type:Fn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+d,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),s=Math.round(s/2),a=Math.round(a/2)}const r=Qx;this.highPassUniforms=is.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Je({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new k(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=is.clone(Fa.uniforms),this.blendMaterial=new Je({uniforms:this.copyUniforms,vertexShader:Fa.vertexShader,fragmentShader:Fa.fragmentShader,premultipliedAlpha:!0,blending:mo,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new $t,this._oldClearAlpha=1,this._basic=new vo,this._fsQuad=new rc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),o=Math.round(e/2);this.renderTargetBright.setSize(n,o);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,o),this.renderTargetsVertical[s].setSize(n,o),this.separableBlurMaterials[s].uniforms.invSize.value=new k(1/n,1/o),n=Math.round(n/2),o=Math.round(o/2)}render(t,e,n,o,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=os.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=os.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),r=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){const e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);const o=[],s=[];for(let a=1;a<t;a+=2){const r=e[a],l=a+1<t?e[a+1]:0,c=r+l;o.push((a*r+(a+1)*l)/c),s.push(c)}return new Je({defines:{KERNEL_PAIRS:o.length},uniforms:{colorTexture:{value:null},invSize:{value:new k(.5,.5)},direction:{value:new k(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:o},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Je({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}os.BlurDirectionX=new k(1,0);os.BlurDirectionY=new k(0,1);const pa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class jx extends ls{constructor(){super(),this.isOutputPass=!0,this.uniforms=is.clone(pa.uniforms),this.material=new fd({name:pa.name,uniforms:this.uniforms,vertexShader:pa.vertexShader,fragmentShader:pa.fragmentShader}),this._fsQuad=new rc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ie.getTransfer(this._outputColorSpace)===Oe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Nl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Bl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Fl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ya?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ol?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===zl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===kl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function t1(){const i={collidersBox:[],collidersCyl:[],walkableSurfaces:[],updatables:[],torches:[],waterMaterials:[],flameMaterials:[],landmarkPins:{},toggles:{},addBoxCollider(t,e,n,o,s,a){i.collidersBox.push({minX:t,maxX:e,minY:n,maxY:o,minZ:s,maxZ:a})},addCenteredBoxCollider(t,e,n,o,s,a){i.collidersBox.push({minX:t-o*.5,maxX:t+o*.5,minY:e-s*.5,maxY:e+s*.5,minZ:n-a*.5,maxZ:n+a*.5})},addCylCollider(t,e,n,o,s){i.collidersCyl.push({x:t,z:e,radius:n,minY:o,maxY:s})},addWalkable(t){i.walkableSurfaces.push(t)},addFlatWalkable(t,e,n,o,s,a=1){i.walkableSurfaces.push({minX:t,maxX:e,minZ:n,maxZ:o,priority:a,getHeight:()=>s})},addUpdatable(t){i.updatables.push(t)},addTorch(t){i.torches.push(t)}};return i}let Td=8;function e1(i){Td=Math.max(1,Math.min(16,i))}function fn(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d");if(!n)throw new Error("2D canvas context unavailable");return[e,n]}function pn(i,t,e=1,n=1){const o=new ed(i);return o.colorSpace=t?Gn:Bi,o.wrapS=Ps,o.wrapT=Ps,o.repeat.set(e,n),o.anisotropy=Td,o.needsUpdate=!0,o}function eo(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}let ma=null;function Ad(){if(ma)return ma;const i=512,[t,e]=fn(i,i),[n,o]=fn(i,i),s=eo(101);e.fillStyle="#9b8b69",e.fillRect(0,0,i,i),o.fillStyle="#808080",o.fillRect(0,0,i,i);for(let a=0;a<4200;a++){const r=s()*i,l=s()*i,c=1.5+s()*5.5,d=s();d<.45?e.fillStyle=`rgba(122, 118, 72, ${.15+s()*.25})`:d<.8?e.fillStyle=`rgba(182, 166, 134, ${.15+s()*.25})`:e.fillStyle=`rgba(110, 92, 68, ${.14+s()*.2})`,e.beginPath(),e.arc(r,l,c,0,Math.PI*2),e.fill();const h=Math.floor(95+s()*75);o.fillStyle=`rgba(${h},${h},${h},0.35)`,o.beginPath(),o.arc(r,l,c*.8,0,Math.PI*2),o.fill()}for(let a=0;a<240;a++){const r=s()*i,l=s()*i,c=2+s()*4,d=1.5+s()*3;e.fillStyle="rgba(210, 198, 178, 0.48)",e.beginPath(),e.ellipse(r,l,c,d,s()*Math.PI,0,Math.PI*2),e.fill(),o.fillStyle="rgba(215, 215, 215, 0.55)",o.beginPath(),o.ellipse(r,l,c,d,0,0,Math.PI*2),o.fill()}return ma={albedo:pn(t,!0,36,36),bump:pn(n,!1,36,36)},ma}let Dr=null;function n1(i=2,t=2){if(!Dr){const[n,o]=fn(512,512),[s,a]=fn(512,512),[r,l]=fn(512,512),c=eo(202);o.fillStyle="#c8b698",o.fillRect(0,0,512,512),a.fillStyle="#525252",a.fillRect(0,0,512,512),l.fillStyle="#d4d4d4",l.fillRect(0,0,512,512);const d=8,h=512/d;for(let u=0;u<d;u++){const f=u%2===0?4:5,g=u%2===0?0:512/f*.5,x=512/f;for(let p=-1;p<=f;p++){const m=p*x+g,v=u*h,w=188+Math.floor((c()-.5)*28),_=Math.min(255,w+24),y=Math.min(255,w+10),S=Math.max(0,w-18);o.fillStyle=`rgb(${_},${y},${S})`,o.fillRect(m+2,v+2,x-4,h-4);const E=175+Math.floor((c()-.5)*35);a.fillStyle=`rgb(${E},${E},${E})`,a.fillRect(m+2,v+2,x-4,h-4);const M=185+Math.floor((c()-.5)*30);l.fillStyle=`rgb(${M},${M},${M})`,l.fillRect(m+2,v+2,x-4,h-4)}}for(let u=0;u<3600;u++){const f=c()*512,g=c()*512,x=1+c()*3.5;o.fillStyle=c()>.5?`rgba(115, 95, 70, ${.05+c()*.08})`:`rgba(245, 236, 218, ${.05+c()*.08})`,o.fillRect(f,g,x,x);const p=Math.floor(110+c()*90);a.fillStyle=`rgba(${p},${p},${p},0.16)`,a.fillRect(f,g,x,x)}Dr={albedo:pn(n,!0,i,t),bump:pn(s,!1,i,t),roughness:pn(r,!1,i,t)}}return Dr}let ga=null;function i1(){if(ga)return ga;const i=512,[t,e]=fn(i,i),[n,o]=fn(i,i),s=eo(303);e.fillStyle="#efe8dc",e.fillRect(0,0,i,i),o.fillStyle="#c8c8c8",o.fillRect(0,0,i,i);for(let a=0;a<90;a++){const r=s()*i,l=s()*i,c=30+s()*70,d=e.createRadialGradient(r,l,2,r,l,c);d.addColorStop(0,"rgba(220, 210, 195, 0.18)"),d.addColorStop(1,"rgba(220, 210, 195, 0)"),e.fillStyle=d,e.fillRect(r-c,l-c,c*2,c*2)}for(let a=0;a<18;a++){e.beginPath(),o.beginPath();let r=s()*i,l=s()*i;e.moveTo(r,l),o.moveTo(r,l);const c=16;for(let d=0;d<c;d++)r+=(s()-.35)*34,l+=(s()-.35)*34,e.lineTo(r,l),o.lineTo(r,l);e.strokeStyle=a%3===0?"rgba(182, 152, 108, 0.25)":"rgba(150, 146, 140, 0.22)",e.lineWidth=.8+s()*1.8,e.stroke(),o.strokeStyle="rgba(110, 110, 110, 0.18)",o.lineWidth=1.2,o.stroke()}return ga={albedo:pn(t,!0,1,1),bump:pn(n,!1,1,1)},ga}let xa=null;function o1(){if(xa)return xa;const i=512,[t,e]=fn(i,i),[n,o]=fn(i,i),s=eo(404);e.fillStyle="#736552",e.fillRect(0,0,i,i),o.fillStyle="#383838",o.fillRect(0,0,i,i);const a=6,r=i/a;for(let l=0;l<a;l++){let c=0;for(;c<i;){const d=52+s()*58,h=Math.min(d,i-c),u=175+Math.floor((s()-.5)*38);e.fillStyle=`rgb(${u+15}, ${u+5}, ${u-14})`,e.fillRect(c+3,l*r+3,Math.max(4,h-6),r-6);const f=190+Math.floor((s()-.5)*40);o.fillStyle=`rgb(${f},${f},${f})`,o.fillRect(c+3,l*r+3,Math.max(4,h-6),r-6),e.fillStyle="rgba(105, 92, 74, 0.14)",e.fillRect(c+6,l*r+10,Math.max(2,h-12),r*.35),c+=d}}return xa={albedo:pn(t,!0,4,4),bump:pn(n,!1,4,4)},xa}let va=null;function s1(){if(va)return va;const i=512,[t,e]=fn(i,i),[n,o]=fn(i,i),s=eo(505);e.fillStyle="#a34f35",e.fillRect(0,0,i,i),o.fillStyle="#606060",o.fillRect(0,0,i,i);const a=12,r=10,l=i/a,c=i/r;for(let d=0;d<r;d++)for(let h=0;h<a;h++){const u=h*l,f=d*c,g=s()*28-14,x=Math.min(255,Math.max(0,172+g)),p=Math.min(255,Math.max(0,84+g*.6)),m=Math.min(255,Math.max(0,56+g*.4));e.fillStyle=`rgb(${x|0},${p|0},${m|0})`,e.fillRect(u+2,f+2,l-4,c-3);const v=e.createLinearGradient(u,f,u+l,f);v.addColorStop(0,"rgba(60, 20, 10, 0.35)"),v.addColorStop(.5,"rgba(240, 175, 130, 0.24)"),v.addColorStop(1,"rgba(50, 15, 8, 0.38)"),e.fillStyle=v,e.fillRect(u,f,l,c);const w=o.createLinearGradient(u,f,u+l,f);w.addColorStop(0,"#3a3a3a"),w.addColorStop(.5,"#eaeaea"),w.addColorStop(1,"#3a3a3a"),o.fillStyle=w,o.fillRect(u,f+1,l,c-2)}return va={albedo:pn(t,!0,3,3),bump:pn(n,!1,3,3)},va}let _a=null;function a1(){if(_a)return _a;const i=512,[t,e]=fn(i,i),[n,o]=fn(i,i),s=eo(606);e.fillStyle="#c5b49b",e.fillRect(0,0,i,i),o.fillStyle="#484848",o.fillRect(0,0,i,i);const a=18,r=i/a;for(let l=0;l<a;l++){const d=i/6,h=l%2*(d*.5);for(let u=-1;u<=6;u++){const f=u*d+h,g=l*r,x=(s()-.5)*32;e.fillStyle=`rgb(${158+x|0}, ${78+x*.5|0}, ${58+x*.4|0})`,e.fillRect(f+2,g+3,d-4,r-6),o.fillStyle="#d2d2d2",o.fillRect(f+2,g+3,d-4,r-6)}}return _a={albedo:pn(t,!0,2,2),bump:pn(n,!1,2,2)},_a}let Ma=null;function r1(){if(Ma)return Ma;const i=512,[t,e]=fn(i,i),[n,o]=fn(i,i),s=eo(707);e.fillStyle="#cdb082",e.fillRect(0,0,i,i),o.fillStyle="#808080",o.fillRect(0,0,i,i);for(let a=0;a<6e3;a++){const r=s()*i,l=s()*i,c=1+s()*2.5;e.fillStyle=s()>.5?"rgba(180, 145, 96, 0.24)":"rgba(232, 208, 165, 0.24)",e.fillRect(r,l,c,c);const d=105+s()*55|0;o.fillStyle=`rgb(${d},${d},${d})`,o.fillRect(r,l,c,c)}return Ma={albedo:pn(t,!0,8,18),bump:pn(n,!1,8,18)},Ma}let wa=null;function l1(){if(wa)return wa;const i=2048,t=i/2,e=i/2,[n,o]=fn(i,i),[s,a]=fn(i,i),[r,l]=fn(i,i),c=eo(888);o.fillStyle="#dfd4c1",o.fillRect(0,0,i,i),a.fillStyle="#c8c8c8",a.fillRect(0,0,i,i),l.fillStyle="#404040",l.fillRect(0,0,i,i);const d=(v,w,_,y="#383838")=>{o.save(),v(o),o.fillStyle=w,o.fill(),o.strokeStyle="rgba(42, 34, 26, 0.85)",o.lineWidth=3.2,o.stroke(),o.clip();for(let S=0;S<3;S++){o.beginPath();const E=c()*i,M=c()*i;o.moveTo(E,M),o.quadraticCurveTo(t+(c()-.5)*400,e+(c()-.5)*400,c()*i,c()*i),o.strokeStyle=_,o.lineWidth=1.6,o.stroke()}o.restore(),a.save(),v(a),a.fillStyle="#dedede",a.fill(),a.strokeStyle="#303030",a.lineWidth=3.6,a.stroke(),a.restore(),l.save(),v(l),l.fillStyle=y,l.fill(),l.restore()},h=["#7c2422","#e8dfcf","#274436","#c69a4b","#4f5a65","#9a5837"],u=72;for(let v=0;v<u;v++){const w=v/u*Math.PI*2,_=(v+1)/u*Math.PI*2,y=(w+_)*.5;d(S=>{S.beginPath(),S.moveTo(t+Math.cos(w)*915,e+Math.sin(w)*915),S.lineTo(t+Math.cos(_)*915,e+Math.sin(_)*915),S.lineTo(t+Math.cos(y)*1004,e+Math.sin(y)*1004),S.closePath()},v%2===0?"#7c2422":"#274436","rgba(255,255,255,0.12)"),d(S=>{S.beginPath(),S.moveTo(t+Math.cos(_)*915,e+Math.sin(_)*915),S.lineTo(t+Math.cos(y)*1004,e+Math.sin(y)*1004),S.lineTo(t+Math.cos((v+1.5)/u*Math.PI*2)*1004,e+Math.sin((v+1.5)/u*Math.PI*2)*1004),S.closePath()},"#e8dfcf","rgba(120,110,95,0.15)")}[{r0:760,r1:910,count:48,colors:["#e8dfcf","#4f5a65","#c69a4b","#7c2422"]},{r0:615,r1:760,count:40,colors:["#274436","#e8dfcf","#7c2422","#c69a4b"]},{r0:480,r1:615,count:32,colors:["#7c2422","#c69a4b","#e8dfcf","#4f5a65"]},{r0:360,r1:480,count:28,colors:["#4f5a65","#e8dfcf","#274436","#9a5837"]},{r0:255,r1:360,count:24,colors:["#c69a4b","#7c2422","#e8dfcf","#274436"]}].forEach((v,w)=>{const _=w%2*(Math.PI/v.count);for(let y=0;y<v.count;y++){const S=y/v.count*Math.PI*2+_,E=(y+1)/v.count*Math.PI*2+_,M=(S+E)*.5,T=v.colors[y%v.colors.length];d(C=>{C.beginPath(),C.moveTo(t+Math.cos(S)*v.r0,e+Math.sin(S)*v.r0),C.quadraticCurveTo(t+Math.cos(S)*((v.r0+v.r1)*.52),e+Math.sin(S)*((v.r0+v.r1)*.52),t+Math.cos(M)*v.r1,e+Math.sin(M)*v.r1),C.quadraticCurveTo(t+Math.cos(E)*((v.r0+v.r1)*.52),e+Math.sin(E)*((v.r0+v.r1)*.52),t+Math.cos(E)*v.r0,e+Math.sin(E)*v.r0),C.closePath()},T,"rgba(255,248,235,0.14)"),d(C=>{const N=(y+1.5)/v.count*Math.PI*2+_;C.beginPath(),C.moveTo(t+Math.cos(M)*v.r1,e+Math.sin(M)*v.r1),C.lineTo(t+Math.cos(E)*v.r0,e+Math.sin(E)*v.r0),C.lineTo(t+Math.cos(N)*v.r1,e+Math.sin(N)*v.r1),C.closePath()},h[(y+w+2)%h.length],"rgba(255,255,255,0.1)")}}),d(v=>{v.beginPath(),v.arc(t,e,258,0,Math.PI*2)},"#2a211b","rgba(180,140,90,0.1)"),d(v=>{v.beginPath(),v.arc(t,e,232,0,Math.PI*2)},"#5c2320","rgba(240,180,150,0.14)"),[-2.5,-2.05,-1.55,-1.05,-.6,.55,1.05,2.05,2.55].forEach((v,w)=>{const _=w%2===0?1:-1,y=148,S=t+Math.cos(v)*y,E=e+Math.sin(v)*y,M=t+Math.cos(v+_*.28)*218,T=e+Math.sin(v+_*.28)*218,C=t+Math.cos(v-_*.22)*185,N=e+Math.sin(v-_*.22)*185;o.save(),o.beginPath(),o.moveTo(S,E),o.quadraticCurveTo(C,N,M,T),o.lineCap="round",o.strokeStyle="#1f1914",o.lineWidth=22,o.stroke(),o.strokeStyle=w%2===0?"#3f6e4e":"#856b38",o.lineWidth=15,o.stroke(),o.beginPath(),o.ellipse(M,T,13,8,v+_*.3,0,Math.PI*2),o.fillStyle="#4c8058",o.fill(),o.strokeStyle="#1f1914",o.lineWidth=2.5,o.stroke(),o.restore(),a.save(),a.beginPath(),a.moveTo(S,E),a.quadraticCurveTo(C,N,M,T),a.lineCap="round",a.strokeStyle="#f0f0f0",a.lineWidth=16,a.stroke(),a.restore()}),d(v=>{v.beginPath(),v.ellipse(t,e+12,118,146,0,0,Math.PI*2)},"#eadbc2","rgba(180,145,105,0.16)"),d(v=>{v.beginPath(),v.moveTo(t-88,e+10),v.quadraticCurveTo(t-70,e+115,t,e+148),v.quadraticCurveTo(t-28,e+80,t-55,e+5),v.closePath()},"#d9c3a2","rgba(140,115,85,0.1)"),d(v=>{v.beginPath(),v.moveTo(t+88,e+10),v.quadraticCurveTo(t+70,e+115,t,e+148),v.quadraticCurveTo(t+28,e+80,t+55,e+5),v.closePath()},"#d9c3a2","rgba(140,115,85,0.1)");for(let v=-3;v<=3;v++){const w=t+v*32,_=e-102+Math.abs(v)*14;d(y=>{y.beginPath(),y.ellipse(w,_,28,20,v*.25,0,Math.PI*2)},v%2===0?"#b88c52":"#8a6234","rgba(240,210,160,0.2)")}[-1,1].forEach(v=>{o.beginPath(),o.moveTo(t+v*12,e-22),o.quadraticCurveTo(t+v*46,e-42,t+v*80,e-24),o.strokeStyle="#4e3b2b",o.lineWidth=7,o.lineCap="round",o.stroke(),d(w=>{w.beginPath(),w.moveTo(t+v*18,e-4),w.quadraticCurveTo(t+v*46,e-22,t+v*74,e-4),w.quadraticCurveTo(t+v*46,e+12,t+v*18,e-4),w.closePath()},"#f7f3eb","rgba(0,0,0,0)"),o.beginPath(),o.arc(t+v*46,e-5,11,0,Math.PI*2),o.fillStyle="#5c4128",o.fill(),o.beginPath(),o.arc(t+v*46,e-5,5.5,0,Math.PI*2),o.fillStyle="#15120f",o.fill(),o.beginPath(),o.arc(t+v*43,e-8,2.2,0,Math.PI*2),o.fillStyle="#fff5df",o.fill()}),d(v=>{v.beginPath(),v.moveTo(t-10,e-24),v.lineTo(t+10,e-24),v.lineTo(t+17,e+44),v.quadraticCurveTo(t,e+54,t-17,e+44),v.closePath()},"#f2e5ce","rgba(180,150,115,0.15)"),d(v=>{v.beginPath(),v.moveTo(t-32,e+78),v.quadraticCurveTo(t-10,e+68,t,e+74),v.quadraticCurveTo(t+10,e+68,t+32,e+78),v.quadraticCurveTo(t,e+96,t-32,e+78),v.closePath()},"#8f3a32","rgba(220,150,130,0.18)"),o.beginPath(),o.arc(t-16,e+148,12,0,Math.PI*2),o.arc(t+16,e+148,12,0,Math.PI*2),o.fillStyle="#3f6e4e",o.fill(),o.strokeStyle="#1f1914",o.lineWidth=3,o.stroke();const x=pn(n,!0,1,1);x.wrapS=Un,x.wrapT=Un;const p=pn(s,!1,1,1);p.wrapS=Un,p.wrapT=Un;const m=pn(r,!1,1,1);return m.wrapS=Un,m.wrapT=Un,wa={albedo:x,bump:p,roughness:m},wa}let Sa=null;function c1(){if(Sa)return Sa;const i=1024,t=512,[e,n]=fn(i,t),[o,s]=fn(i,t);n.fillStyle="#cdbb9d",n.fillRect(0,0,i,t),s.fillStyle="#707070",s.fillRect(0,0,i,t),n.fillStyle="#b9a382",n.fillRect(0,0,i,46),n.fillRect(0,t-44,i,44),s.fillStyle="#d4d4d4",s.fillRect(0,0,i,46),s.fillRect(0,t-44,i,44),n.fillStyle="#5e4931",n.font="bold 26px Georgia, serif",n.textAlign="center",n.fillText("KIBYRA  •  CIVITAS GLADIATORUM  •  GLADYATÖRLER ŞEHRİ",i/2,31);const a=(r,l,c)=>{const d=(h,u,f)=>{h.save(),h.translate(r,l),h.fillStyle=u,h.strokeStyle=f,h.lineWidth=4,h.fillRect(-105,118,210,14),h.beginPath(),h.arc(0,-68,22,0,Math.PI*2),h.fill(),h.stroke(),c!=="retiarius"&&(h.beginPath(),h.arc(0,-76,26,Math.PI,Math.PI*2),h.fill()),h.beginPath(),h.moveTo(-28,-42),h.lineTo(28,-42),h.lineTo(22,24),h.lineTo(-22,24),h.closePath(),h.fill(),h.stroke(),h.lineWidth=18,h.lineCap="round",h.beginPath(),h.moveTo(-14,24),h.lineTo(-42,114),h.moveTo(14,24),h.lineTo(44,114),h.stroke(),c==="murmillo"?(h.lineWidth=4,h.fillRect(-72,-38,52,92),h.strokeRect(-72,-38,52,92),h.lineWidth=8,h.beginPath(),h.moveTo(26,-24),h.lineTo(86,-42),h.stroke()):c==="retiarius"?(h.lineWidth=6,h.beginPath(),h.moveTo(-55,65),h.lineTo(75,-75),h.stroke(),h.lineWidth=4,h.beginPath(),h.moveTo(64,-86),h.lineTo(88,-62),h.moveTo(75,-75),h.lineTo(95,-95),h.stroke(),h.fillRect(-38,-48,22,34)):(h.beginPath(),h.arc(54,-12,30,0,Math.PI*2),h.fill(),h.stroke(),h.lineWidth=7,h.beginPath(),h.moveTo(-26,-24),h.quadraticCurveTo(-76,-54,-82,-88),h.stroke()),h.restore()};d(n,"#dfd1b8","#7d684c"),d(s,"#ebebeb","#a8a8a8")};return[0,1,2].forEach(r=>{const l=42+r*326;n.strokeStyle="#927b5c",n.lineWidth=8,n.strokeRect(l,66,288,380),s.strokeStyle="#c8c8c8",s.lineWidth=8,s.strokeRect(l,66,288,380)}),a(186,275,"murmillo"),a(512,275,"retiarius"),a(838,275,"thraex"),Sa={albedo:pn(e,!0,1,1),bump:pn(o,!1,1,1)},Sa}function ya(i,t){const e=Math.sin(i*127.1+t*311.7)*43758.5453123;return e-Math.floor(e)}function h1(i,t){const e=Math.floor(i),n=Math.floor(t),o=i-e,s=t-n,a=o*o*(3-2*o),r=s*s*(3-2*s),l=ya(e,n),c=ya(e+1,n),d=ya(e,n+1),h=ya(e+1,n+1);return l+(c-l)*a+(d-l)*r+(l-c-d+h)*a*r}function Jo(i,t,e=4){let n=0,o=.5,s=1;for(let a=0;a<e;a++)n+=o*(h1(i*s,t*s)*2-1),s*=2.03,o*=.5;return n}function an(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function Ve(i,t,e){return i+(t-i)*e}function bn(i,t,e,n,o,s,a){const r=i<e?e-i:i>n?i-n:0,l=t<o?o-t:t>s?t-s:0,c=Math.hypot(r,l);return 1-an(0,a,c)}const d1=[{minX:-48,maxX:10,minZ:-206,maxZ:-16},{minX:-2,maxX:38,minZ:-35,maxZ:-9},{minX:-43,maxX:79,minZ:-12,maxZ:31},{minX:76,maxX:164,minZ:-20,maxZ:40},{minX:-14,maxX:14,minZ:-36,maxZ:108},{minX:-56,maxX:0,minZ:42,maxZ:94},{minX:-56,maxX:32,minZ:94,maxZ:178},{minX:30,maxX:104,minZ:38,maxZ:107}];function u1(i,t,e=2.5){for(const n of d1)if(i>=n.minX-e&&i<=n.maxX+e&&t>=n.minZ-e&&t<=n.maxZ+e)return!0;return!1}function ie(i,t){const e=an(85,-140,i)*26,n=Math.exp(-((i+58)**2/4200+(t+115)**2/6500))*11.5,o=Math.exp(-((i+50)**2/3600+(t-30)**2/5200))*8.5,s=Math.exp(-((i+48)**2/4500+(t-135)**2/4800))*12,a=an(95,210,i)*4.5,r=Jo(i*.012+4.1,t*.012-2.3,4)*3.2+Jo(i*.045,t*.045,2)*.55;let l=2.5+e+n+o+s-a+r;if(i<-125){const C=an(-125,-245,i);l+=C*(34+Math.max(0,Jo(i*.016,t*.016,3))*22)}const c=bn(i,t,-33,-7,-198,-22,11);c>0&&(l=Ve(l,10,c));const d=bn(i,t,-52,-33,-196,-24,9);if(d>0){const C=an(-33,-52,i);l=Ve(l,Ve(10,22.8,C),d)}const h=bn(i,t,-6,8,-194,-26,9);if(h>0){const C=an(-6,8,i);l=Ve(l,Ve(10,4.2,C),h)}const u=bn(i,t,33,77,-9,29,10);u>0&&(l=Ve(l,6.5,u));const f=bn(i,t,-5,35,-10,30,9);f>0&&(l=Ve(l,9.5,f));const g=bn(i,t,-41,-3,-9,29,10);g>0&&(l=Ve(l,12.5,g));const x=bn(i,t,-1,37,-33,-11,9);x>0&&(l=Ve(l,9.5,x));const p=bn(i,t,77,165,2,18,10);if(p>0){const C=i<=105?Ve(6.5,4.5,an(77,105,i)):Ve(4.5,2,an(105,145,i));l=Ve(l,C,p)}const m=bn(i,t,108,160,-18,2,9);if(m>0){const C=Ve(4.3,2.1,an(108,155,i));l=Ve(l,C,m)}const v=bn(i,t,108,160,18,38,9);if(v>0){const C=Ve(4.3,2.1,an(108,155,i));l=Ve(l,C,v)}const w=bn(i,t,-54,-2,44,92,10);w>0&&(l=Ve(l,15,w));const _=bn(i,t,-12,26,108,162,10);_>0&&(l=Ve(l,14,_));const y=bn(i,t,-52,-12,96,174,10);if(y>0){const C=Math.hypot(i- -12,t-135),N=14+an(14,42,C)*16.5;l=Ve(l,N,y)}const S=bn(i,t,34,102,51,105,11);S>0&&(l=Ve(l,5,S));const E=bn(i,t,-12,8,-32,-9,7);E>0&&(l=Ve(l,Ve(10,9.6,an(-32,-9,t)),E));const M=bn(i,t,-10,6,29,108,8);if(M>0){const C=t<68?Ve(12.2,15,an(29,68,t)):Ve(15,14,an(68,108,t));l=Ve(l,C,M)}const T=bn(i,t,32,68,28,52,8);if(T>0){const C=Ve(6.5,5,an(28,52,t));l=Ve(l,C,T)}return l}function qi(i,t,e,n){let o=ie(i,t),s=-1/0;for(const a of e.walkableSurfaces){if(i<a.minX||i>a.maxX||t<a.minZ||t>a.maxZ)continue;const r=a.getHeight(i,t);if(r===null)continue;let c=(a.priority??1)*100+r*.05;n!==void 0&&r>n+1.8&&(c-=1e4),c>s&&(s=c,o=r)}return o}function f1(i,t){const e=new be;e.name="KibyraTerrain";const n=Ad(),o=480,s=220,a=new tn(o,o,s,s);a.rotateX(-Math.PI/2);const r=a.attributes.position,l=new Float32Array(r.count*3),c=new $t(9209689),d=new $t(11113069),h=new $t(11970964),u=new $t(7239755),f=new $t;for(let D=0;D<r.count;D++){const U=r.getX(D),I=r.getZ(D),B=ie(U,I);r.setY(D,B)}a.computeVertexNormals();const g=a.attributes.normal;for(let D=0;D<r.count;D++){const U=r.getX(D),I=r.getY(D),B=r.getZ(D),Y=g.getY(D),V=1-Math.max(0,Math.min(1,Y)),Q=Jo(U*.04,B*.04,2)*.5+.5;if(f.copy(c).lerp(d,Q*.75),U>110&&f.lerp(u,an(110,210,U)*.65),V>.14||I>26){const G=Math.min(1,an(.12,.38,V)+an(25,42,I)*.55);f.lerp(h,G)}l[D*3]=f.r,l[D*3+1]=f.g,l[D*3+2]=f.b}a.setAttribute("color",new sn(l,3));const x=new Ue({map:n.albedo,bumpMap:n.bump,bumpScale:.25,vertexColors:!0,roughness:.92,metalness:.02}),p=new R(a,x);p.receiveShadow=!0,p.matrixAutoUpdate=!1,p.updateMatrix(),e.add(p);const m=new Jn(235,1150,96,18);m.rotateX(-Math.PI/2);const v=m.attributes.position,w=new Float32Array(v.count*3),_=new $t(8946038),y=new $t(11709085),S=new $t(6714185);for(let D=0;D<v.count;D++){const U=v.getX(D),I=v.getZ(D),B=Math.hypot(U,I),Y=an(235,420,B),V=Math.max(-235,Math.min(235,U)),Q=Math.max(-235,Math.min(235,I)),G=ie(V,Q),j=an(60,-260,U),st=(Jo(U*.0045+1.7,I*.0045-.8,4)*.5+.5)*110+Math.max(0,Jo(U*.011,I*.011,2))*38,Rt=j*Y*st,dt=an(140,380,U)*Y,pt=Ve(G,-1.8,dt)+Rt;v.setY(D,Ve(G,pt,Y)),f.copy(S).lerp(_,j),f.lerp(y,an(50,125,pt)),w[D*3]=f.r,w[D*3+1]=f.g,w[D*3+2]=f.b}m.computeVertexNormals(),m.setAttribute("color",new sn(w,3));const E=new Ue({vertexColors:!0,roughness:.96,metalness:0}),M=new R(m,E);M.receiveShadow=!0,M.matrixAutoUpdate=!1,M.updateMatrix(),e.add(M);const T=new jn(240,48);T.rotateX(-Math.PI/2);const C=new Je({uniforms:{uTime:{value:0},uSunDir:{value:new F(.5,.5,.3).normalize()},uSunColor:{value:new $t(16773584)}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      varying vec2 vUv;
      varying vec3 vWorldPos;

      void main() {
        float w1 = sin(vWorldPos.x * 0.08 + uTime * 1.1) * cos(vWorldPos.z * 0.07 - uTime * 0.9);
        float w2 = sin(vWorldPos.x * 0.19 - uTime * 1.6 + vWorldPos.z * 0.14);
        vec3 n = normalize(vec3((w1 + w2 * 0.5) * 0.05, 1.0, (w1 - w2 * 0.5) * 0.05));
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(dot(viewDir, n), 0.0), 3.0);
        vec3 deep = vec3(0.06, 0.24, 0.34);
        vec3 sky = vec3(0.45, 0.66, 0.80);
        vec3 col = mix(deep, sky, clamp(fresnel * 0.85, 0.12, 0.92));
        vec3 halfDir = normalize(uSunDir + viewDir);
        float spec = pow(max(dot(n, halfDir), 0.0), 72.0);
        col += uSunColor * spec * 0.65;
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `});t.waterMaterials.push(C);const N=new R(T,C);return N.position.set(560,-1.65,140),N.matrixAutoUpdate=!1,N.updateMatrix(),e.add(N),i.add(e),e}function ln(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),o=new Set(Object.keys(i[0].morphAttributes)),s={},a={},r=i[0].morphTargetsRelative,l=new Ke;let c=0;for(let d=0;d<i.length;++d){const h=i[d];let u=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(h.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(r!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!o.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,d),c+=f}}if(e){let d=0;const h=[];for(let u=0;u<i.length;++u){const f=i[u].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+d);d+=i[u].attributes.position.count}l.setIndex(h)}for(const d in s){const h=_h(s[d]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,h)}for(const d in a){const h=a[d][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let u=0;u<h;++u){const f=[];for(let x=0;x<a[d].length;++x)f.push(a[d][x][u]);const g=_h(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(g)}}}return l}function _h(i){let t,e,n,o=-1,s=0;for(let c=0;c<i.length;++c){const d=i[c];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=d.gpuType),o!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=d.count*e}const a=new t(s),r=new sn(a,e,n);let l=0;for(let c=0;c<i.length;++c){const d=i[c];if(d.isInterleavedBufferAttribute){const h=l/e;for(let u=0,f=d.count;u<f;u++)for(let g=0;g<e;g++){const x=d.getComponent(u,g);r.setComponent(u+h,g,x)}}else a.set(d.array,l);l+=d.count*e}return o!==void 0&&(r.gpuType=o),r}let ba=null;function So(){if(ba)return ba;const i=n1(2,2),t=i1(),e=o1(),n=s1(),o=a1(),s=r1(),a=l1(),r=c1();return ba={limestone:new Ue({map:i.albedo,bumpMap:i.bump,bumpScale:.08,roughnessMap:i.roughness,roughness:.9,metalness:.02,color:14469808}),weatheredLimestone:new Ue({map:i.albedo,bumpMap:i.bump,bumpScale:.12,roughness:.94,metalness:.02,color:12297864}),darkStone:new Ue({map:i.albedo,bumpMap:i.bump,bumpScale:.1,roughness:.9,metalness:.04,color:8155489}),marble:new Ue({map:t.albedo,bumpMap:t.bump,bumpScale:.03,roughness:.56,metalness:.03,color:14866373}),polishedMarble:new Ue({map:t.albedo,bumpMap:t.bump,bumpScale:.015,roughness:.34,metalness:.04,color:15195596}),porphyryMarble:new Ue({map:t.albedo,bumpMap:t.bump,bumpScale:.02,roughness:.35,metalness:.05,color:8202538}),serpentineMarble:new Ue({map:t.albedo,bumpMap:t.bump,bumpScale:.02,roughness:.35,metalness:.05,color:3034427}),terracotta:new Ue({map:n.albedo,bumpMap:n.bump,bumpScale:.14,roughness:.78,metalness:.02,color:14255976}),romanBrick:new Ue({map:o.albedo,bumpMap:o.bump,bumpScale:.12,roughness:.85,metalness:.02,color:13932152}),romanPaving:new Ue({map:e.albedo,bumpMap:e.bump,bumpScale:.1,roughness:.88,metalness:.02,color:12956827}),arenaSand:new Ue({map:s.albedo,bumpMap:s.bump,bumpScale:.06,roughness:.96,metalness:0,color:13875598}),darkWood:new Ue({color:6045222,roughness:.86,metalness:.02}),agedBronze:new Ue({color:6180920,roughness:.38,metalness:.85}),goldTrim:new Ue({color:14267215,roughness:.28,metalness:.88}),linenAwning:new Ue({color:15128248,roughness:.92,metalness:0,side:yn}),crimsonBanner:new Ue({color:9315360,roughness:.78,metalness:.04,side:yn}),medusaMosaic:new Ue({map:a.albedo,bumpMap:a.bump,bumpScale:.04,roughnessMap:a.roughness,roughness:.32,metalness:.05}),gladiatorRelief:new Ue({map:r.albedo,bumpMap:r.bump,bumpScale:.22,roughness:.8,metalness:.03})},ba}function fo(i={}){const{shallowColor:t=5224638,deepColor:e=1465963,opacity:n=.86,waveScale:o=3.2,rippleSpeed:s=1.6}=i;return new Je({transparent:!0,uniforms:{uTime:{value:0},uSunDir:{value:new F(.5,.7,.3).normalize()},uSunColor:{value:new $t(16773588)},uShallowColor:{value:new $t(t)},uDeepColor:{value:new $t(e)},uOpacity:{value:n},uWaveScale:{value:o},uSpeed:{value:s}},vertexShader:`
      uniform float uTime;
      uniform float uWaveScale;
      uniform float uSpeed;
      varying vec2 vUv;
      varying vec3 vWorldPos;

      void main() {
        vUv = uv;
        vec3 pos = position;
        float r1 = sin(pos.x * uWaveScale + uTime * uSpeed) * cos(pos.y * uWaveScale + uTime * uSpeed * 0.8);
        pos.z += r1 * 0.025;
        vec4 wp = modelMatrix * vec4(pos, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uShallowColor;
      uniform vec3 uDeepColor;
      uniform float uOpacity;
      uniform float uWaveScale;
      uniform float uSpeed;
      varying vec2 vUv;
      varying vec3 vWorldPos;

      void main() {
        float w1 = sin(vWorldPos.x * uWaveScale * 1.4 + uTime * uSpeed * 1.3);
        float w2 = cos(vWorldPos.z * uWaveScale * 1.6 - uTime * uSpeed * 1.1);
        float w3 = sin((vWorldPos.x + vWorldPos.z) * uWaveScale * 2.3 + uTime * uSpeed * 1.9);
        vec3 n = normalize(vec3((w1 + w3 * 0.5) * 0.09, 1.0, (w2 - w3 * 0.5) * 0.09));

        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(dot(viewDir, n), 0.0), 3.0);

        float caustic = pow(max(0.0, sin(vWorldPos.x * 4.5 + uTime * 2.1) * cos(vWorldPos.z * 4.5 - uTime * 1.8)), 4.0);
        vec3 baseCol = mix(uDeepColor, uShallowColor, 0.55 + caustic * 0.35);
        vec3 skyTint = vec3(0.58, 0.72, 0.82);
        vec3 col = mix(baseCol, skyTint, clamp(fresnel * 0.62, 0.08, 0.65));

        vec3 halfDir = normalize(uSunDir + viewDir);
        float spec = pow(max(dot(n, halfDir), 0.0), 96.0);
        col += uSunColor * spec * 0.50;

        gl_FragColor = vec4(col, uOpacity);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function Cd(){return new Je({transparent:!0,depthWrite:!1,side:yn,blending:mo,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 pos = position;
        float sway = sin(uTime * 7.5 + pos.y * 6.0) * 0.08 * uv.y;
        pos.x += sway;
        pos.z += cos(uTime * 6.2 + pos.y * 5.0) * 0.06 * uv.y;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      void main() {
        float dx = abs(vUv.x - 0.5) * 2.0;
        float taper = mix(0.95, 0.15, vUv.y);
        float flicker = sin(uTime * 14.0 + vUv.y * 8.0) * 0.12 + cos(uTime * 9.3) * 0.08;
        float shape = smoothstep(taper + flicker, 0.0, dx) * (1.0 - smoothstep(0.55, 1.0, vUv.y)) * smoothstep(0.0, 0.12, vUv.y);
        vec3 inner = vec3(1.0, 0.92, 0.55);
        vec3 outer = vec3(1.0, 0.34, 0.05);
        vec3 col = mix(outer, inner, shape) * (1.8 * uIntensity);
        gl_FragColor = vec4(col, shape * uIntensity);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}const Mh=new Map;function p1(i,t,e){const n=`${i}_${t.toFixed(2)}_${e.toFixed(2)}`,o=Mh.get(n);if(o)return o;const s=i==="doric"?t*.04:t*.07,a=i==="corinthian"?t*.13:i==="ionic"?t*.09:t*.08,r=Math.max(.5,t-s-a),l=[];if(i!=="doric"){const p=new z(e*2.8,s*.45,e*2.8);p.translate(0,s*.225,0);const m=new de(e*1.28,e*1.36,s*.3,16);m.translate(0,s*.6,0);const v=new de(e*1.08,e*1.22,s*.25,16);v.translate(0,s*.875,0),l.push(p.toNonIndexed(),m.toNonIndexed(),v.toNonIndexed())}else{const p=new de(e*1.15,e*1.22,s,16);p.translate(0,s*.5,0),l.push(p.toNonIndexed())}const c=ln(l)??new z(e*2.5,s,e*2.5),d=new de(e*.86,e,r,18,1),h=d.attributes.position;for(let p=0;p<h.count;p++){const m=h.getX(p),v=h.getY(p),w=h.getZ(p),_=Math.hypot(m,w);if(_>e*.4){const y=Math.atan2(w,m),S=Math.cos(y*16)*(e*.032),E=(_+S)/_;h.setX(p,m*E),h.setZ(p,w*E);const M=(v+r*.5)/r,T=1+Math.sin(M*Math.PI)*.025;h.setX(p,h.getX(p)*T),h.setZ(p,h.getZ(p)*T)}}d.computeVertexNormals(),d.translate(0,s+r*.5,0);const u=[],f=s+r;if(i==="corinthian"){const p=new de(e*1.28,e*.86,a*.78,16);p.translate(0,f+a*.39,0),u.push(p.toNonIndexed());for(let v=0;v<8;v++){const w=v/8*Math.PI*2,_=new z(e*.42,a*.48,e*.24);_.rotateX(-.28),_.rotateY(w),_.translate(Math.sin(w)*e*.96,f+a*.42,Math.cos(w)*e*.96),u.push(_.toNonIndexed())}const m=new z(e*2.75,a*.22,e*2.75);m.translate(0,f+a*.89,0),u.push(m.toNonIndexed())}else if(i==="ionic"){const p=new de(e*1.18,e*.88,a*.55,16);p.translate(0,f+a*.28,0),u.push(p.toNonIndexed()),[-1,1].forEach(v=>{const w=new de(e*.42,e*.42,e*2,12);w.rotateX(Math.PI/2),w.translate(v*e*1.05,f+a*.58,0),u.push(w.toNonIndexed())});const m=new z(e*2.6,a*.24,e*2.2);m.translate(0,f+a*.88,0),u.push(m.toNonIndexed())}else{const p=new de(e*1.32,e*.86,a*.58,16);p.translate(0,f+a*.29,0);const m=new z(e*2.68,a*.42,e*2.68);m.translate(0,f+a*.79,0),u.push(p.toNonIndexed(),m.toNonIndexed())}const g=ln(u)??new z(e*2.6,a,e*2.6),x={base:c,shaft:d,capital:g};return Mh.set(n,x),x}function xn(i,t,e,n,o,s,a,r=!0){if(t.length===0)return[];const l=p1(e,n,o),c=new Jt(l.base,s,t.length),d=new Jt(l.shaft,s,t.length),h=new Jt(l.capital,s,t.length),u=new ge;return t.forEach((f,g)=>{const x=f.scale??1;u.position.set(f.x,f.y,f.z),u.rotation.set(0,f.rotationY??0,0),u.scale.set(x,x,x),u.updateMatrix(),c.setMatrixAt(g,u.matrix),d.setMatrixAt(g,u.matrix),h.setMatrixAt(g,u.matrix),a&&r&&a.addCylCollider(f.x,f.z,o*1.3*x,f.y,f.y+n*x)}),[c,d,h].forEach(f=>{f.castShadow=!0,f.receiveShadow=!0,f.instanceMatrix.needsUpdate=!0,f.computeBoundingSphere(),i.add(f)}),[c,d,h]}function Se(i,t,e,n,o,s){const a=i*.5,r=Math.min(n*.5,a-.35),l=Math.max(.2,o-r),c=new Ze;c.moveTo(-a,0),c.lineTo(-r,0),c.lineTo(-r,l),c.absarc(0,l,r,Math.PI,0,!0),c.lineTo(r,0),c.lineTo(a,0),c.lineTo(a,t),c.lineTo(-a,t),c.closePath();const d=new ze(c,{depth:e,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:2,curveSegments:16});d.translate(0,0,-e*.5);const h=new R(d,s);return h.castShadow=!0,h.receiveShadow=!0,h}function en(i,t,e,n){const o=new be,s=new R(new z(i,e*.32,t),n);s.position.y=e*.16;const a=new R(new z(i*1.01,e*.36,t*1.02),n);a.position.y=e*.5;const r=new R(new z(i*1.05,e*.32,t*1.18),n);return r.position.y=e*.84,[s,a,r].forEach(l=>{l.castShadow=!0,l.receiveShadow=!0,o.add(l)}),o}function ti(i,t,e,n,o){const s=new be,a=i*.5,r=new Ze;r.moveTo(-a,0),r.lineTo(a,0),r.lineTo(0,e),r.closePath();const l=new ze(r,{depth:t,bevelEnabled:!0,bevelThickness:.05,bevelSize:.04,bevelSegments:1});l.translate(0,0,-t*.5);const c=new R(l,n);if(c.castShadow=!0,c.receiveShadow=!0,s.add(c),o){const d=new Ze;d.moveTo(-a*.84,e*.12),d.lineTo(a*.84,e*.12),d.lineTo(0,e*.82),d.closePath();const h=new ze(d,{depth:t*.9,bevelEnabled:!1});h.translate(0,0,-t*.45);const u=new R(h,o);u.receiveShadow=!0,s.add(u)}return s}function zi(i,t,e){const n=new be,o=e.endX-e.startX,s=e.endY-e.startY,a=e.endZ-e.startZ,r=Math.hypot(o,a),l=Math.atan2(o,a),c=r/e.stepCount,d=s/e.stepCount,h=new z(e.width,Math.abs(d)+.18,c+.08),u=new Jt(h,e.material,e.stepCount),f=new ge;for(let C=0;C<e.stepCount;C++){const N=(C+.5)/e.stepCount,D=e.startX+o*N,U=e.startZ+a*N,I=e.startY+s*N-Math.abs(d)*.35;f.position.set(D,I,U),f.rotation.set(0,l,0),f.updateMatrix(),u.setMatrixAt(C,f.matrix)}if(u.instanceMatrix.needsUpdate=!0,u.computeBoundingSphere(),u.castShadow=!0,u.receiveShadow=!0,n.add(u),e.cheeksMaterial){const C=new z(.65,Math.abs(s)+1.2,r+.4);[-1,1].forEach(N=>{const D=new R(C,e.cheeksMaterial),U=(e.startX+e.endX)*.5,I=(e.startZ+e.endZ)*.5,B=Math.cos(l)*N*(e.width*.5+.32),Y=-Math.sin(l)*N*(e.width*.5+.32);D.position.set(U+B,(e.startY+e.endY)*.5,I+Y),D.rotation.y=l,D.castShadow=!0,D.receiveShadow=!0,n.add(D)})}const g=Math.cos(l),x=Math.sin(l),p=e.width*.5+.3,m=[[e.startX-g*p,e.startZ+x*p],[e.startX+g*p,e.startZ-x*p],[e.endX-g*p,e.endZ+x*p],[e.endX+g*p,e.endZ-x*p]],v=Math.min(...m.map(C=>C[0]))-.5,w=Math.max(...m.map(C=>C[0]))+.5,_=Math.min(...m.map(C=>C[1]))-.5,y=Math.max(...m.map(C=>C[1]))+.5,S=o/(r||1),E=a/(r||1),M=-E,T=S;return t.addWalkable({minX:v,maxX:w,minZ:_,maxZ:y,priority:e.priority??3,getHeight:(C,N)=>{const D=C-e.startX,U=N-e.startZ,I=D*S+U*E,B=Math.abs(D*M+U*T);if(I<-.35||I>r+.35||B>p)return null;const Y=Math.max(0,Math.min(1,I/(r||1)));return e.startY+s*Y}}),i.add(n),n}let Ea=null;function m1(i){return Ea||(Ea=Cd(),i.flameMaterials.push(Ea)),Ea}function Be(i,t,e,n,o){const s=new be;s.position.copy(i),s.scale.setScalar(t);const a=new R(new de(.42,.52,.32,12),e.limestone);a.position.y=.16,a.castShadow=!0,a.receiveShadow=!0,s.add(a);const r=new R(new de(.16,.28,.85,10),e.agedBronze);r.position.y=.74,r.castShadow=!0,s.add(r);const l=new R(new de(.46,.22,.32,14),e.agedBronze);l.position.y=1.28,l.castShadow=!0,s.add(l);const c=new R(new yi(.28,10,6,0,Math.PI*2,0,Math.PI*.5),new vo({color:16733457}));c.position.y=1.38,s.add(c);const d=m1(n),h=new tn(.65,1.05,2,6);h.translate(0,.52,0);const u=new R(h,d);u.position.y=1.36;const f=new R(h,d);return f.position.y=1.36,f.rotation.y=Math.PI*.5,s.add(u,f),n.addTorch({position:new F(i.x,i.y+1.75*t,i.z),intensity:45*t,radius:18}),o.add(s),s}let Ur=null;function lc(i,t,e){if(t.length===0)return null;if(!Ur){const s=[new k(0,0),new k(.07,.02),new k(.18,.28),new k(.24,.56),new k(.14,.78),new k(.08,.92),new k(.13,.99),new k(.09,1)];Ur=new Nn(s,12)}const n=new Jt(Ur,e,t.length),o=new ge;return t.forEach((s,a)=>{o.position.set(s.x,s.y,s.z),o.rotation.set(0,s.rotY??a*.9,0),o.scale.setScalar(s.scale??1),o.updateMatrix(),n.setMatrixAt(a,o.matrix)}),n.instanceMatrix.needsUpdate=!0,n.computeBoundingSphere(),n.castShadow=!0,n.receiveShadow=!0,i.add(n),n}function Xa(i,t,e,n,o,s,a){const r=new be;r.position.set(i,t,e),r.rotation.y=n;const l=new de(.07,.08,2.7,8);[[-1.4,-.9],[1.4,-.9],[-1.4,.9],[1.4,.9]].forEach(([h,u])=>{const f=new R(l,o.darkWood);f.position.set(h,1.35,u),f.castShadow=!0,r.add(f)});const c=new R(new z(3.2,.06,2.2),o.linenAwning);c.position.set(0,2.65,0),c.rotation.x=.14,c.castShadow=!0,c.receiveShadow=!0,r.add(c);const d=new R(new z(2.6,.92,.78),o.limestone);return d.position.set(0,.46,.3),d.castShadow=!0,d.receiveShadow=!0,r.add(d),a&&a.addCylCollider(i,e,1.5,t,t+2.8),s.add(r),r}function Pd(i,t,e,n,o,s,a){const r=new be;r.position.set(i,t,e),r.rotation.y=n;const l=new R(new z(3.2,.35,1.85),o.weatheredLimestone);l.position.y=.175;const c=new R(new z(2.85,.3,1.55),o.weatheredLimestone);c.position.y=.5;const d=new R(new z(2.45,1.12,1.25),o.limestone);d.position.y=1.21;const h=new R(new z(.9,.5,.08),o.marble);h.position.set(0,1.24,.64),r.add(h);const u=new Ze;u.moveTo(-.72,0),u.lineTo(.72,0),u.lineTo(0,.55),u.closePath();const f=new ze(u,{depth:2.6,bevelEnabled:!1});f.rotateY(Math.PI/2),f.translate(-1.3,1.77,0);const g=new R(f,o.limestone),x=new z(.22,.32,.22);return[[-1.2,.58],[1.2,.58],[-1.2,-.58],[1.2,-.58]].forEach(([p,m])=>{const v=new R(x,o.marble);v.position.set(p,1.93,m),r.add(v)}),[l,c,d,g].forEach(p=>{p.castShadow=!0,p.receiveShadow=!0,r.add(p)}),a&&a.addCenteredBoxCollider(i,t+1.1,e,2.9,2.3,1.7),s.add(r),r}function zn(i,t,e,n,o,s,a=!0,r){const l=new be;l.position.set(i,t,e),l.scale.setScalar(n);const c=new R(new z(1.4,.32,1.4),o.marble);c.position.y=.16;const d=new R(new z(1.05,1.45,1.05),o.marble);d.position.y=1.045;const h=new R(new z(1.32,.24,1.32),o.marble);if(h.position.y=1.89,[c,d,h].forEach(u=>{u.castShadow=!0,u.receiveShadow=!0,l.add(u)}),a){const u=new R(new de(.45,.48,.14,12),o.polishedMarble);u.position.y=2.08;const f=new R(new de(.28,.38,1.25,12),o.polishedMarble);f.position.y=2.78;const g=new R(new de(.32,.28,.56,12),o.polishedMarble);g.position.y=3.55;const x=new R(new yi(.18,12,10),o.polishedMarble);x.position.y=4.02,[u,f,g,x].forEach(p=>{p.castShadow=!0,l.add(p)})}return r&&r.addCylCollider(i,e,.85*n,t,t+4.2*n),s.add(l),l}const Me=-20,De=10,wh=12,Ui=-196,$n=-40,Sh=[-182,-156,-130,-104,-78,-52],Ss=[-185,-47];function g1(i,t){return t+108-(i+20)*.9}function x1(i,t,e,n){const o=i*.5,s=t*.5,a=n*.5,r=new Ze;r.moveTo(-o,-a),r.lineTo(o,-a),r.lineTo(s,a),r.lineTo(-s,a),r.closePath();const l=new ze(r,{depth:e,bevelEnabled:!1});return l.rotateX(Math.PI/2),l.translate(0,e*.5,0),l.computeVertexNormals(),l}function v1(i,t,e){const o=new tn(24.4,158,28,96);o.rotateX(-Math.PI/2);const s=o.attributes.position;for(let f=0;f<s.count;f++){const g=s.getX(f),x=s.getZ(f),p=Me+g,m=-119+x,v=g1(p,m);let w=0;if(Math.abs(v)<1.5){const _=1-Math.abs(v)/1.5,y=-.14*_*_*Math.exp(-Math.abs(v)*2.2),S=v<0?.06*_:-.04*_,E=Math.sin(p*2.7+m*1.9)*.025*_;w+=y+S+E}else v<0&&(w+=.03);s.setY(f,w)}o.computeVertexNormals();const a=new R(o,t.arenaSand);a.position.set(Me,De,-119),a.receiveShadow=!0,a.matrixAutoUpdate=!1,a.updateMatrix(),i.add(a);const r=new jn(12.3,32,Math.PI,Math.PI);r.rotateX(-Math.PI/2);const l=new R(r,t.arenaSand);l.position.set(Me,De,$n),l.receiveShadow=!0,l.matrixAutoUpdate=!1,l.updateMatrix(),i.add(l);const c=24,d=new uo(.42,0),h=new Jt(d,t.weatheredLimestone,c),u=new ge;for(let f=0;f<c;f++){const x=-31.2+f/(c-1)*22.4,p=-108+(x+20)*.9+Math.sin(f*3.1)*.25;u.position.set(x,De-.14+f%3*.03,p),u.rotation.set(f*.7,f*1.3,f*.5),u.scale.set(1.25,.36,.8),u.updateMatrix(),h.setMatrixAt(f,u.matrix)}h.instanceMatrix.needsUpdate=!0,h.computeBoundingSphere(),h.receiveShadow=!0,i.add(h),e.addFlatWalkable(-31,-9,-195,-22,10.02,1)}function _1(i,t,e){const o=t.limestone,s=t.marble,a=[[-195,-187.1],[-182.9,-49.1],[-44.9,-40]],r=[],l=[];for(const I of[-1,1]){const B=Me+I*(wh+.4);for(const[Y,V]of a){const Q=V-Y,G=(Y+V)*.5,j=-108+(B+20)*.9;if(I===-1&&Y<j&&V>j){const st=j-.4-Y,Rt=V-(j+.4);if(st>.5){const dt=new z(.8,1.8,st);dt.translate(B,De+1.8*.5,Y+st*.5),r.push(dt);const pt=new z(1.02,.22,st+.1);pt.translate(B,De+1.8+.11,Y+st*.5),l.push(pt),e.addBoxCollider(B-.5,B+.5,De,De+2.5,Y,j-.4)}if(Rt>.5){const dt=B+.22,pt=new z(.8,1.8,Rt);pt.translate(dt,De+1.8*.5,j+.4+Rt*.5),r.push(pt);const Mt=new z(1.02,.22,Rt+.1);Mt.translate(dt,De+1.8+.11,j+.4+Rt*.5),l.push(Mt),e.addBoxCollider(dt-.5,dt+.5,De,De+2.5,j+.4,V)}}else{const st=I===-1&&Y>j?.22:0,Rt=B+st,dt=new z(.8,1.8,Q);dt.translate(Rt,De+1.8*.5,G),r.push(dt);const pt=new z(1.02,.22,Q+.1);pt.translate(Rt,De+1.8+.11,G),l.push(pt),e.addBoxCollider(Rt-.5,Rt+.5,De,De+2.5,Y,V)}}}const c=ln(r);if(c){const I=new R(c,o);I.castShadow=!0,I.receiveShadow=!0,I.matrixAutoUpdate=!1,I.updateMatrix(),i.add(I)}const d=ln(l);if(d){const I=new R(d,s);I.castShadow=!0,I.receiveShadow=!0,I.matrixAutoUpdate=!1,I.updateMatrix(),i.add(I)}const h=22,u=new z(1.85,1.8,.85),f=new z(1.95,.22,1.06),g=[];for(let I=0;I<h;I++){const B=(I+.5)/h*Math.PI;B>=.44&&B<=.96||g.push(I)}const x=new Jt(u,o,g.length),p=new Jt(f,s,g.length),m=new ge,v=12.4;g.forEach((I,B)=>{const Y=(I+.5)/h*Math.PI,V=Me+Math.cos(Y)*v,Q=$n+Math.sin(Y)*v,G=-Y+Math.PI*.5;m.position.set(V,De+1.8*.5,Q),m.rotation.set(0,G,0),m.scale.set(1,1,1),m.updateMatrix(),x.setMatrixAt(B,m.matrix),m.position.set(V,De+1.8+.11,Q),m.updateMatrix(),p.setMatrixAt(B,m.matrix),e.addCenteredBoxCollider(V,De+1.2,Q,1.5,2.5,1.5)}),[x,p].forEach(I=>{I.castShadow=!0,I.receiveShadow=!0,I.instanceMatrix.needsUpdate=!0,I.computeBoundingSphere(),i.add(I)});const _=Se(4.2,3.2,1.2,2.3,2.45,t.limestone).geometry,y=new Jt(_,t.limestone,4),S=new z(.4,3.1,4),E=new Jt(S,t.darkStone,4),M=new z(1.5,.3,4.5),T=new Jt(M,t.marble,4),C=new z(.12,2.1,.1),N=new Jt(C,t.agedBronze,20);let D=0,U=0;for(const I of Ss)for(const B of[-1,1]){const Y=Me+B*(wh+.55),V=B===-1?Math.PI*.5:-Math.PI*.5;m.position.set(Y,De,I),m.rotation.set(0,V,0),m.scale.set(1,1,1),m.updateMatrix(),y.setMatrixAt(D,m.matrix),m.position.set(Y+B*1.4,De+1.55,I),m.rotation.set(0,0,0),m.updateMatrix(),E.setMatrixAt(D,m.matrix),m.position.set(Y,De+3.28,I),m.updateMatrix(),T.setMatrixAt(D,m.matrix);for(let Q=-2;Q<=2;Q++)m.position.set(Y+B*.45,De+1.55,I+Q*.42),m.rotation.set(0,0,0),m.scale.set(1,.65,1),m.updateMatrix(),N.setMatrixAt(U++,m.matrix);e.addCenteredBoxCollider(Y+B*.7,De+1.5,I,1.8,3.2,4.2),D++}[y,E,T,N].forEach(I=>{I.castShadow=!0,I.receiveShadow=!0,I.instanceMatrix.needsUpdate=!0,I.computeBoundingSphere(),i.add(I)})}function M1(i,t,e){const n=[[-194,-182.8],[-181.2,-156.8],[-155.2,-130.8],[-129.2,-104.8],[-103.2,-78.8],[-77.2,-52.8],[-51.2,-40]],o=[],s=21,a=8,r=[];for(const[W,ut]of n){const ot=ut-W,$=Math.max(2,Math.round(ot/4.2)),P=ot/$;for(let bt=0;bt<$;bt++)r.push({cz:W+(bt+.5)*P,len:P-.04})}for(let W=0;W<s;W++){const ut=-33-W*.9,ot=11.4+W*.57,$=-108+(ut+20)*.9;for(const P of r){if(W<2&&(Math.abs(P.cz-Ss[0])<2.2||Math.abs(P.cz-Ss[1])<2.2))continue;const bt=P.cz>$,Pt=bt&&W<8?.22*(1-W/8):0,L=bt&&W<6?-.06:0;o.push({x:ut+Pt,y:ot+L,z:P.cz,w:.96,h:.64,d:P.len,rotY:bt&&Math.abs(P.cz-$)<6?.015:0})}}for(let W=0;W<a;W++){const ut=-7+W*.92,ot=11.4+W*.57;for(const $ of r)W<2&&(Math.abs($.cz-Ss[0])<2.2||Math.abs($.cz-Ss[1])<2.2)||o.push({x:ut,y:ot,z:$.cz,w:.98,h:.64,d:$.len,rotY:0})}const l=new z(1,.82,1),c=new z(1.04,.22,1.01),d=new Jt(l,t.limestone,o.length),h=new Jt(c,t.marble,o.length),u=new ge;o.forEach((W,ut)=>{u.position.set(W.x,W.y-W.h*.45,W.z),u.rotation.set(0,W.rotY,0),u.scale.set(W.w,W.h,W.d),u.updateMatrix(),d.setMatrixAt(ut,u.matrix),u.position.set(W.x,W.y-.04,W.z),u.scale.set(W.w,W.h,W.d),u.updateMatrix(),h.setMatrixAt(ut,u.matrix)}),[d,h].forEach(W=>{W.castShadow=!0,W.receiveShadow=!0,W.instanceMatrix.needsUpdate=!0,W.computeBoundingSphere(),i.add(W)});const f=Sh.length*(s*2+a*2),g=new z(.5,.34,1.56),x=new Jt(g,t.weatheredLimestone,f);let p=0;for(const W of Sh){for(let ut=0;ut<s*2;ut++){const ot=ut*.5;u.position.set(-32.8-ot*.9,11.1+ot*.57,W),u.rotation.set(0,0,0),u.scale.set(1,1,1),u.updateMatrix(),x.setMatrixAt(p++,u.matrix)}for(let ut=0;ut<a*2;ut++){const ot=ut*.5;u.position.set(-7.2+ot*.92,11.1+ot*.57,W),u.rotation.set(0,0,0),u.scale.set(1,1,1),u.updateMatrix(),x.setMatrixAt(p++,u.matrix)}}x.castShadow=!0,x.receiveShadow=!0,x.instanceMatrix.needsUpdate=!0,x.computeBoundingSphere(),i.add(x);const m=new R(new z(1.1,3.2,155),t.weatheredLimestone);m.position.set(-51.7,23.8,-117),m.castShadow=!0,m.receiveShadow=!0,m.matrixAutoUpdate=!1,m.updateMatrix(),i.add(m);const v=new R(new z(1.35,.35,155.4),t.marble);v.position.set(-51.7,25.55,-117),v.castShadow=!0,v.receiveShadow=!0,v.matrixAutoUpdate=!1,v.updateMatrix(),i.add(v),e.addBoxCollider(-52.4,-51,20,26.5,-195,-40);const w=new R(new z(19.5,15,1.1),t.weatheredLimestone);w.position.set(-42,16,-39.6),w.castShadow=!0,w.receiveShadow=!0,w.matrixAutoUpdate=!1,w.updateMatrix(),i.add(w);const _=new Ze;_.moveTo(-52.2,8.5),_.lineTo(-32.5,8.5),_.lineTo(-32.5,12.1),_.lineTo(-51.1,23.6),_.lineTo(-51.1,25.6),_.lineTo(-52.2,25.6),_.closePath();const y=new ze(_,{depth:1.2,bevelEnabled:!1});y.translate(0,0,-.6);const S=new R(y,t.weatheredLimestone);S.position.set(0,0,-194.5),S.castShadow=!0,S.receiveShadow=!0,S.matrixAutoUpdate=!1,S.updateMatrix(),i.add(S),e.addBoxCollider(-52.3,-32.4,8.5,25.8,-195.2,-193.8);const E=new Ze;E.moveTo(-7.5,3.5),E.lineTo(5.3,3.5),E.lineTo(5.3,16.2),E.lineTo(-.2,16.2),E.lineTo(-7.5,12.1),E.closePath();const M=new ze(E,{depth:1.2,bevelEnabled:!1});M.translate(0,0,-.6);const T=new R(M,t.weatheredLimestone);T.position.set(0,0,-194.5),T.castShadow=!0,T.receiveShadow=!0,T.matrixAutoUpdate=!1,T.updateMatrix(),i.add(T);const C=new R(new z(5.8,.35,1.35),t.marble);C.position.set(2.55,16.375,-194.5),C.castShadow=!0,C.receiveShadow=!0,C.matrixAutoUpdate=!1,C.updateMatrix(),i.add(C),e.addBoxCollider(-7.6,5.4,3.5,16.7,-195.2,-193.8);const N=[[-194.5,-187.2],[-182.8,-49.2],[-44.8,-40]],D=[],U=new Ze;U.moveTo(-51.6,8.5),U.lineTo(-34.2,8.5),U.lineTo(-34.2,11.55),U.lineTo(-51,22.2),U.lineTo(-51.6,23.5),U.closePath();const I=new ze(U,{depth:154.5,bevelEnabled:!1});I.translate(0,0,-194.5),D.push(I);const B=new Ze;B.moveTo(-34.2,8.5),B.lineTo(-32.8,8.5),B.lineTo(-32.8,10.75),B.lineTo(-34.2,11.55),B.closePath();for(const[W,ut]of N){const ot=new ze(B,{depth:ut-W,bevelEnabled:!1});ot.translate(0,0,W),D.push(ot)}const Y=ln(D);if(Y){const W=new R(Y,t.weatheredLimestone);W.castShadow=!0,W.receiveShadow=!0,W.matrixAutoUpdate=!1,W.updateMatrix(),i.add(W)}const V=[],Q=new Ze;Q.moveTo(-5.8,8.5),Q.lineTo(1,6.5),Q.lineTo(1,11.75),Q.lineTo(5,11.75),Q.lineTo(5,14.95),Q.lineTo(-.5,14.8),Q.lineTo(-5.8,11.55),Q.closePath();const G=new ze(Q,{depth:154.5,bevelEnabled:!1});G.translate(0,0,-194.5),V.push(G);const j=new Ze;j.moveTo(-7.4,8.5),j.lineTo(-5.8,8.5),j.lineTo(-5.8,11.55),j.lineTo(-7.4,10.75),j.closePath();for(const[W,ut]of N){const ot=new ze(j,{depth:ut-W,bevelEnabled:!1});ot.translate(0,0,W),V.push(ot)}const st=ln(V);if(st){const W=new R(st,t.weatheredLimestone);W.castShadow=!0,W.receiveShadow=!0,W.matrixAutoUpdate=!1,W.updateMatrix(),i.add(W)}const Rt=new R(new z(5.5,.7,154),t.romanPaving);Rt.position.set(2.55,15.2,-117),Rt.castShadow=!0,Rt.receiveShadow=!0,Rt.matrixAutoUpdate=!1,Rt.updateMatrix(),i.add(Rt);const dt=new R(new z(.65,1.05,154),t.limestone);dt.position.set(5,16.05,-117),dt.castShadow=!0,dt.receiveShadow=!0,dt.matrixAutoUpdate=!1,dt.updateMatrix(),i.add(dt),e.addBoxCollider(4.6,5.5,4,17.5,-194,-40);const pt=new R(new z(5.65,12.4,1.3),t.weatheredLimestone);pt.position.set(2.525,9.4,-39.85),pt.castShadow=!0,pt.receiveShadow=!0,pt.matrixAutoUpdate=!1,pt.updateMatrix(),i.add(pt);const Mt=new R(new z(5.65,.7,.9),t.limestone);Mt.position.set(2.525,15.9,-39.65),Mt.castShadow=!0,Mt.receiveShadow=!0,Mt.matrixAutoUpdate=!1,Mt.updateMatrix(),i.add(Mt);const Nt=new R(new z(5.95,.35,1.15),t.marble);Nt.position.set(2.575,16.425,-39.675),Nt.castShadow=!0,Nt.receiveShadow=!0,Nt.matrixAutoUpdate=!1,Nt.updateMatrix(),i.add(Nt),e.addBoxCollider(-.4,5.5,3.2,17,-40.5,-39.1);const K=25,it=154/K,_t=3.5,Lt=12.1,Dt=Se(it+.04,Lt,2,3.85,7.8,t.weatheredLimestone).geometry,Yt=new Jt(Dt,t.weatheredLimestone,K),lt=new z(.95,Lt+.3,.85),rt=new Jt(lt,t.limestone,K+1),gt=new z(2.6,8.2,4.2),vt=new Jt(gt,t.darkStone,K);for(let W=0;W<K;W++){const ut=-194+(W+.5)*it;u.position.set(4.5,_t,ut),u.rotation.set(0,Math.PI*.5,0),u.scale.set(1,1,1),u.updateMatrix(),Yt.setMatrixAt(W,u.matrix),u.position.set(2.3,_t+4.1,ut),u.rotation.set(0,0,0),u.updateMatrix(),vt.setMatrixAt(W,u.matrix),u.position.set(5.45,_t+Lt*.5,-194+W*it),u.updateMatrix(),rt.setMatrixAt(W,u.matrix)}u.position.set(5.45,_t+Lt*.5,-40),u.rotation.set(0,0,0),u.updateMatrix(),rt.setMatrixAt(K,u.matrix),[Yt,rt,vt].forEach(W=>{W.castShadow=!0,W.receiveShadow=!0,W.instanceMatrix.needsUpdate=!0,W.computeBoundingSphere(),i.add(W)});const q=new R(new z(2.6,.45,155),t.marble);q.position.set(4.65,15.55,-117),q.castShadow=!0,q.receiveShadow=!0,q.matrixAutoUpdate=!1,q.updateMatrix(),i.add(q),e.addWalkable({minX:-51.4,maxX:-32.4,minZ:-194.5,maxZ:-40,priority:2,getHeight:W=>11.4+Math.max(0,Math.min(1,(-32.4-W)/18.6))*11.4}),e.addWalkable({minX:-7.6,maxX:-.2,minZ:-194.5,maxZ:-40,priority:2,getHeight:W=>11.4+Math.max(0,Math.min(1,(W- -7.6)/7.4))*4.05}),e.addFlatWalkable(-.3,4.7,-194.5,-40,15.58,2)}function w1(i,t,e){const s=Math.PI/24,a=x1(.94,1.06,.62,.84),r=[],l=[];for(let pt=0;pt<24;pt++){const Mt=(pt+.5)*s;if(pt>=4&&pt<=6)continue;const Nt=pt===12||pt===18,K=Math.atan2(Math.cos(Mt),Math.sin(Mt));for(let it=0;it<11;it++){const _t=12.8+it*.72,Lt=11.4+it*.56,wt=Me+Math.cos(Mt)*_t,Dt=$n+Math.sin(Mt)*_t;if(Nt)l.push({x:wt,y:Lt-.28,z:Dt,rotY:K}),l.push({x:Me+Math.cos(Mt)*(_t+.36),y:Lt,z:$n+Math.sin(Mt)*(_t+.36),rotY:K});else{const Yt=2*_t*Math.sin(s*.49);r.push({x:wt,y:Lt-.31,z:Dt,rotY:K,scaleX:Yt})}}}const c=new Jt(a,t.limestone,r.length),d=new ge;if(r.forEach((pt,Mt)=>{d.position.set(pt.x,pt.y,pt.z),d.rotation.set(0,pt.rotY,0),d.scale.set(pt.scaleX,1,1),d.updateMatrix(),c.setMatrixAt(Mt,d.matrix)}),c.castShadow=!0,c.receiveShadow=!0,c.instanceMatrix.needsUpdate=!0,c.computeBoundingSphere(),i.add(c),l.length>0){const pt=new z(1.5,.3,.42),Mt=new Jt(pt,t.weatheredLimestone,l.length);l.forEach((Nt,K)=>{d.position.set(Nt.x,Nt.y,Nt.z),d.rotation.set(0,Nt.rotY,0),d.scale.set(1,1,1),d.updateMatrix(),Mt.setMatrixAt(K,d.matrix)}),Mt.castShadow=!0,Mt.receiveShadow=!0,Mt.instanceMatrix.needsUpdate=!0,Mt.computeBoundingSphere(),i.add(Mt)}const h=16,u=20.4,f=Math.PI/h,g=2*u*Math.sin(f*.5)+.12,x=Se(g,9.6,1.4,g*.58,5.8,t.weatheredLimestone),p=[];for(let pt=0;pt<h;pt++){const Mt=(pt+.5)*f;Mt>=.42&&Mt<=.98||p.push(pt)}const m=new Jt(x.geometry,t.weatheredLimestone,p.length),v=new z(g+.2,.45,1.7),w=new Jt(v,t.marble,p.length),_=new z(g*.88,1,1.85),y=new Jt(_,t.darkStone,p.length);p.forEach((pt,Mt)=>{const Nt=(pt+.5)*f,K=Me+Math.cos(Nt)*u,it=$n+Math.sin(Nt)*u,_t=-Nt+Math.PI*.5,Lt=Math.min(8.2,ie(K,it)-.8);d.position.set(K,Lt,it),d.rotation.set(0,_t,0),d.scale.set(1,(17.5-Lt)/9.6,1),d.updateMatrix(),m.setMatrixAt(Mt,d.matrix),d.position.set(K,17.55,it),d.scale.set(1,1,1),d.updateMatrix(),w.setMatrixAt(Mt,d.matrix);const wt=Me+Math.cos(Nt)*18.8,Dt=$n+Math.sin(Nt)*18.8,Yt=Math.min(7.5,Lt-.4),lt=15.2;d.position.set(wt,(Yt+lt)*.5,Dt),d.rotation.set(0,_t,0),d.scale.set(1,lt-Yt,1),d.updateMatrix(),y.setMatrixAt(Mt,d.matrix),e.addCenteredBoxCollider(K,13,it,2.2,10,2.2)}),[m,w,y].forEach(pt=>{pt.castShadow=!0,pt.receiveShadow=!0,pt.instanceMatrix.needsUpdate=!0,pt.computeBoundingSphere(),i.add(pt)});const S=[new k(12.2,8.5),new k(18,8.5),new k(18,14.8),new k(20.5,14.8),new k(20.5,16.8),new k(20,16.4),new k(12.8,10.8),new k(12.2,10.4),new k(12.2,8.5)],E=[{phiStart:Math.PI/3,phiLen:Math.PI/6,segs:12},{phiStart:-Math.PI/2,phiLen:17*Math.PI/24,segs:36}];for(const pt of E){const Mt=new Nn(S,pt.segs,pt.phiStart,pt.phiLen);Mt.computeVertexNormals();const Nt=new R(Mt,t.weatheredLimestone);Nt.position.set(Me,0,$n),Nt.castShadow=!0,Nt.receiveShadow=!0,Nt.matrixAutoUpdate=!1,Nt.updateMatrix(),i.add(Nt)}const M=new Ze;M.moveTo(12.2,8.5),M.lineTo(20.5,8.5),M.lineTo(20.5,16.8),M.lineTo(20,16.4),M.lineTo(12.8,10.8),M.lineTo(12.2,10.4),M.closePath();const T=new ze(M,{depth:.8,bevelEnabled:!1});T.translate(0,0,-.4);for(const pt of[4*s-.025,7*s+.025]){const Mt=new R(T,t.weatheredLimestone);Mt.position.set(Me,0,$n),Mt.rotation.y=-pt,Mt.castShadow=!0,Mt.receiveShadow=!0,Mt.matrixAutoUpdate=!1,Mt.updateMatrix(),i.add(Mt)}const C=[new k(18.6,7.5),new k(20.9,7.5),new k(20.9,17.5),new k(18.6,17.5),new k(18.6,7.5)],N=new Nn(C,6,Math.PI*.5-.54,.16);N.computeVertexNormals();const D=new R(N,t.weatheredLimestone);D.position.set(Me,0,$n),D.castShadow=!0,D.receiveShadow=!0,D.matrixAutoUpdate=!1,D.updateMatrix(),i.add(D);const U=.74,I=Se(8.4,7.6,2.2,5.2,5.6,t.limestone);I.position.set(Me+Math.cos(U)*19,9.8,$n+Math.sin(U)*19),I.rotation.y=-U+Math.PI*.5,i.add(I);const B=en(8.8,2.5,.95,t.marble);B.position.copy(I.position),B.position.y=17.4,B.rotation.copy(I.rotation),i.add(B);for(const pt of[-1,1]){const Mt=-Math.sin(U)*pt*3.55,Nt=Math.cos(U)*pt*3.55;e.addCenteredBoxCollider(I.position.x+Mt,13,I.position.z+Nt,1.6,7,1.8)}const Y=new z(9,1.6,11,4,1,12);Y.translate(-1,9,-23.5);const V=Y.attributes.position;for(let pt=0;pt<V.count;pt++){const Mt=V.getY(pt),Nt=V.getZ(pt);V.setY(pt,Mt>9?ie(-2,Nt)+.03:8)}Y.computeVertexNormals(),Y.computeBoundingSphere();const Q=new R(Y,t.romanPaving);Q.receiveShadow=!0,Q.castShadow=!0,Q.matrixAutoUpdate=!1,Q.updateMatrix(),i.add(Q),e.addFlatWalkable(-5.5,3.5,-29,-18,9.84,1);const G=Me+Math.cos(U)*30,j=$n+Math.sin(U)*30,st=Me+Math.cos(U)*22,Rt=$n+Math.sin(U)*22,dt=Math.min(9.85,ie(G,j)-.06);zi(i,e,{startX:G,startY:dt,startZ:j,endX:st,endY:10.02,endZ:Rt,width:4.6,stepCount:7,material:t.romanPaving,cheeksMaterial:t.limestone,priority:3}),e.addFlatWalkable(-12,-2,-33,-23.5,10.02,2),e.addWalkable({minX:-41,maxX:1,minZ:-40,maxZ:-19,priority:2,getHeight:(pt,Mt)=>{const Nt=pt-Me,K=Mt-$n;if(K<0)return null;const it=Math.hypot(Nt,K);if(it<12.4||it>20.6)return null;const _t=Math.atan2(K,Nt);return _t>=.42&&_t<=.98?null:11.4+Math.max(0,Math.min(1,(it-12.6)/(11*.72)))*(11*.56)}})}function S1(i,t,e){const n=Ui,o=De,s=new R(new z(27,.5,22),t.romanPaving);s.position.set(Me,o-.24,-205.5),s.receiveShadow=!0,s.matrixAutoUpdate=!1,s.updateMatrix(),i.add(s),e.addFlatWalkable(-33,-7,-216,-195,10.02,2);const a=Se(6.6,8,4.2,4.6,6.4,t.limestone);a.position.set(Me,o,n),i.add(a),[-5.5,5.5].forEach(p=>{const m=Se(4.4,8,4.2,2.5,4.8,t.limestone);m.position.set(Me+p,o,n),i.add(m)});const r=[Me-10.2,Me+10.2];for(const p of r){const m=new R(new z(5,11,5),t.limestone);m.position.set(p,o+5.5,n),m.castShadow=!0,m.receiveShadow=!0,m.matrixAutoUpdate=!1,m.updateMatrix(),i.add(m);const v=new R(new z(5.5,.9,5.5),t.weatheredLimestone);v.position.set(p,o+.45,n),v.castShadow=!0,v.receiveShadow=!0,i.add(v);const w=en(5.3,5.3,1,t.marble);w.position.set(p,o+11,n),i.add(w);const _=new R(new z(4.8,.6,4.8),t.weatheredLimestone);_.position.set(p,o+12.25,n),_.castShadow=!0,i.add(_),e.addCenteredBoxCollider(p,o+5.5,n,5.3,11,5.3)}e.addCenteredBoxCollider(Me-3.3,o+4,n,1.8,8,4.4),e.addCenteredBoxCollider(Me+3.3,o+4,n,1.8,8,4.4),e.addCenteredBoxCollider(Me-7.7,o+4,n,1.2,8,4.4),e.addCenteredBoxCollider(Me+7.7,o+4,n,1.2,8,4.4);const l=[];for(const p of[n-2.3,n+2.3])for(const m of[-7.5,-3.2,3.2,7.5])l.push({x:Me+m,y:o+.8,z:p});xn(i,l,"corinthian",7.2,.32,t.marble,e,!1);const c=new z(.95,.85,.95),d=new Jt(c,t.weatheredLimestone,l.length),h=new ge;l.forEach((p,m)=>{h.position.set(p.x,o+.425,p.z),h.rotation.set(0,0,0),h.updateMatrix(),d.setMatrixAt(m,h.matrix)}),d.castShadow=!0,d.receiveShadow=!0,d.instanceMatrix.needsUpdate=!0,d.computeBoundingSphere(),i.add(d);const u=en(15.8,4.8,1.25,t.marble);u.position.set(Me,o+8,n),i.add(u);const f=new R(new z(15.2,2.2,4.1),t.limestone);f.position.set(Me,o+10.35,n),f.castShadow=!0,f.receiveShadow=!0,i.add(f);const g=ti(8.6,4.5,2,t.marble,t.limestone);g.position.set(Me,o+11.45,n),i.add(g);const x=[{x:Me,y:o+10.35,z:n-2.1,w:5.2,h:2,rotY:Math.PI},{x:Me,y:o+10.35,z:n+2.1,w:5.2,h:2,rotY:0},{x:Me-10.2,y:o+7.2,z:n-2.55,w:3.8,h:1.9,rotY:Math.PI},{x:Me+10.2,y:o+7.2,z:n-2.55,w:3.8,h:1.9,rotY:Math.PI},{x:Me-10.2,y:o+7.2,z:n+2.55,w:3.8,h:1.9,rotY:0},{x:Me+10.2,y:o+7.2,z:n+2.55,w:3.8,h:1.9,rotY:0}];for(const p of x){const m=new R(new z(p.w+.36,p.h+.32,.16),t.marble);m.position.set(p.x,p.y,p.z),m.rotation.y=p.rotY,m.castShadow=!0,i.add(m);const v=new R(new tn(p.w,p.h),t.gladiatorRelief),w=p.rotY===0?.09:-.09;v.position.set(p.x,p.y,p.z+w),v.rotation.y=p.rotY,v.receiveShadow=!0,i.add(v)}}function y1(i,t,e){const n=[{x:Me-11.4,y:De+12.5,z:Ui-1.8,rotY:.1,phase:0},{x:Me-9,y:De+12.5,z:Ui-1.8,rotY:-.1,phase:1.2},{x:Me+9,y:De+12.5,z:Ui-1.8,rotY:.1,phase:2.3},{x:Me+11.4,y:De+12.5,z:Ui-1.8,rotY:-.1,phase:3.5},{x:-32.4,y:12,z:-168,rotY:Math.PI*.5,phase:.7},{x:-32.4,y:12,z:-118,rotY:Math.PI*.5,phase:1.9},{x:-32.4,y:12,z:-68,rotY:Math.PI*.5,phase:2.8},{x:-7.6,y:12,z:-168,rotY:-Math.PI*.5,phase:1.1},{x:-7.6,y:12,z:-118,rotY:-Math.PI*.5,phase:2.4},{x:-7.6,y:12,z:-68,rotY:-Math.PI*.5,phase:3.9}],o=new de(.045,.055,4.4,8),s=new de(.035,.035,1.35,8);s.rotateZ(Math.PI*.5);const a=new oc(.16,0),r=new Jt(o,t.agedBronze,n.length),l=new Jt(s,t.goldTrim,n.length),c=new Jt(a,t.goldTrim,n.length),d=new ge,h=[0,1].map(()=>{const x=new tn(1.05,2.1,4,8);return x.translate(0,-1.05,0),x}),u=h.map(x=>new Float32Array(x.attributes.position.array)),f=[];n.forEach((x,p)=>{d.position.set(x.x,x.y+2.2,x.z),d.rotation.set(0,x.rotY,0),d.updateMatrix(),r.setMatrixAt(p,d.matrix),d.position.set(x.x,x.y+4.05,x.z),d.updateMatrix(),l.setMatrixAt(p,d.matrix),d.position.set(x.x,x.y+4.5,x.z),d.updateMatrix(),c.setMatrixAt(p,d.matrix);const m=new R(h[p%2],t.crimsonBanner);m.position.set(x.x,x.y+4.02,x.z),m.rotation.y=x.rotY,m.castShadow=!0,i.add(m),f.push({mesh:m,phase:x.phase,baseRotY:x.rotY});const v=new R(new z(1.08,.1,.06),t.goldTrim);v.position.set(0,-2.08,0),m.add(v)}),[r,l,c].forEach(x=>{x.castShadow=!0,x.instanceMatrix.needsUpdate=!0,x.computeBoundingSphere(),i.add(x)}),e.addUpdatable({update(x){for(let p=0;p<h.length;p++){const m=h[p],v=m.attributes.position,w=u[p],_=p*1.9;for(let y=0;y<v.count;y++){const S=w[y*3],E=w[y*3+1],M=Math.min(1,Math.abs(E)/2.1),T=Math.sin(x*3.1+E*2.4+S*1.8+_)*.14*M+Math.cos(x*4.6+E*3.2+_)*.05*M;v.setZ(y,w[y*3+2]+T)}v.needsUpdate=!0,m.computeVertexNormals()}for(let p=0;p<f.length;p++){const m=f[p];m.mesh.rotation.x=Math.sin(x*2.1+m.phase)*.06+.04,m.mesh.rotation.y=m.baseRotY+Math.cos(x*1.6+m.phase)*.08}}});const g=[new F(Me-3.6,De,Ui-3.2),new F(Me+3.6,De,Ui-3.2),new F(Me-3.6,De,Ui+3.2),new F(Me+3.6,De,Ui+3.2),new F(-10.5,De,-34),new F(-4.2,De,-25.2)];for(const x of g)Be(x,1.15,t,e,i)}function b1(i,t){const e=new be;e.name="KibyraStadium";const n=So();return v1(e,n,t),_1(e,n,t),M1(e,n,t),w1(e,n,t),S1(e,n,t),y1(e,n,t),t.landmarkPins.stadium=new F(-20,26,-110),i.add(e),e}let Ta=null;function E1(){if(Ta)return Ta;const i=document.createElement("canvas");i.width=768,i.height=256;const t=i.getContext("2d");if(!t)throw new Error("2D canvas context unavailable");t.fillStyle="#ede3d1",t.fillRect(0,0,i.width,i.height),t.strokeStyle="#9e8b6f",t.lineWidth=10,t.strokeRect(14,14,i.width-28,i.height-28),t.strokeStyle="#c4b193",t.lineWidth=3,t.strokeRect(26,26,i.width-52,i.height-52),t.fillStyle="#4e3f2c",t.textAlign="center",t.textBaseline="middle",t.font="bold 34px Georgia, serif",t.fillText("IMP · CAESARI · DIVI · TRAIANI · FIL",i.width/2,86),t.font="bold 30px Georgia, serif",t.fillText("HADRIANO · AVG · CIBYRA · DEDICAVIT",i.width/2,138),t.font="600 22px Georgia, serif",t.fillStyle="#6f5c43",t.fillText("S · P · Q · R  ·  CIVITAS · GLADIATORVM",i.width/2,188);const e=new ed(i);return e.colorSpace=Gn,e.anisotropy=4,e.needsUpdate=!0,Ta=new Ue({map:e,roughness:.55,metalness:.04}),Ta}function T1(i,t,e){const s=ie(105,10),a=new be;a.position.set(105,s,10),a.rotation.y=Math.PI*.5,i.add(a);const r=Se(6.6,9,3.6,5.2,7.5,t.limestone);r.position.set(0,0,0),a.add(r);for(const E of[-1,1]){const M=Se(4.2,9,3.4,2.8,5.3,t.limestone);M.position.set(E*5.4,0,0),a.add(M);const T=new R(new z(.95,9.3,3.55),t.limestone);T.position.set(E*7.95,4.35,0),T.castShadow=!0,T.receiveShadow=!0,a.add(T)}const l=[-7.55,-3.3,3.3,7.55],c=[1.55,1.4,1.4,1.55];l.forEach((E,M)=>{const T=c[M],C=new R(new z(T+.35,2.8,4.1),t.weatheredLimestone);C.position.set(E,-1.2,0),C.receiveShadow=!0,a.add(C);for(const D of[-2.25,2.25]){const U=new R(new z(1.22,1.5,1.22),t.weatheredLimestone);U.position.set(E,.7,D),U.castShadow=!0,U.receiveShadow=!0,a.add(U);const I=new R(new z(1.36,.2,1.36),t.marble);I.position.set(E,1.52,D),I.castShadow=!0,a.add(I)}const N=new R(new z(T+.18,.28,3.8),t.marble);N.position.set(E,3.9,0),a.add(N)});const d=[];for(const E of[105-2.25,105+2.25])for(const M of l)d.push({x:E,y:s+1.62,z:10-M});xn(i,d,"corinthian",7.38,.34,t.marble,e,!1);const h=en(17.2,4.2,1.32,t.marble);h.position.set(0,9,0),a.add(h);const u=new z(1.35,1.34,.95),f=new Jt(u,t.marble,8),g=new ge;let x=0;for(const E of[-2.25,2.25])for(const M of l)g.position.set(M,9.67,E),g.rotation.set(0,0,0),g.updateMatrix(),f.setMatrixAt(x++,g.matrix);f.castShadow=!0,f.receiveShadow=!0,f.instanceMatrix.needsUpdate=!0,f.computeBoundingSphere(),a.add(f);const p=new R(new z(16.6,2.6,3.7),t.limestone);p.position.set(0,11.6,0),p.castShadow=!0,p.receiveShadow=!0,a.add(p);const m=new R(new z(17.4,.45,4.35),t.marble);m.position.set(0,13.05,0),m.castShadow=!0,a.add(m);const v=E1(),w=new mi(.56,.085,10,24),_=new z(.14,.24,.04),y=new z(.52,.72,.24);for(const E of[-1,1]){const M=E*1.88,T=E===1?0:Math.PI,C=new R(new z(5.6,1.9,.14),t.marble);C.position.set(0,11.6,M),a.add(C);const N=new R(new tn(5.2,1.65),v);N.position.set(0,11.6,M+E*.08),N.rotation.y=T,a.add(N);const D=new be;D.position.set(0,8.22,M+E*.06);const U=new R(w,t.agedBronze);D.add(U);for(let Y=0;Y<14;Y++){const V=Y/14*Math.PI*2,Q=new R(_,t.goldTrim);Q.position.set(Math.cos(V)*.58,Math.sin(V)*.58,.03*E),Q.rotation.z=V+.4,D.add(Q)}const I=new R(new de(.24,.24,.08,16),t.goldTrim);I.rotation.x=Math.PI*.5,D.add(I),a.add(D);const B=new R(y,t.marble);B.position.set(0,7.55,M),a.add(B);for(const Y of[-1,1]){const V=new R(y,t.marble);V.scale.set(.8,.78,1),V.position.set(Y*5.4,5.35,M),a.add(V)}}for(const E of[105-3.6,105+3.6])for(const M of[10-3.3,10+3.3])Be(new F(E,ie(E,M),M),1.15,t,e,i);const S=[[1.55,3.25],[5.95,7.45],[12.55,14.05],[16.75,18.45]];for(const[E,M]of S)e.addBoxCollider(105-2.8,105+2.8,s-.5,s+12.5,E,M)}function A1(i,t,e){const s=ie(132,-10),r=s+1.65,l=new R(new z(11,2.6,14.2),t.weatheredLimestone);l.position.set(132,s-.85,-10);const c=new R(new z(10.3,.65,13.4),t.weatheredLimestone);c.position.set(132,s+.72,-10);const d=new R(new z(9.6,.62,12.6),t.limestone);d.position.set(132,s+1.34,-10),[l,c,d].forEach(G=>{G.castShadow=!0,G.receiveShadow=!0,G.matrixAutoUpdate=!1,G.updateMatrix(),i.add(G)});const h=-.3,u=Math.min(s+.25,ie(132,h)-.08);zi(i,e,{startX:132,startY:u,startZ:h,endX:132,endY:r+.02,endZ:-3.8,width:5.6,stepCount:8,material:t.limestone,cheeksMaterial:t.weatheredLimestone,priority:3});const g=[132-3.6,132-1.2,132+1.2,132+3.6].map(G=>({x:G,y:r,z:-4.6}));xn(i,g,"ionic",5.4,.3,t.marble,e,!0);const x=5.4,p=r+x*.5,m=new R(new z(.75,x,8.2),t.limestone);m.position.set(132-3.8,p,-11.9);const v=new R(new z(.75,x,8.2),t.limestone);v.position.set(132+3.8,p,-11.9);const w=new R(new z(8.35,x,.8),t.limestone);w.position.set(132,p,-15.7);const _=new R(new z(2.65,x,.75),t.limestone);_.position.set(132-2.65,p,-8.1);const y=new R(new z(2.65,x,.75),t.limestone);y.position.set(132+2.65,p,-8.1);const S=new R(new z(2.7,1.6,.75),t.limestone);S.position.set(132,r+4.6,-8.1),[m,v,w,_,y,S].forEach(G=>{G.castShadow=!0,G.receiveShadow=!0,G.matrixAutoUpdate=!1,G.updateMatrix(),i.add(G)});const E=new z(.32,3.8,.95),M=new R(E,t.marble);M.position.set(132-1.25,r+1.9,-8.08);const T=new R(E,t.marble);T.position.set(132+1.25,r+1.9,-8.08);const C=new R(new z(3.2,.45,1.05),t.marble);C.position.set(132,r+3.95,-8.05);const N=new R(new z(3.55,.25,1.22),t.polishedMarble);N.position.set(132,r+4.28,-8),[M,T,C,N].forEach(G=>{G.castShadow=!0,G.receiveShadow=!0,i.add(G)});const D=new R(new z(6.6,x-.3,.3),t.darkStone);D.position.set(132,p,-15.2),i.add(D),Pd(132,r,-13,0,t,i);const U=en(9,12.2,.95,t.marble);U.position.set(132,r+x,-10.1),i.add(U);const I=ti(9.4,.9,2.15,t.marble,t.limestone);I.position.set(132,r+x+.95,-4.45),i.add(I);const B=ti(9.4,.9,2.15,t.marble,t.limestone);B.position.set(132,r+x+.95,-15.75),i.add(B);const Y=Math.atan2(2.15,4.7),V=Math.hypot(4.7,2.15)+.35,Q=12.4;for(const G of[-1,1]){const j=new R(new z(V,.26,Q),t.terracotta);j.position.set(132+G*2.38,r+x+2.02,-10.1),j.rotation.z=-G*Y,j.castShadow=!0,j.receiveShadow=!0,i.add(j)}for(const G of[132-3.6,132+3.6])Be(new F(G,ie(G,-.2),-.2),.95,t,e,i);e.addFlatWalkable(132-4.4,132+4.4,-15.2,-3.7,r+.02,2),e.addBoxCollider(132-4.3,132-3.3,s,r+x,-16.1,-7.8),e.addBoxCollider(132+3.3,132+4.3,s,r+x,-16.1,-7.8),e.addBoxCollider(132-4.2,132+4.2,s,r+x,-16.2,-15.1),e.addBoxCollider(132-4.2,132-1.3,s,r+x,-8.5,-7.7),e.addBoxCollider(132+1.3,132+4.2,s,r+x,-8.5,-7.7)}function C1(i,t,e){const s=ie(122,25),a=new R(new z(18.6,2.4,4.8),t.weatheredLimestone);a.position.set(122,s-.8,25-.3);const r=new R(new z(17.8,.45,3.8),t.limestone);r.position.set(122,s+.62,25+.05),[a,r].forEach(p=>{p.castShadow=!0,p.receiveShadow=!0,p.matrixAutoUpdate=!1,p.updateMatrix(),i.add(p)});const l=s+.84,c=4.4,d=new R(new z(17.2,c,1.5),t.limestone);d.position.set(122,l+c*.5,25+.55),d.castShadow=!0,d.receiveShadow=!0,d.matrixAutoUpdate=!1,d.updateMatrix(),i.add(d);const h=en(17.8,1.9,.85,t.marble);h.position.set(122,l+c,25+.55),i.add(h);const u=ti(7.4,1.85,1.45,t.marble,t.limestone);u.position.set(122,l+c+.85,25+.55),i.add(u);const g=[122-7.8,122-2.6,122+2.6,122+7.8].map(p=>({x:p,y:l,z:25-.35}));xn(i,g,"corinthian",c,.28,t.marble,e,!0);const x=[122-5.2,122,122+5.2];for(const p of x){const m=new R(new z(4.5,2.4,.16),t.marble);m.position.set(p,l+2.25,25-.22),m.castShadow=!0,i.add(m);const v=new R(new tn(4.2,2.1),t.gladiatorRelief);v.position.set(p,l+2.25,25-.31),v.rotation.y=Math.PI,v.receiveShadow=!0,i.add(v)}for(const p of[122-8.9,122+8.9])Be(new F(p,ie(p,25-2.1),25-2.1),1.05,t,e,i);e.addFlatWalkable(122-8.8,122+8.8,25-2.3,25-.5,l+.02,2),e.addBoxCollider(122-8.7,122+8.7,s-.4,l+c+1,25-.25,25+1.35)}function yh(i,t,e,n,o,s){const a=ie(i,t),r=new be;r.position.set(i,a,t),r.rotation.y=e,s.add(r);const l=new R(new z(6.4,2.6,6.2),n.weatheredLimestone);l.position.y=-1.05,l.receiveShadow=!0,l.castShadow=!0,r.add(l);const c=.25,d=3.2,h=Se(5.6,d,.85,2.3,2.8,n.limestone);h.position.set(0,c,2.2),r.add(h);const u=new z(.8,d,4.6),f=new R(u,n.weatheredLimestone);f.position.set(-2.4,c+d*.5,-.3);const g=new R(u,n.weatheredLimestone);g.position.set(2.4,c+d*.5,-.3);const x=new R(new z(5.6,d,.8),n.weatheredLimestone);x.position.set(0,c+d*.5,-2.5),[f,g,x].forEach(y=>{y.castShadow=!0,y.receiveShadow=!0,r.add(y)});const p=new R(new z(6,.35,5.6),n.marble);p.position.set(0,c+d+.15,-.15),p.castShadow=!0,r.add(p);const m=new de(2.85,2.85,5.3,18,1,!1,0,Math.PI);m.rotateZ(Math.PI*.5),m.rotateY(Math.PI*.5);const v=new R(m,n.weatheredLimestone);v.position.set(0,c+d+.25,-.15),v.castShadow=!0,v.receiveShadow=!0,r.add(v);const w=new R(new z(3.8,d-.3,.3),n.darkStone);w.position.set(0,c+d*.5,-1.95),r.add(w);const _=new R(new z(2.4,.95,1.15),n.marble);_.position.set(0,c+.48,-1.1),_.receiveShadow=!0,r.add(_),o.addCenteredBoxCollider(i,a+2.2,t,6,5,5.6)}function P1(i,t,e){const n=[{x:114.5,z:-5.5,yaw:.08},{x:119.2,z:-11.5,yaw:-.18},{x:143.5,z:-4.8,yaw:.12},{x:148.5,z:-10.2,yaw:-.24},{x:154.5,z:-5.2,yaw:.35},{x:112.4,z:29.2,yaw:.22},{x:119,z:33.4,yaw:-.06},{x:136.5,z:23.2,yaw:.15},{x:142.8,z:31.2,yaw:-.25},{x:152,z:24.2,yaw:.1}],o=new z(3.8,1,2.5),s=new Jt(o,t.weatheredLimestone,n.length),a=new ge;n.forEach((r,l)=>{const d=ie(r.x,r.z)+.16;a.position.set(r.x,d-.5,r.z),a.rotation.set(0,r.yaw,0),a.updateMatrix(),s.setMatrixAt(l,a.matrix),Pd(r.x,d,r.z,r.yaw,t,i,e)}),s.castShadow=!0,s.receiveShadow=!0,s.instanceMatrix.needsUpdate=!0,s.computeBoundingSphere(),i.add(s),yh(150.5,-14.2,0,t,e,i),yh(151.5,32.8,Math.PI,t,e,i)}function R1(i,t){const e=new be;e.name="KibyraNecropolis";const n=So();return T1(e,n,t),A1(e,n,t),C1(e,n,t),P1(e,n,t),t.landmarkPins.necropolis=new F(122,12,10),i.add(e),e}const He=-22,ce=68,Gt=15;function ko(i,t=48){const e=new Nn(i,t,Math.PI,Math.PI);return e.computeVertexNormals(),e}function I1(i,t){const e=t*.82,n=t*.24,o=new z(1,e,i*.86);o.translate(0,-t*.5+e*.5,0);const s=new z(1,n,i);return s.translate(0,-n*.5+.02,-i*.04),ln([o.toNonIndexed(),s.toNonIndexed()])??new z(1,t,i)}function L1(i,t,e,n){const o=-11.3-He,s=24.8,a=new Ze;a.moveTo(0,s),a.lineTo(i,s),a.lineTo(o,s),a.lineTo(o,0),a.lineTo(o,-s),a.lineTo(i,-s),a.lineTo(0,-s),a.lineTo(0,-i),a.absarc(0,0,i,-Math.PI/2,Math.PI/2,!1),a.closePath();const r=new ze(a,{depth:n,bevelEnabled:!1,curveSegments:32});r.rotateX(-Math.PI/2);const l=r.attributes.position;for(let c=0;c<l.count;c++){const d=l.getX(c),h=l.getY(c),u=l.getZ(c),f=Math.abs(u),g=d<i?Math.sqrt(Math.max(0,i*i-d*d)):0,x=Math.max(0,Math.min(1,(f-g)/(s-g))),p=t-x*(t-e);l.setY(c,p+h)}return r.computeVertexNormals(),r.computeBoundingSphere(),r}function D1(i,t){const e=new be;e.name="KibyraOdeion";const n=So(),o=new ge;n.medusaMosaic.polygonOffset=!0,n.medusaMosaic.polygonOffsetFactor=-2,n.medusaMosaic.polygonOffsetUnits=-2;const s=Ct=>{Ct.matrixAutoUpdate=!1,Ct.updateMatrix()},a=ko([new k(25.5,Gt-3.5),new k(25.5,Gt+.03),new k(23.2,Gt+.03),new k(23.2,Gt-3.5),new k(25.5,Gt-3.5)],48),r=new R(a,n.weatheredLimestone);r.position.set(He,0,ce),r.receiveShadow=!0,r.castShadow=!0,s(r),e.add(r);const l=new R(new z(6,3.23,29.2),n.limestone);l.position.set(-9.1,Gt-1.585,ce),l.receiveShadow=!0,l.castShadow=!0,s(l),e.add(l);const c=new R(new z(5.8,.05,28.4),n.marble);c.position.set(-9.1,Gt+.015,ce),c.receiveShadow=!0,s(c),e.add(c),[-1,1].forEach(Ct=>{const Ut=new R(new z(11.4,3.23,16.5),n.weatheredLimestone);Ut.position.set(-16.9,Gt-1.585,ce+Ct*16.8),Ut.receiveShadow=!0,s(Ut),e.add(Ut)});const d=new R(new de(8.7,8.7,.55,48),n.marble);d.position.set(He,Gt-.26,ce),d.receiveShadow=!0,s(d),e.add(d);const h=new R(new z(10.8,.55,21.8),n.marble);h.position.set(-16.8,Gt-.26,ce),h.receiveShadow=!0,s(h),e.add(h);const u=new R(new z(6.4,2.32,28),n.limestone);u.position.set(-1,14.96-.08-1.16,ce),u.receiveShadow=!0,u.castShadow=!0,s(u),e.add(u);const f=new R(new z(6.4,.08,28),n.romanPaving);f.position.set(-1,14.96-.04,ce),f.receiveShadow=!0,s(f),e.add(f),t.addFlatWalkable(-4.2,2.2,54,82,14.98,2),zi(e,t,{startX:-1.5,startY:14.95,startZ:ce,endX:-7.2,endY:15.05,endZ:ce,width:18,stepCount:6,material:n.limestone,cheeksMaterial:n.weatheredLimestone,priority:1});const g=[];for(let Ct=0;Ct<9;Ct++)g.push({x:-7.5,y:Gt+.03,z:ce+(Ct-4)*3.25});g.push({x:-9.6,y:Gt+.03,z:ce-13}),g.push({x:-9.6,y:Gt+.03,z:ce+13}),xn(e,g,"corinthian",5.7,.35,n.marble,t,!0);const x=new z(.45,5.7,.65),p=[55,57.5,62.6,73.4,78.5,81],m=new Jt(x,n.marble,p.length);p.forEach((Ct,Ut)=>{o.position.set(-11.15,Gt+2.88,Ct),o.rotation.set(0,0,0),o.scale.set(1,1,1),o.updateMatrix(),m.setMatrixAt(Ut,o.matrix)}),m.instanceMatrix.needsUpdate=!0,m.computeBoundingSphere(),m.castShadow=!0,m.receiveShadow=!0,e.add(m);const v=en(28.4,1.35,1.05,n.limestone);v.position.set(-7.5,Gt+5.73,ce),v.rotation.y=Math.PI/2,s(v),e.add(v);const w=ti(28.8,1.3,1.48,n.marble,n.limestone);w.position.set(-7.5,Gt+6.78,ce),w.rotation.y=Math.PI/2,s(w),e.add(w);const _=new Ze;_.moveTo(-15,0),_.lineTo(-14.6,0),_.lineTo(0,1.44),_.lineTo(14.6,0),_.lineTo(15,0),_.lineTo(0,1.65),_.closePath();const y=new ze(_,{depth:5.1,bevelEnabled:!1});y.rotateY(Math.PI/2);const S=new R(y,n.terracotta);S.position.set(-12,Gt+6.78,ce),S.castShadow=!0,S.receiveShadow=!0,s(S),e.add(S),Be(new F(-6.6,Gt+.04,ce-9.8),1,n,t,e),Be(new F(-6.6,Gt+.04,ce+9.8),1,n,t,e);const E=12.5,M=-11.8,T=Se(7.6,E,1.2,6.2,10.9,n.marble);T.position.set(M,Gt,ce),T.rotation.y=Math.PI/2,s(T),e.add(T),[-8.3,8.3].forEach(Ct=>{const Ut=Se(4.2,E,1.2,3.2,4.6,n.limestone);Ut.position.set(M,Gt,ce+Ct),Ut.rotation.y=Math.PI/2,s(Ut),e.add(Ut);const ae=ti(3.8,.55,.9,n.polishedMarble,n.porphyryMarble);ae.position.set(M+.4,Gt+4.85,ce+Ct),ae.rotation.y=Math.PI/2,s(ae),e.add(ae)}),[-5,5].forEach(Ct=>{const Ut=new R(new z(1.2,E,2.4),n.limestone);Ut.position.set(M,Gt+E*.5,ce+Ct),Ut.castShadow=!0,Ut.receiveShadow=!0,s(Ut),e.add(Ut)}),[-17.5,17.5].forEach(Ct=>{const Ut=new R(new z(1.2,6.2,13.8),n.limestone);Ut.position.set(M,Gt+3.1,ce+Ct),Ut.castShadow=!0,Ut.receiveShadow=!0,s(Ut),e.add(Ut),[-3.45,3.45].forEach(ae=>{const me=Se(6.9,6.3,1.15,2.8,4.4,n.limestone);me.position.set(M,Gt+6.2,ce+Ct+ae),me.rotation.y=Math.PI/2,s(me),e.add(me)})});const C=new Ze;C.moveTo(-24.8,0),C.lineTo(24.8,0),C.lineTo(0,3.4),C.closePath();const N=new ze(C,{depth:1.2,bevelEnabled:!1});N.rotateY(Math.PI/2);const D=new R(N,n.limestone);D.position.set(M-.6,Gt+E,ce),D.castShadow=!0,D.receiveShadow=!0,s(D),e.add(D),[-5,5].forEach(Ct=>{const Ut=Se(5.8,5.6,1.1,3,4.2,n.limestone);Ut.position.set(-15.2,Gt,ce+Ct),Ut.castShadow=!0,Ut.receiveShadow=!0,s(Ut),e.add(Ut)}),[-10.7,10.7].forEach(Ct=>{const Ut=new R(new z(6.6,5.8,.9),n.limestone);Ut.position.set(-15.3,Gt+2.9,ce+Ct),Ut.castShadow=!0,Ut.receiveShadow=!0,s(Ut),e.add(Ut)}),[-8.3,8.3].forEach(Ct=>{const Ut=Se(4.8,5.8,1,3.3,4.6,n.marble);Ut.position.set(-18.2,Gt,ce+Ct),Ut.rotation.y=Math.PI/2,s(Ut),e.add(Ut);const ae=new R(new z(6.4,.55,5.2),n.limestone);ae.position.set(-15.3,Gt+5.75,ce+Ct),ae.castShadow=!0,ae.receiveShadow=!0,s(ae),e.add(ae)});const U=new R(new z(2.6,.65,9.6),n.marble);U.position.set(-13.4,Gt+11.4,ce),U.castShadow=!0,U.receiveShadow=!0,s(U),e.add(U);const I=24,B=8.5,Y=23.5,V=15.8,Q=25.5,G=(Y-B)/(I-1),j=(Q-V)/(I-1),st=24,Rt=Math.PI/st,dt=I1(G+.14,j+.08),pt=new Jt(dt,n.marble,I*st);let Mt=0;for(let Ct=0;Ct<I;Ct++){const Ut=B+Ct*G,ae=V+Ct*j,me=2*Ut*Math.sin(Rt*.5)+.14;for(let ve=0;ve<st;ve++){const Mn=Math.PI*.5+(ve+.5)*Rt,Wn=He+Math.cos(Mn)*Ut,ei=ce+Math.sin(Mn)*Ut;o.position.set(Wn,ae,ei),o.rotation.set(0,-Mn+Math.PI*.5,0),o.scale.set(me,1,1),o.updateMatrix(),pt.setMatrixAt(Mt++,o.matrix)}}pt.instanceMatrix.needsUpdate=!0,pt.computeBoundingSphere(),pt.castShadow=!0,pt.receiveShadow=!0,e.add(pt);const Nt=5,K=new z(1.15,j*.55+.08,G*.52),it=new Jt(K,n.weatheredLimestone,I*Nt*2);let _t=0;for(let Ct=0;Ct<Nt;Ct++){const Ut=Math.PI*.5+(Ct+.5)/Nt*Math.PI;for(let ae=0;ae<I;ae++){const me=B+ae*G,ve=V+ae*j;for(let Mn=0;Mn<2;Mn++){const Wn=me+(Mn-.25)*G*.5,ei=ve+(Mn-.25)*j*.5+.03;o.position.set(He+Math.cos(Ut)*Wn,ei,ce+Math.sin(Ut)*Wn),o.rotation.set(0,-Ut+Math.PI*.5,0),o.scale.set(1,1,1),o.updateMatrix(),it.setMatrixAt(_t++,o.matrix)}}}it.instanceMatrix.needsUpdate=!0,it.computeBoundingSphere(),it.castShadow=!0,it.receiveShadow=!0,e.add(it);const Lt=ko([new k(24,Gt),new k(24,Q-.2),new k(8.35,V-.3),new k(8.35,Gt),new k(24,Gt)],48),wt=new R(Lt,n.weatheredLimestone);wt.position.set(He,0,ce),wt.receiveShadow=!0,s(wt),e.add(wt),[-1,1].forEach(Ct=>{const Ut=new Ze;Ut.moveTo(10.6,0),Ut.lineTo(24.4,0),Ut.lineTo(24.4,12.5),Ut.lineTo(10.6,5.8),Ut.closePath();const ae=new ze(Ut,{depth:1.1,bevelEnabled:!1});ae.translate(0,0,-.55),ae.rotateY(Ct>0?-Math.PI/2:Math.PI/2);const me=new R(ae,n.limestone);me.position.set(He,Gt,ce),me.castShadow=!0,me.receiveShadow=!0,s(me),e.add(me)});const Dt=ko([new k(24.95,Gt),new k(24.95,Gt+7.8),new k(23.75,Gt+7.8),new k(23.75,Gt),new k(24.95,Gt)],48),Yt=new R(Dt,n.limestone);Yt.position.set(He,0,ce),Yt.castShadow=!0,Yt.receiveShadow=!0,s(Yt),e.add(Yt);const lt=12,rt=Math.PI/lt,gt=2*24.35*Math.sin(rt*.5)+.35;for(let Ct=0;Ct<lt;Ct++){const Ut=Math.PI*.5+(Ct+.5)*rt,ae=He+Math.cos(Ut)*24.35,me=ce+Math.sin(Ut)*24.35,ve=Se(gt,4.7,1.15,3.1,3.85,n.limestone);ve.position.set(ae,Gt+7.8,me),ve.rotation.y=-Ut+Math.PI*.5,s(ve),e.add(ve)}const vt=new z(.75,E+.2,.75),q=lt+1+4,W=new Jt(vt,n.weatheredLimestone,q);let ut=0;for(let Ct=0;Ct<=lt;Ct++){const Ut=Math.PI*.5+Ct*rt;o.position.set(He+Math.cos(Ut)*25.05,Gt+E*.5,ce+Math.sin(Ut)*25.05),o.rotation.set(0,-Ut,0),o.scale.set(1,1,1),o.updateMatrix(),W.setMatrixAt(ut++,o.matrix)}[-1,1].forEach(Ct=>{[-17.2,-12.2].forEach(Ut=>{o.position.set(Ut,Gt+E*.5,ce+Ct*24.6),o.rotation.set(0,0,0),o.scale.set(1,1,1),o.updateMatrix(),W.setMatrixAt(ut++,o.matrix)})}),W.instanceMatrix.needsUpdate=!0,W.computeBoundingSphere(),W.castShadow=!0,W.receiveShadow=!0,e.add(W),[-1,1].forEach(Ct=>{const Ut=new R(new z(10.6,7.8,1.2),n.limestone);Ut.position.set(-16.9,Gt+3.9,ce+Ct*24.35),Ut.castShadow=!0,Ut.receiveShadow=!0,s(Ut),e.add(Ut),[-19.5,-14.3].forEach(me=>{const ve=Se(5.3,4.7,1.15,2.7,3.85,n.limestone);ve.position.set(me,Gt+7.8,ce+Ct*24.35),s(ve),e.add(ve)});const ae=new R(new z(11.2,.65,1.85),n.marble);ae.position.set(-16.9,Gt+E+.3,ce+Ct*24.35),ae.castShadow=!0,ae.receiveShadow=!0,s(ae),e.add(ae)});const ot=ko([new k(25.4,Gt+E),new k(25.4,Gt+E+.65),new k(23.5,Gt+E+.65),new k(23.5,Gt+E),new k(25.4,Gt+E)],48),$=new R(ot,n.marble);$.position.set(He,0,ce),$.castShadow=!0,$.receiveShadow=!0,s($),e.add($);const P=8.5,bt=Gt+E+.35,Pt=Gt+15.85,L=ko([new k(25.6,bt-.1),new k(25.6,bt+.38),new k(P,Pt+.38),new k(P,Pt),new k(25.6,bt-.1)],48),b=new R(L,n.terracotta);b.position.set(He,0,ce),b.castShadow=!0,b.receiveShadow=!0,s(b),e.add(b);const O=L1(P,Pt,bt,.38),H=new R(O,n.terracotta);H.position.set(He,0,ce),H.castShadow=!0,H.receiveShadow=!0,s(H),e.add(H);const J=24.4-P,Tt=Math.hypot(J,Pt-bt)+.6,St=Math.atan2(Pt-bt,J),ct=new z(Tt,.45,.38),ht=24,nt=new Jt(ct,n.darkWood,ht);for(let Ct=0;Ct<ht;Ct++){const Ut=Math.PI*.5+(Ct+.5)/ht*Math.PI,ae=(P+24.4)*.5,me=(Pt+bt)*.5-.22;o.position.set(He+Math.cos(Ut)*ae,me,ce+Math.sin(Ut)*ae),o.rotation.set(0,-Ut,St),o.scale.set(1,1,1),o.updateMatrix(),nt.setMatrixAt(Ct,o.matrix)}nt.instanceMatrix.needsUpdate=!0,nt.computeBoundingSphere(),nt.castShadow=!0,nt.receiveShadow=!0,e.add(nt);const xt=new z(10.6,.42,.36),ft=[46,50,54,58,78,82,86,90],yt=new Jt(xt,n.darkWood,ft.length);ft.forEach((Ct,Ut)=>{const ae=Math.abs(Ct-ce),me=Math.max(0,Math.min(1,(ae-P*.5)/(24.8-P*.5))),ve=Pt-me*(Pt-bt)-.24;o.position.set(-16.9,ve,Ct),o.rotation.set(0,0,0),o.scale.set(1,1,1),o.updateMatrix(),yt.setMatrixAt(Ut,o.matrix)}),yt.instanceMatrix.needsUpdate=!0,yt.computeBoundingSphere(),yt.castShadow=!0,e.add(yt),[12.5,16.8,21].forEach(Ct=>{const Ut=(Ct-P)/(25.6-P),ae=Pt-Ut*(Pt-bt)-.22,me=ko([new k(Ct+.2,ae-.26),new k(Ct+.2,ae+.14),new k(Ct-.2,ae+.14),new k(Ct-.2,ae-.26),new k(Ct+.2,ae-.26)],48),ve=new R(me,n.darkWood);ve.position.set(He,0,ce),ve.castShadow=!0,s(ve),e.add(ve)});const Bt=new R(new mi(P,.36,10,16),n.darkWood);Bt.rotation.x=Math.PI/2,Bt.position.set(He,Pt+.12,ce),Bt.castShadow=!0,s(Bt),e.add(Bt);const Ft=new R(new mi(P-.22,.1,8,16),n.agedBronze);Ft.rotation.x=Math.PI/2,Ft.position.set(He,Pt+.06,ce),s(Ft),e.add(Ft);const Vt=new jn(5.5,64);Vt.rotateX(-Math.PI/2),Vt.rotateY(-Math.PI/2);const Z=new R(Vt,n.medusaMosaic);Z.position.set(He,Gt+.04,ce),Z.receiveShadow=!0,s(Z),e.add(Z);const It=new Jn(5.5,5.98,64);It.rotateX(-Math.PI/2);const mt=new R(It,n.porphyryMarble);mt.position.set(He,Gt+.03,ce),mt.receiveShadow=!0,s(mt),e.add(mt);const Ot=[[.38,Math.PI*.5-.34],[Math.PI*.5+.34,Math.PI*1.5-.34],[Math.PI*1.5+.34,Math.PI*2-.38]],Wt=[new k(5.96,Gt+.01),new k(5.96,Gt+.19),new k(5.68,Gt+.21),new k(5.64,Gt+.01),new k(5.96,Gt+.01)];Ot.forEach(([Ct,Ut])=>{const ae=Ut-Ct,me=new Nn(Wt,24,Ct,ae);me.computeVertexNormals();const ve=new R(me,n.polishedMarble);ve.rotation.y=Math.PI*.5,ve.position.set(He,0,ce),ve.castShadow=!0,ve.receiveShadow=!0,s(ve),e.add(ve)}),[[-15.2,-5],[-15.2,5],[-26.8,-5.8],[-26.8,5.8]].forEach(([Ct,Ut])=>{Be(new F(Ct,Gt+.02,ce+Ut),.95,n,t,e)});const At=new zf(16770232,90,30,Math.PI*.25,.72,2);At.position.set(He,Pt-.5,ce),At.target.position.set(He,Gt+.04,ce),At.castShadow=!1,e.add(At.target),e.add(At);const se=new md(16768944,16,22,2);se.position.set(He+1.5,Gt+4.8,ce),e.add(se);const Zt=new be;Zt.name="MedusaProtectiveCover",Zt.position.set(He,Gt,ce);const ue=new Ue({color:13953774,transparent:!0,opacity:.26,roughness:.14,metalness:.08,depthWrite:!1}),Ae=new R(new de(5.65,5.65,.04,48),ue);Ae.position.y=.34,Zt.add(Ae);const Qe=new R(new mi(5.68,.09,8,48),n.darkWood);Qe.rotation.x=Math.PI/2,Qe.position.y=.34,Zt.add(Qe);const rn=new z(11.1,.08,.09);[-3.2,-1.6,0,1.6,3.2].forEach(Ct=>{const Ut=2*Math.sqrt(Math.max(.5,31.922500000000003-Ct*Ct)),ae=new R(rn,n.darkWood);ae.scale.x=Ut/11.1,ae.position.set(0,.35,Ct),Zt.add(ae);const me=new R(rn,n.darkWood);me.scale.x=Ut/11.1,me.rotation.y=Math.PI/2,me.position.set(Ct,.35,0),Zt.add(me)});const kn=new de(.11,.13,.32,8);for(let Ct=0;Ct<12;Ct++){const Ut=Ct/12*Math.PI*2,ae=new R(kn,n.agedBronze);ae.position.set(Math.cos(Ut)*5.62,.17,Math.sin(Ut)*5.62),Zt.add(ae)}let no=!1;Zt.visible=!1,e.add(Zt),t.toggles.setMedusaCover=Ct=>{no=Ct,Zt.visible=Ct},t.toggles.getMedusaCover=()=>no,t.addFlatWalkable(-11.5,-6,54,82,15.05,3),t.addFlatWalkable(-29.5,-11,58,78,15.05,3),t.addWalkable({minX:He-24,maxX:He,minZ:ce-24,maxZ:ce+24,priority:2,getHeight:(Ct,Ut)=>{if(Ct>He)return null;const ae=Math.hypot(Ct-He,Ut-ce);if(ae<8.3||ae>23.8)return null;const me=Math.max(0,Math.min(1,(ae-B)/(Y-B)));return V+me*(Q-V)+.05}}),t.addBoxCollider(-12.5,-11.1,Gt,Gt+E,43.2,57.9),t.addBoxCollider(-12.5,-11.1,Gt,Gt+E,61.5,64.4),t.addBoxCollider(-12.5,-11.1,Gt,Gt+E,71.6,74.5),t.addBoxCollider(-12.5,-11.1,Gt,Gt+E,78.1,92.8),t.addBoxCollider(-18.6,-12.2,Gt,Gt+6,43.2,57.7),t.addBoxCollider(-18.6,-12.2,Gt,Gt+6,62.2,63.7),t.addBoxCollider(-18.6,-12.2,Gt,Gt+6,72.3,73.8),t.addBoxCollider(-18.6,-12.2,Gt,Gt+6,78.3,92.8),t.addBoxCollider(-22.5,-11.5,Gt,Gt+E,43,44.6),t.addBoxCollider(-22.5,-11.5,Gt,Gt+E,91.4,93),t.addBoxCollider(-22.8,-21.2,Gt,Gt+E,43.8,57.6),t.addBoxCollider(-22.8,-21.2,Gt,Gt+E,78.4,92.2);const Vn=56;for(let Ct=0;Ct<=Vn;Ct++){const Ut=Math.PI*.5+Ct/Vn*Math.PI,ae=He+Math.cos(Ut)*24.85,me=ce+Math.sin(Ut)*24.85;t.addCylCollider(ae,me,.85,Gt,Gt+E)}return t.landmarkPins.odeion=new F(-22,29,68),i.add(e),e}const Re=-12,he=135,Ge=14;function di(i,t=56){const e=new Nn(i,t,Math.PI,Math.PI);return e.computeVertexNormals(),e}function bh(i,t){const e=t*.84,n=t*.25,o=new z(1,e,i*.85);o.translate(0,-t*.5+e*.5,0);const s=new z(1,n,i);return s.translate(0,-n*.5+.02,-i*.04),ln([o.toNonIndexed(),s.toNonIndexed()])??new z(1,t,i)}function U1(i,t,e,n){const o=new be,s=i*.5,a=new Ze;a.moveTo(-s,0),a.lineTo(s,0),a.absarc(0,0,s,0,Math.PI,!1),a.closePath();const r=new ze(a,{depth:t,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:1,curveSegments:20});r.translate(0,0,-t*.5);const l=new R(r,e);l.castShadow=!0,l.receiveShadow=!0,o.add(l);const c=s*.82,d=new Ze;d.moveTo(-c,s*.1),d.lineTo(c,s*.1),d.absarc(0,s*.1,c,0,Math.PI,!1),d.closePath();const h=new ze(d,{depth:t*1.06,bevelEnabled:!1,curveSegments:18});h.translate(0,0,-t*.53);const u=new R(h,n);return u.receiveShadow=!0,o.add(u),o}function N1(i,t,e,n,o,s){const l=new tn(1,1,6,4),c=l.attributes.position;for(let d=0;d<c.count;d++){const h=c.getX(d)+.5,u=c.getY(d)+.5,f=i+h*(t-i),g=e+u*(n-e),x=o+u*(s-o),p=-.68*Math.sin(h*Math.PI)*(.4+.6*Math.sin(u*Math.PI));c.setXYZ(d,Re+Math.cos(f)*g,x+p,he+Math.sin(f)*g)}return l.computeVertexNormals(),l.computeBoundingSphere(),l}function B1(i,t){const e=new be;e.name="KibyraTheater";const n=So(),o=new ge,s=Et=>{Et.matrixAutoUpdate=!1,Et.updateMatrix()},a=di([new k(12,Ge-.45),new k(12,Ge+.03),new k(0,Ge+.03),new k(0,Ge-.45),new k(12,Ge-.45)],48),r=new R(a,n.marble);r.position.set(Re,0,he),r.receiveShadow=!0,s(r),e.add(r);const l=new R(new z(15.6,.48,26),n.marble);l.position.set(-4.2,Ge-.21,he),l.receiveShadow=!0,s(l),e.add(l);const c=new R(new z(15.6,5.1,26),n.weatheredLimestone);c.position.set(-4.2,11.05,he),c.castShadow=!0,c.receiveShadow=!0,s(c),e.add(c);const d=new R(new z(10,.45,17.5),n.romanPaving);d.position.set(1,Ge-.2,113.5),d.receiveShadow=!0,s(d),e.add(d);const h=new R(new z(10,5.1,17.5),n.weatheredLimestone);h.position.set(1,11.05,113.5),h.castShadow=!0,h.receiveShadow=!0,s(h),e.add(h);const u=new R(new jn(2.35,48),n.porphyryMarble);u.rotation.x=-Math.PI/2,u.position.set(Re,Ge+.045,he),u.receiveShadow=!0,s(u),e.add(u);const f=new R(new Jn(2.35,2.75,48),n.serpentineMarble);f.rotation.x=-Math.PI/2,f.position.set(Re,Ge+.043,he),f.receiveShadow=!0,s(f),e.add(f);const g=new R(new Jn(10.65,11.45,56,1,Math.PI*.5,Math.PI),n.porphyryMarble);g.rotation.x=-Math.PI/2,g.position.set(Re,Ge+.043,he),g.receiveShadow=!0,s(g),e.add(g);const x=7,p=7.8,m=new z(p,.014,.28),v=new Jt(m,n.porphyryMarble,x);for(let Et=0;Et<x;Et++){const kt=Math.PI*.5+(Et+1)/(x+1)*Math.PI,te=2.8+p*.5;o.position.set(Re+Math.cos(kt)*te,Ge+.036,he+Math.sin(kt)*te),o.rotation.set(0,-kt,0),o.scale.set(1,1,1),o.updateMatrix(),v.setMatrixAt(Et,o.matrix)}v.instanceMatrix.needsUpdate=!0,v.computeBoundingSphere(),v.receiveShadow=!0,e.add(v);const w=di([new k(12.05,Ge),new k(12.05,14.88),new k(11.68,14.88),new k(11.68,Ge),new k(12.05,Ge)],56),_=new R(w,n.polishedMarble);_.position.set(Re,0,he),_.castShadow=!0,_.receiveShadow=!0,s(_),e.add(_);const y=15,S=12.2,E=24.5,M=14.8,T=21.2,C=(E-S)/(y-1),N=(T-M)/(y-1),D=32,U=Math.PI/D,I=bh(C+.14,N+.1),B=new Jt(I,n.marble,y*D);let Y=0;for(let Et=0;Et<y;Et++){const kt=S+Et*C,te=M+Et*N,A=2*kt*Math.sin(U*.5)+.15;for(let X=0;X<D;X++){const tt=Math.PI*.5+(X+.5)*U;o.position.set(Re+Math.cos(tt)*kt,te,he+Math.sin(tt)*kt),o.rotation.set(0,-tt+Math.PI*.5,0),o.scale.set(A,1,1),o.updateMatrix(),B.setMatrixAt(Y++,o.matrix)}}B.instanceMatrix.needsUpdate=!0,B.computeBoundingSphere(),B.castShadow=!0,B.receiveShadow=!0,e.add(B);const V=new z(1.15,N*.54+.1,C*.54),Q=new Jt(V,n.weatheredLimestone,y*x*2);let G=0;for(let Et=0;Et<x;Et++){const kt=Math.PI*.5+(Et+1)/(x+1)*Math.PI;for(let te=0;te<y;te++){const A=S+te*C,X=M+te*N;for(let tt=0;tt<2;tt++){const et=A+(tt-.25)*C*.5,at=X+(tt-.25)*N*.5+.03;o.position.set(Re+Math.cos(kt)*et,at,he+Math.sin(kt)*et),o.rotation.set(0,-kt+Math.PI*.5,0),o.scale.set(1,1,1),o.updateMatrix(),Q.setMatrixAt(G++,o.matrix)}}}Q.instanceMatrix.needsUpdate=!0,Q.computeBoundingSphere(),Q.castShadow=!0,Q.receiveShadow=!0,e.add(Q);const j=di([new k(24.7,Ge-.4),new k(24.7,T-.25),new k(11.9,M-.3),new k(11.9,Ge-.4),new k(24.7,Ge-.4)],56),st=new R(j,n.weatheredLimestone);st.position.set(Re,0,he),st.receiveShadow=!0,s(st),e.add(st);const Rt=di([new k(26.6,19.2),new k(26.6,21.4),new k(24.5,21.4),new k(24.5,19.2),new k(26.6,19.2)],56),dt=new R(Rt,n.marble);dt.position.set(Re,0,he),dt.receiveShadow=!0,s(dt),e.add(dt);const pt=di([new k(26.95,21.35),new k(26.95,22.82),new k(26.45,22.82),new k(26.45,21.35),new k(26.95,21.35)],56),Mt=new R(pt,n.limestone);Mt.position.set(Re,0,he),Mt.castShadow=!0,Mt.receiveShadow=!0,s(Mt),e.add(Mt),[Math.PI*.76,Math.PI,Math.PI*1.24].forEach(Et=>{const kt=Re+Math.cos(Et)*26.85,te=he+Math.sin(Et)*26.85,A=-Et+Math.PI*.5,X=Se(4.5,4.1,1.8,2.5,3.1,n.limestone);X.position.set(kt,21.4,te),X.rotation.y=A,s(X),e.add(X);const tt=new R(new z(2.6,2.9,3.6),n.darkStone);tt.position.set(Re+Math.cos(Et)*28.4,21.4+1.45,he+Math.sin(Et)*28.4),tt.rotation.y=A,s(tt),e.add(tt);const et=new R(new z(4.9,.45,2.15),n.marble);et.position.set(kt,25.55,te),et.rotation.y=A,et.castShadow=!0,s(et),e.add(et)});const K=14,it=26.8,_t=39.5,Lt=(_t-it)/(K-1),wt=40,Dt=Math.PI/wt,Yt=[];for(let Et=0;Et<K;Et++){const kt=it+Et*Lt,te=22+Et/(K-1)*(30.52-22);let A=te;for(let tt=0;tt<=16;tt++){const et=Math.PI*.5+tt/16*Math.PI,at=ie(Re+Math.cos(et)*kt,he+Math.sin(et)*kt);at+.35>A&&(A=at+.35)}const X=Et>0?Yt[Et-1]+.32:21.65;Yt.push(Math.min(30.58,Math.max(te,A,X)))}const lt=bh(Lt+.14,.68),rt=new Jt(lt,n.marble,K*wt);let gt=0;for(let Et=0;Et<K;Et++){const kt=it+Et*Lt,te=Yt[Et],A=2*kt*Math.sin(Dt*.5)+.16;for(let X=0;X<wt;X++){const tt=Math.PI*.5+(X+.5)*Dt;o.position.set(Re+Math.cos(tt)*kt,te,he+Math.sin(tt)*kt),o.rotation.set(0,-tt+Math.PI*.5,0),o.scale.set(A,1,1),o.updateMatrix(),rt.setMatrixAt(gt++,o.matrix)}}rt.instanceMatrix.needsUpdate=!0,rt.computeBoundingSphere(),rt.castShadow=!0,rt.receiveShadow=!0,e.add(rt);const vt=new z(1.25,.44,Lt*.54),q=new Jt(vt,n.weatheredLimestone,K*x*2);let W=0;for(let Et=0;Et<x;Et++){const kt=Math.PI*.5+(Et+1)/(x+1)*Math.PI;for(let te=0;te<K;te++){const A=it+te*Lt,X=Yt[te],et=((te<K-1?Yt[te+1]:X+.5)-X)*.5;for(let at=0;at<2;at++){const qt=A+(at-.25)*Lt*.5,Qt=X+at*et+.03;o.position.set(Re+Math.cos(kt)*qt,Qt,he+Math.sin(kt)*qt),o.rotation.set(0,-kt+Math.PI*.5,0),o.scale.set(1,1,1),o.updateMatrix(),q.setMatrixAt(W++,o.matrix)}}}q.instanceMatrix.needsUpdate=!0,q.computeBoundingSphere(),q.castShadow=!0,q.receiveShadow=!0,e.add(q);const ut=[new k(39.8,28),new k(39.8,Yt[K-1]-.25)];for(let Et=K-2;Et>=0;Et-=3)ut.push(new k(it+Et*Lt,Yt[Et]-.3));ut.push(new k(26.6,21.6),new k(26.6,19.2),new k(39.8,28));const ot=di(ut,56),$=new R(ot,n.weatheredLimestone);$.position.set(Re,0,he),$.receiveShadow=!0,s($),e.add($),[-1,1].forEach(Et=>{const kt=new Ze;kt.moveTo(11.8,-3),kt.lineTo(42.7,-3),kt.lineTo(42.7,21.8),kt.lineTo(39.8,16.8),kt.lineTo(25.5,7.6),kt.lineTo(11.8,1.2),kt.closePath();const te=new ze(kt,{depth:1.4,bevelEnabled:!1});te.translate(0,0,-.7),te.rotateY(Et>0?-Math.PI/2:Math.PI/2);const A=new R(te,n.limestone);A.position.set(Re,Ge,he),A.castShadow=!0,A.receiveShadow=!0,s(A),e.add(A)});const P=30.6,bt=11,Pt=di([new k(42.9,bt),new k(42.9,P),new k(42.76,P),new k(42.76,28.62),new k(41.7,28.62),new k(41.7,bt),new k(42.9,bt)],64),L=new R(Pt,n.limestone);L.position.set(Re,0,he),L.castShadow=!0,L.receiveShadow=!0,s(L),e.add(L);const b=17,O=P-bt,H=new z(1.15,O,.95),J=new Jt(H,n.weatheredLimestone,b);for(let Et=0;Et<b;Et++){const kt=Math.PI*.5+Et/(b-1)*Math.PI;o.position.set(Re+Math.cos(kt)*43,bt+O*.5,he+Math.sin(kt)*43),o.rotation.set(0,-kt,0),o.scale.set(1,1,1),o.updateMatrix(),J.setMatrixAt(Et,o.matrix)}J.instanceMatrix.needsUpdate=!0,J.computeBoundingSphere(),J.castShadow=!0,J.receiveShadow=!0,e.add(J);const Tt=di([new k(42.7,28.6),new k(42.7,P),new k(39.5,P),new k(39.5,28.6),new k(42.7,28.6)],64),St=new R(Tt,n.marble);St.position.set(Re,0,he),St.receiveShadow=!0,s(St),e.add(St);const ct=di([new k(42.75,P),new k(42.75,P+5.1),new k(42,P+5.1),new k(42,P),new k(42.75,P)],64),ht=new R(ct,n.limestone);ht.position.set(Re,0,he),ht.castShadow=!0,ht.receiveShadow=!0,s(ht),e.add(ht);const nt=25,xt=[];for(let Et=0;Et<nt;Et++){const kt=Math.PI*.5+Et/(nt-1)*Math.PI;xt.push({x:Re+Math.cos(kt)*40.3,y:P,z:he+Math.sin(kt)*40.3,rotationY:-kt+Math.PI*.5})}xn(e,xt,"ionic",4.7,.28,n.marble,t,!0);const ft=di([new k(42.85,P+4.7),new k(42.85,P+5.45),new k(39.75,P+5.45),new k(39.75,P+4.7),new k(42.85,P+4.7)],64),yt=new R(ft,n.limestone);yt.position.set(Re,0,he),yt.castShadow=!0,yt.receiveShadow=!0,s(yt),e.add(yt);const Bt=di([new k(43.25,P+5.45),new k(43.25,P+6.4),new k(38.9,P+5.85),new k(38.9,P+5.42),new k(43.25,P+5.45)],64),Ft=new R(Bt,n.terracotta);Ft.position.set(Re,0,he),Ft.castShadow=!0,Ft.receiveShadow=!0,s(Ft),e.add(Ft);const Vt=13,Z=new de(.11,.17,7.2,8),It=new Jt(Z,n.darkWood,Vt),mt=new de(.06,.08,7.6,6);mt.rotateZ(-Math.PI*.39);const Ot=new Jt(mt,n.darkWood,Vt),Wt=[],At=[];for(let Et=0;Et<Vt;Et++){const kt=Math.PI*.5+Et/(Vt-1)*Math.PI,te=Re+Math.cos(kt)*42.6,A=he+Math.sin(kt)*42.6;if(o.position.set(te,P+7.2,A),o.rotation.set(0,-kt,.08),o.scale.set(1,1,1),o.updateMatrix(),It.setMatrixAt(Et,o.matrix),o.position.set(Re+Math.cos(kt)*38.6,P+8.75,he+Math.sin(kt)*38.6),o.rotation.set(0,-kt,0),o.scale.set(1,1,1),o.updateMatrix(),Ot.setMatrixAt(Et,o.matrix),Et<Vt-1){const X=Math.PI*.5+(Et+1)/(Vt-1)*Math.PI,tt=N1(kt+.008,X-.008,41.4,35.4,P+9.4,P+7.5);Et%2===0?Wt.push(tt):At.push(tt)}}It.instanceMatrix.needsUpdate=!0,It.computeBoundingSphere(),It.castShadow=!0,e.add(It),Ot.instanceMatrix.needsUpdate=!0,Ot.computeBoundingSphere(),Ot.castShadow=!0,e.add(Ot);const se=ln(Wt);if(se){const Et=new R(se,n.crimsonBanner);Et.castShadow=!0,Et.receiveShadow=!0,s(Et),e.add(Et)}const Zt=ln(At);if(Zt){const Et=new R(Zt,n.linenAwning);Et.castShadow=!0,Et.receiveShadow=!0,s(Et),e.add(Et)}const ue=15.4,Ae=ue-.05-8.5,Qe=new R(new z(6.3,Ae,35),n.limestone);Qe.position.set(6.65,8.5+Ae*.5,he),Qe.castShadow=!0,Qe.receiveShadow=!0,s(Qe),e.add(Qe);const rn=new R(new z(6.4,.14,35.2),n.marble);rn.position.set(6.65,ue-.05,he),rn.receiveShadow=!0,s(rn),e.add(rn);const kn=new R(new z(4.8,.03,32),n.darkWood);kn.position.set(6.8,ue+.015,he),kn.receiveShadow=!0,s(kn),e.add(kn),[-11.5,11.5].forEach(Et=>{zi(e,t,{startX:1.8,startY:14.03,startZ:he+Et,endX:3.6,endY:15.42,endZ:he+Et,width:3.2,stepCount:7,material:n.marble,cheeksMaterial:n.limestone,priority:4})});const no=5;for(let Et=0;Et<no;Et++){const kt=he+(Et-2)*3.4,te=Et%2===1,A=new R(te?new de(.62,.62,1.05,12,1,!1,Math.PI,Math.PI):new z(.28,1.05,1.4),n.porphyryMarble);A.position.set(3.48,Ge+.65,kt),s(A),e.add(A),[-.95,.95].forEach(X=>{const tt=new R(new z(.22,1.25,.24),n.polishedMarble);tt.position.set(3.42,Ge+.7,kt+X),s(tt),e.add(tt)})}const Vn=10.5,Ct=10.6,Ut=Se(7,Ct,1.6,4.4,5.5,n.limestone);Ut.position.set(Vn,Ge,he),Ut.rotation.y=Math.PI/2,s(Ut),e.add(Ut),[-10,10].forEach(Et=>{const kt=Se(5.2,Ct,1.6,3,4.9,n.limestone);kt.position.set(Vn,Ge,he+Et),kt.rotation.y=Math.PI/2,s(kt),e.add(kt)}),[[119.2,6.4],[129.55,3.9],[140.45,3.9],[150.8,6.4]].forEach(([Et,kt])=>{const te=new R(new z(1.6,Ct,kt),n.limestone);te.position.set(Vn,Ge+Ct*.5,Et),te.castShadow=!0,te.receiveShadow=!0,s(te),e.add(te)});const me=Ge+.05-8.5,ve=new R(new z(1.85,me,38.8),n.weatheredLimestone);ve.position.set(Vn,8.5+me*.5,he),ve.castShadow=!0,ve.receiveShadow=!0,s(ve),e.add(ve),[-1,1].forEach(Et=>{const kt=new R(new z(8,Ct-.8,1.5),n.limestone);kt.position.set(7.5,Ge+(Ct-.8)*.5,he+Et*18.6),kt.castShadow=!0,kt.receiveShadow=!0,s(kt),e.add(kt);const te=new R(new z(8.2,me,2.3),n.weatheredLimestone);te.position.set(7.5,8.5+me*.5,he+Et*18.6),te.castShadow=!0,te.receiveShadow=!0,s(te),e.add(te)});const Mn=[118.6,122.6,127.4,132.2,137.8,142.6,147.4,151.4],Wn=[],ei=[];Mn.forEach(Et=>{const te=Math.abs(Et-he)<4?8.05:8.55,A=new R(new z(1.15,.5,1.15),n.marble);A.position.set(te,ue+.25,Et),A.castShadow=!0,A.receiveShadow=!0,s(A),e.add(A),Wn.push({x:te,y:ue+.5,z:Et}),ei.push({x:te,y:ue+5.25,z:Et})}),xn(e,Wn,"corinthian",4,.3,n.polishedMarble,t,!0),xn(e,ei,"corinthian",3.3,.25,n.polishedMarble,t,!1);const ni=en(35,2.3,.75,n.marble);ni.position.set(9,ue+4.5,he),ni.rotation.y=Math.PI/2,s(ni),e.add(ni);const Xn=ti(6.4,1.4,.95,n.polishedMarble,n.porphyryMarble);Xn.position.set(8.6,ue+5.25,he),Xn.rotation.y=Math.PI/2,s(Xn),e.add(Xn),[-5.2,5.2].forEach(Et=>{zn(9.25,ue,he+Et,.72,n,e,!0,t)}),[-10,0,10].forEach(Et=>{const kt=he+Et,te=new R(new z(.65,3.1,2.6),n.porphyryMarble);te.position.set(9.75,ue+6.95,kt),te.receiveShadow=!0,s(te),e.add(te);const A=new R(new z(1.4,.28,2.9),n.marble);A.position.set(9.2,ue+5.38,kt),s(A),e.add(A),zn(9.1,ue+5.52,kt,.56,n,e,!0)});const ii=en(36,2.3,.7,n.marble);ii.position.set(9,ue+8.55,he),ii.rotation.y=Math.PI/2,s(ii),e.add(ii),[{dz:0,w:6.6,h:1.05,x:8.6},{dz:-14.4,w:5,h:.9,x:9},{dz:14.4,w:5,h:.9,x:9}].forEach(Et=>{const kt=ti(Et.w,1.35,Et.h,n.polishedMarble,n.porphyryMarble);kt.position.set(Et.x,ue+9.25,he+Et.dz),kt.rotation.y=Math.PI/2,s(kt),e.add(kt)}),[-10,10].forEach(Et=>{const kt=U1(4.6,1.3,n.polishedMarble,n.serpentineMarble);kt.position.set(9,ue+9.25,he+Et),kt.rotation.y=Math.PI/2,kt.scale.set(1,.45,1),s(kt),e.add(kt)});const ai=new Ze;ai.moveTo(-1.9,0),ai.lineTo(1.9,0),ai.lineTo(0,.95),ai.closePath();const oi=new ze(ai,{depth:39.2,bevelEnabled:!1});oi.translate(0,0,-19.6);const ri=new R(oi,n.terracotta);ri.position.set(10,Ge+Ct,he),ri.castShadow=!0,ri.receiveShadow=!0,s(ri),e.add(ri),[[7.4,he-3.4],[7.4,he+3.4],[4.2,he-15.2],[4.2,he+15.2]].forEach(([Et,kt])=>{Be(new F(Et,ue+.02,kt),.95,n,t,e)}),t.addWalkable({minX:Re-12,maxX:3.7,minZ:he-13.5,maxZ:he+13.5,priority:2,getHeight:(Et,kt)=>Et>=Re||Math.hypot(Et-Re,kt-he)<=11.7?14.03:null}),t.addFlatWalkable(3.5,9.7,117.5,152.5,15.42,3),t.addFlatWalkable(-4,6,105,122,14.03,2),t.addWalkable({minX:Re-42.5,maxX:Re,minZ:he-42.5,maxZ:he+42.5,priority:2,getHeight:(Et,kt)=>{if(Et>Re)return null;const te=Math.hypot(Et-Re,kt-he);if(te>=12&&te<=24.5){const A=(te-S)/(E-S);return M+A*(T-M)+.05}if(te>24.5&&te<26.6)return 21.4;if(te>=26.6&&te<=39.6){const A=Math.max(0,Math.min(K-1,(te-it)/(_t-it)*(K-1))),X=Math.floor(A),tt=Math.min(K-1,X+1),et=A-X;return Yt[X]*(1-et)+Yt[tt]*et+.05}return te>39.6&&te<=42?P:null}}),t.addBoxCollider(9.7,11.6,8.5,Ge+Ct,116,154),t.addBoxCollider(3.5,11.6,8.5,Ge+Ct,115.6,117.4),t.addBoxCollider(3.5,11.6,8.5,Ge+Ct,152.6,154.4),t.addBoxCollider(3.2,3.8,8.5,ue,117.5,121.7),t.addBoxCollider(3.2,3.8,8.5,ue,125.3,144.7),t.addBoxCollider(3.2,3.8,8.5,ue,148.3,152.5),t.addBoxCollider(-12.9,-11.2,11,36,92.6,122.9),t.addBoxCollider(-12.9,-11.2,11,36,147.1,177.4);const Ci=84;for(let Et=0;Et<=Ci;Et++){const kt=Math.PI*.5+Et/Ci*Math.PI;t.addCylCollider(Re+Math.cos(kt)*42.65,he+Math.sin(kt)*42.65,.95,11,P+5.2)}return t.landmarkPins.theater=new F(-12,34,135),i.add(e),e}function We(i,t,e,n,o=8){const s=i.attributes.uv,a=i.attributes.normal;for(let r=0;r<s.count;r++){const l=Math.abs(a.getX(r)),c=Math.abs(a.getY(r)),d=s.getX(r),h=s.getY(r);l>.5?s.setXY(r,d*n/o,h*e/o):c>.5?s.setXY(r,d*t/o,h*n/o):s.setXY(r,d*t/o,h*e/o)}return s.needsUpdate=!0,i}function lo(i,t,e,n,o,s,a,r,l=10){const c=e-t,d=o-n,h=We(new z(c,a,d),c,a,d,l),u=new R(h,r);return u.position.set((t+e)*.5,s-a*.5,(n+o)*.5),u.receiveShadow=!0,u.matrixAutoUpdate=!1,u.updateMatrix(),i.add(u),u}function Nr(i,t,e,n,o,s,a,r=[],l=0){const h=[];let u=0;for(let m=n+1.55*.5;m<=o-1.55*.45;m+=1.55){const v=u%2*.9839999999999999;for(let w=t+2.05*.5+v;w<=e-2.05*.45;w+=2.05){let _=!1;for(const C of r)if(C.radius!==void 0&&C.cx!==void 0&&C.cz!==void 0){if(Math.hypot(w-C.cx,m-C.cz)<C.radius){_=!0;break}}else if(C.minX!==void 0&&C.maxX!==void 0&&C.minZ!==void 0&&C.maxZ!==void 0&&w>=C.minX&&w<=C.maxX&&m>=C.minZ&&m<=C.maxZ){_=!0;break}if(_)continue;const y=Math.abs(Math.sin((w+l)*12.9898+m*78.233)*43758.5453)%1,S=.88+y*.1,E=.88+y*7.3%1*.1,M=(y-.5)*.006,T=.91+y*.11;h.push({x:w,y:s-.015+M,z:m,sx:S,sz:E,tone:T})}u++}if(h.length===0)return null;const f=We(new z(2.05*.96,.04,1.55*.96),2.05*.96,.04,1.55*.96,4),g=new Jt(f,a,h.length),x=new ge,p=new $t;for(let m=0;m<h.length;m++){const v=h[m];x.position.set(v.x,v.y,v.z),x.rotation.set(0,0,0),x.scale.set(v.sx,1,v.sz),x.updateMatrix(),g.setMatrixAt(m,x.matrix),p.setRGB(v.tone,v.tone*.985,v.tone*.955),g.setColorAt(m,p)}return g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0),g.computeBoundingSphere(),g.receiveShadow=!0,g.matrixAutoUpdate=!1,g.updateMatrix(),i.add(g),g}function Ki(i,t,e){const n=new be,o=Math.min(e.xStart,e.xEnd),s=Math.max(e.xStart,e.xEnd),a=s-o,r=(o+s)*.5,l=Math.min(e.colZ,e.backZ),c=Math.max(e.colZ,e.backZ),d=c-l,h=.22,u=e.floorY+h,f=new R(We(new z(a+.9,h+.35,d+1.15),a+.9,h+.35,d+1.15,6),e.wallMat);f.position.set(r,u-(h+.35)*.5,(l+c)*.5),f.castShadow=!0,f.receiveShadow=!0,f.matrixAutoUpdate=!1,f.updateMatrix(),n.add(f),t.addFlatWalkable(o-.4,s+.4,l-.5,c+.5,u+.02,2);const g=Math.max(2,Math.round(a/e.colStep)+1),x=[];for(let U=0;U<g;U++){const I=o+a*U/(g-1);x.push({x:I,y:u,z:e.colZ})}xn(n,x,e.order,e.colHeight,e.colRadius,e.colMat,t,!0);const p=.92,m=u+e.colHeight,v=en(a+1.1,e.colRadius*2.5,p,e.colMat);v.position.set(r,m,e.colZ),n.add(v);const w=d+1.35,_=e.roofSlopesTowardNorth?-.19:.19,y=e.colHeight+p+Math.abs(Math.sin(_))*(w*.42+d*.5)-.04;if(e.hasBackWall!==!1){const I=new R(We(new z(a+.9,y,.65),a+.9,y,.65,5),e.wallMat);I.position.set(r,u+y*.5,e.backZ),I.castShadow=!0,I.receiveShadow=!0,I.matrixAutoUpdate=!1,I.updateMatrix(),n.add(I),t.addCenteredBoxCollider(r,u+y*.5,e.backZ,a+.9,y,.65+.25);const B=We(new z(.45,y+.08,.24),.45,y+.08,.24,4),Y=new Jt(B,e.colMat,x.length),V=new ge,Q=e.colZ>e.backZ?1:-1;x.forEach((G,j)=>{V.position.set(G.x,u+y*.5,e.backZ+Q*(.65*.5+.08)),V.updateMatrix(),Y.setMatrixAt(j,V.matrix)}),Y.instanceMatrix.needsUpdate=!0,Y.computeBoundingSphere(),Y.castShadow=!0,Y.receiveShadow=!0,n.add(Y)}else{const U=x.map(V=>({x:V.x,y:V.y,z:e.backZ}));xn(n,U,e.order,e.colHeight,e.colRadius,e.colMat,t,!0);const I=en(a+1.1,e.colRadius*2.5,p,e.colMat);I.position.set(r,m,e.backZ),n.add(I);const B=Math.max(.18,y-(e.colHeight+p)+.04),Y=new R(We(new z(a+1.1,B,e.colRadius*2.1),a+1.1,B,e.colRadius*2.1,5),e.wallMat);Y.position.set(r,m+p+B*.5,e.backZ),Y.castShadow=!0,Y.receiveShadow=!0,Y.matrixAutoUpdate=!1,Y.updateMatrix(),n.add(Y)}const S=d+.9,E=new z(.18,.22,S),M=Math.max(4,Math.floor(a/1.8)),T=new Jt(E,e.mats.darkWood,M),C=new ge;for(let U=0;U<M;U++){const I=o+(U+.5)/M*a;C.position.set(I,m+p-.1,(e.colZ+e.backZ)*.5),C.updateMatrix(),T.setMatrixAt(U,C.matrix)}T.instanceMatrix.needsUpdate=!0,T.computeBoundingSphere(),T.castShadow=!0,n.add(T);const N=We(new z(a+1.35,.22,w),a+1.35,.22,w,5),D=new R(N,e.mats.terracotta);return D.position.set(r,m+p+Math.abs(Math.sin(_))*w*.42+.05,(e.colZ+e.backZ)*.5),D.rotation.x=_,D.castShadow=!0,D.receiveShadow=!0,D.matrixAutoUpdate=!1,D.updateMatrix(),n.add(D),i.add(n),n}function Eh(i,t,e=5){const n=[],o=[],s=(d,h,u,f,g,x,p,m,v,w,_,y,S,E,M)=>{n.push(d,h,u,x,p,m,_,y,S),o.push(f,g,v,w,E,M)};for(const[d,h,u]of t){const f=i[d],g=i[h],x=i[u],p=g.x-f.x;g.yTop-f.yTop;const m=g.z-f.z,v=x.x-f.x;x.yTop-f.yTop;const w=x.z-f.z,_=m*v-p*w,[y,S,E]=_>=0?[f,g,x]:[f,x,g];s(y.x,y.yTop,y.z,y.x/e,y.z/e,S.x,S.yTop,S.z,S.x/e,S.z/e,E.x,E.yTop,E.z,E.x/e,E.z/e),s(y.x,y.yBot,y.z,y.x/e,y.z/e,E.x,E.yBot,E.z,E.x/e,E.z/e,S.x,S.yBot,S.z,S.x/e,S.z/e)}let a=0,r=0;for(const d of i)a+=d.x,r+=d.z;a/=i.length,r/=i.length;let l=0;for(let d=0;d<i.length;d++){const h=i[d],u=i[(d+1)%i.length],f=Math.hypot(u.x-h.x,u.z-h.z),g=l/e,x=(l+f)/e;l+=f;const p=(h.x+u.x)*.5-a,m=(h.z+u.z)*.5-r,v=u.x-h.x;-(u.z-h.z)*p+v*m>=0?(s(h.x,h.yTop,h.z,g,h.yTop/e,h.x,h.yBot,h.z,g,h.yBot/e,u.x,u.yBot,u.z,x,u.yBot/e),s(h.x,h.yTop,h.z,g,h.yTop/e,u.x,u.yBot,u.z,x,u.yBot/e,u.x,u.yTop,u.z,x,u.yTop/e)):(s(h.x,h.yTop,h.z,g,h.yTop/e,u.x,u.yBot,u.z,x,u.yBot/e,h.x,h.yBot,h.z,g,h.yBot/e),s(h.x,h.yTop,h.z,g,h.yTop/e,u.x,u.yTop,u.z,x,u.yTop/e,u.x,u.yBot,u.z,x,u.yBot/e))}const c=new Ke;return c.setAttribute("position",new Ee(n,3)),c.setAttribute("uv",new Ee(o,2)),c.computeVertexNormals(),c.computeBoundingSphere(),c}function Th(i,t,e,n,o){const s=e==="nw",a=Yt=>s?Yt:20-Yt,r=n+.22,l=a(-9.78),c=a(-5.88),d=Math.min(l,c),h=Math.max(l,c),u=h-d,f=new R(We(new z(3.4,.57,u),3.4,.57,u,6),o.limestone);f.position.set(-38.9,r-.285,(d+h)*.5),f.castShadow=!0,f.receiveShadow=!0,f.matrixAutoUpdate=!1,f.updateMatrix(),i.add(f),t.addFlatWalkable(-40.5,-37.2,d,h,r+.02,2);const g=a(-9.525),x=a(-5.88),p=Math.abs(x-g),m=(g+x)*.5,v=new R(We(new z(.65,6.92,p),.65,6.92,p,5),o.limestone);v.position.set(-39.9,r+3.46,m),v.castShadow=!0,v.receiveShadow=!0,v.matrixAutoUpdate=!1,v.updateMatrix(),i.add(v),t.addCenteredBoxCollider(-39.9,r+3.46,m,.85,6.92,p);const w=a(-9.2),_=2.3,y=-39.075,S=new R(We(new z(_,6.84,.65),_,6.84,.65,5),o.limestone);S.position.set(y,r+3.42,w),S.castShadow=!0,S.receiveShadow=!0,S.matrixAutoUpdate=!1,S.updateMatrix(),i.add(S),t.addCenteredBoxCollider(y,r+3.42,w,_,6.84,.85);const E=new R(We(new z(.95,7.02,.95),.95,7.02,.95,4),o.limestone);E.position.set(-39.9,r+3.51,w),E.castShadow=!0,E.receiveShadow=!0,E.matrixAutoUpdate=!1,E.updateMatrix(),i.add(E);const M=new R(We(new z(.46,6.85,.46),.46,6.85,.46,4),o.marble);M.position.set(-39.5,r+3.425,a(-8.8)),M.castShadow=!0,M.receiveShadow=!0,i.add(M);const T=a(-7.65),C=a(-5.9),N=Math.abs(C-T),D=en(N,.88,.92,o.marble);D.rotation.y=Math.PI/2,D.position.set(-37.8,r+5.5,(T+C)*.5),i.add(D);const U=r+5.5+.92-.1;[a(-8.1),a(-7.1),a(-6.2)].forEach(Yt=>{const lt=new R(new z(2.3,.2,.18),o.darkWood);lt.position.set(-38.8,U,Yt),lt.castShadow=!0,i.add(lt)});const I=new R(new z(3.4,.22,.22),o.darkWood);I.position.set(-39,U+.15,a(-7.9)),I.rotation.y=s?-Math.PI/4:Math.PI/4,i.add(I);const B=a(-9.824),Y=a(-6.534),V=a(-6.1),G=Eh([{x:-40.597,yTop:19.914,yBot:19.698,z:B},{x:-38.175,yTop:19.91,yBot:19.694,z:B},{x:-38.175,yTop:19.277,yBot:19.061,z:Y}],[[0,1,2]],5),j=new R(G,o.terracotta);j.castShadow=!0,j.receiveShadow=!0,j.matrixAutoUpdate=!1,j.updateMatrix(),i.add(j);const Rt=Eh([{x:-40.597,yTop:19.914,yBot:19.698,z:B},{x:-38.175,yTop:19.277,yBot:19.061,z:Y},{x:-37.061,yTop:19.258,yBot:19.042,z:Y},{x:-37.061,yTop:19.238,yBot:19.022,z:V},{x:-40.597,yTop:19.918,yBot:19.702,z:V}],[[4,3,2],[4,2,1],[4,1,0]],5),dt=new R(Rt,o.terracotta);dt.castShadow=!0,dt.receiveShadow=!0,dt.matrixAutoUpdate=!1,dt.updateMatrix(),i.add(dt);const pt=-40.597,Mt=19.914,Nt=B,K=-38.175,it=19.277,_t=Y,wt=new F(K-pt,it-Mt,_t-Nt).length()+.08,Dt=new R(We(new z(.24,.14,wt),.24,.14,wt,4),o.terracotta);Dt.position.set((pt+K)*.5,(Mt+it)*.5+.04,(Nt+_t)*.5),Dt.lookAt(K,it+.04,_t),Dt.castShadow=!0,Dt.receiveShadow=!0,i.add(Dt)}function F1(i,t,e,n){const h=e+.22,u=Se(9,6.9,1.05,5.4,6.25,n.limestone);u.rotation.y=Math.PI/2,u.position.set(-37.8,e,10),i.add(u),[6.4,13.6].forEach(x=>{const p=new R(We(new z(1.26,.36,1.68),1.26,.36,1.68,4),n.marble);p.position.set(-37.8,e+.14,x),p.castShadow=!0,p.receiveShadow=!0,i.add(p);const m=new R(We(new z(1.24,.26,1.74),1.24,.26,1.74,4),n.marble);m.position.set(-37.8,e+3.56,x),m.castShadow=!0,m.receiveShadow=!0,i.add(m),[-.56,.56].forEach(v=>{const w=new R(We(new z(.16,5.5,.48),.16,5.5,.48,4),n.marble);w.position.set(-37.8+v,h+2.75,x),w.castShadow=!0,w.receiveShadow=!0,i.add(w)})}),[[5.5,7.25],[12.75,14.5]].forEach(([x,p])=>{const m=p-x,v=en(m+.2,.88,.92,n.marble);v.rotation.y=Math.PI/2,v.position.set(-37.8,h+5.5,(x+p)*.5),i.add(v)});const f=en(7.8,1.32,.88,n.marble);f.rotation.y=Math.PI/2,f.position.set(-37.8,e+6.9,10),i.add(f);const g=ti(8.1,1.2,1.35,n.marble,n.limestone);g.rotation.y=Math.PI/2,g.position.set(-37.8,e+6.9+.88,10),i.add(g),t.addBoxCollider(-38.45,-37.15,e-.2,e+6.9+.4,5.35,7.32),t.addBoxCollider(-38.45,-37.15,e-.2,e+6.9+.4,12.68,14.65)}function Aa(i,t,e,n,o,s,a,r,l){const c=Math.abs(o-n),d=(n+o)*.5,h=a-s,u=We(new z(r,h,c),r,h,c,6),f=new R(u,l.weatheredLimestone);f.position.set(e,s+h*.5,d),f.castShadow=!0,f.receiveShadow=!0,f.matrixAutoUpdate=!1,f.updateMatrix(),i.add(f);const g=We(new z(r+.34,.22,c+.16),r+.34,.22,c+.16,5),x=new R(g,l.limestone);x.position.set(e,a+.11,d),x.castShadow=!0,x.receiveShadow=!0,x.matrixAutoUpdate=!1,x.updateMatrix(),i.add(x);const p=Math.max(2,Math.floor(c/3.6)+1),m=We(new z(.32,h+.12,.48),.32,h+.12,.48,4),v=new Jt(m,l.limestone,p),w=new ge;for(let _=0;_<p;_++){const y=Math.min(n,o)+.55+(c-1.1)*_/(p-1);w.position.set(e+r*.5+.12,s+h*.5,y),w.updateMatrix(),v.setMatrixAt(_,w.matrix)}v.instanceMatrix.needsUpdate=!0,v.computeBoundingSphere(),v.castShadow=!0,v.receiveShadow=!0,i.add(v),t.addCenteredBoxCollider(e,s+h*.5,d,r+.35,h+.8,c)}function Ah(i,t,e,n,o,s,a){const r=new be;r.position.set(e,n,o),r.rotation.y=s;const l=new R(new z(2.6,.14,.68),a.marble);l.position.y=.52,l.castShadow=!0,l.receiveShadow=!0,r.add(l);const c=new z(.24,.48,.62);[-1.02,0,1.02].forEach(x=>{const p=new R(c,a.limestone);p.position.set(x,.24,0),p.castShadow=!0,p.receiveShadow=!0,r.add(p)});const d=new de(.11,.11,.68,10);d.rotateX(Math.PI/2),[-1.24,1.24].forEach(x=>{const p=new R(d,a.marble);p.position.set(x,.63,0),p.castShadow=!0,r.add(p)}),r.matrixAutoUpdate=!1,r.updateMatrix(),i.add(r);const h=Math.abs(Math.cos(s)),u=Math.abs(Math.sin(s)),f=2.6*h+.72*u,g=.72*h+2.6*u;t.addCenteredBoxCollider(e,n+.4,o,f,.9,g)}function k1(i,t,e,n,o,s){const a=new be;a.position.set(e,n,o);const r=new R(We(new z(2.1,1.05,1.55),2.1,1.05,1.55,3),s.romanBrick);r.position.set(0,.525,0),r.castShadow=!0,r.receiveShadow=!0,a.add(r);const l=new z(.28,1,1.35);[-.85,.85].forEach(E=>{const M=new R(l,s.darkStone);M.position.set(E,1.52,-.05),M.castShadow=!0,a.add(M)});const c=new R(new z(1.98,1.25,.32),s.darkStone);c.position.set(0,1.65,-.58),c.castShadow=!0,a.add(c);const d=new R(new de(.45,1.18,1.15,4),s.terracotta);d.rotation.y=Math.PI/4,d.position.set(0,2.58,-.1),d.castShadow=!0,a.add(d);const h=new Ue({color:3346693,emissive:16731146,emissiveIntensity:2.1,roughness:.9}),u=new R(new de(.56,.62,.18,12),h);u.position.set(0,1.1,.08),a.add(u),Be(new F(e+2,n,o+.5),.92,s,t,i);const f=new R(new de(.44,.52,.72,10),s.weatheredLimestone);f.position.set(-2.35,.36,1.45),f.castShadow=!0,f.receiveShadow=!0,a.add(f);const g=new R(new z(.56,.22,.34),s.darkStone);g.position.set(-2.35,.83,1.45),g.castShadow=!0,a.add(g);const x=new R(new z(.72,.16,.28),s.agedBronze);x.position.set(-2.35,1,1.45),x.castShadow=!0,a.add(x);const p=new R(new Ti(.11,.34,8),s.agedBronze);p.rotation.z=-Math.PI/2,p.position.set(-1.86,1.01,1.45),a.add(p);const m=new Ue({color:4526596,emissive:16736784,emissiveIntensity:2.4,roughness:.45,metalness:.5}),v=new R(new z(.32,.06,.09),m);v.position.set(-2.35,1.11,1.45),v.rotation.y=.35,a.add(v);const w=[new k(0,0),new k(.18,.02),new k(.32,.28),new k(.28,.5),new k(.21,.58),new k(.27,.65),new k(.22,.65)],_=new Nn(w,14);[[1.6,0,-1,1.05],[2.3,0,-.7,.85],[-1.4,0,-1.25,.95]].forEach(([E,M,T,C])=>{const N=new R(_,s.agedBronze);N.position.set(E,M,T),N.scale.setScalar(C),N.castShadow=!0,N.receiveShadow=!0,a.add(N)});const y=new R(new z(2.2,.72,.78),s.darkWood);y.position.set(.3,.36,2.25),y.castShadow=!0,y.receiveShadow=!0,a.add(y);const S=new z(.34,.11,.16);for(let E=0;E<5;E++){const M=new R(S,E%2===0?s.agedBronze:s.goldTrim);M.position.set(-.42+E*.36,.78,2.25+E%2*.14),M.rotation.y=(E-2)*.12,M.castShadow=!0,a.add(M)}i.add(a),t.addCenteredBoxCollider(e,n+1,o,2.3,2.4,1.75),t.addCylCollider(e-2.35,o+1.45,.75,n,n+1.4),t.addCenteredBoxCollider(e+.3,n+.5,o+2.25,2.3,1.1,.9)}function O1(i,t,e,n,o,s){const a=new be;a.position.set(e,n,o);const r=[new k(4.9,0),new k(7.72,0),new k(7.72,.15),new k(7.5,.15),new k(7.5,.74),new k(7.58,.77),new k(7.58,.82),new k(7.14,.82),new k(7.14,.2),new k(4.95,.2)],l=new Nn(r,48),c=new R(l,s.limestone);c.castShadow=!0,c.receiveShadow=!0,a.add(c);const d=new R(new Jn(4.95,7.16,48),s.darkStone);d.rotation.x=-Math.PI/2,d.position.y=.21,d.receiveShadow=!0,a.add(d);const h=[new k(2.55,.2),new k(5.08,.2),new k(5.05,1.44),new k(5.12,1.48),new k(5.12,1.54),new k(4.58,1.54),new k(4.58,.75),new k(2.55,.75)],u=new Nn(h,48),f=new R(u,s.marble);f.castShadow=!0,f.receiveShadow=!0,a.add(f);const g=new R(new Jn(2.55,4.6,48),s.darkStone);g.rotation.x=-Math.PI/2,g.position.y=.76,g.receiveShadow=!0,a.add(g);const x=fo({shallowColor:5425100,deepColor:1467504,opacity:.87,waveScale:4.2,rippleSpeed:2.1});t.waterMaterials.push(x);const p=new R(new Jn(5.02,7.18,56,4),x);p.rotation.x=-Math.PI/2,p.position.y=.67,a.add(p);const m=new R(new Jn(2.58,4.6,48,4),x);m.rotation.x=-Math.PI/2,m.position.y=1.25,a.add(m);const v=new de(.36,.42,.62,8),w=new Jt(v,s.marble,12),_=new ge,y=[];for(let nt=0;nt<12;nt++){const xt=nt/12*Math.PI*2,ft=Math.cos(xt)*4.15,yt=Math.sin(xt)*4.15;_.position.set(ft,.96,yt),_.rotation.set(0,-xt,0),_.scale.set(1,1,1),_.updateMatrix(),w.setMatrixAt(nt,_.matrix),y.push({x:e+ft,y:n+1.27,z:o+yt,rotationY:-xt})}w.instanceMatrix.needsUpdate=!0,w.computeBoundingSphere(),w.castShadow=!0,w.receiveShadow=!0,a.add(w);const S=[new k(0,.07),new k(2.76,.07),new k(2.76,1.3),new k(2.6,1.38),new k(2.6,2.86),new k(2.68,2.94),new k(2.68,3.06),new k(2.58,3.12),new k(2.58,4.48),new k(2.74,4.58),new k(2.74,4.72),new k(0,4.72)],E=new Nn(S,36),M=new R(E,s.limestone);M.castShadow=!0,M.receiveShadow=!0,a.add(M);const T=new be,C=new z(.14,.96,.22),N=new z(.92,.14,.28),D=new de(.43,.43,.22,12,1,!1,-Math.PI/2,Math.PI);D.rotateX(-Math.PI/2);const U=new z(.62,.96,.08),I=new Nn([new k(0,0),new k(.09,.04),new k(.16,.25),new k(.08,.44),new k(.12,.52),new k(0,.52)],10);for(let nt=0;nt<8;nt++){const xt=nt/8*Math.PI*2,ft=new be;ft.position.set(Math.sin(xt)*2.58,3.68,Math.cos(xt)*2.58),ft.rotation.y=xt;const yt=new R(C,s.marble);yt.position.set(-.36,-.02,.1),yt.castShadow=!0;const Bt=new R(C,s.marble);Bt.position.set(.36,-.02,.1),Bt.castShadow=!0;const Ft=new R(N,s.marble);Ft.position.set(0,-.53,.12),Ft.castShadow=!0;const Vt=new R(D,s.marble);Vt.position.set(0,.46,.1),Vt.castShadow=!0;const Z=new R(U,s.darkStone);Z.position.set(0,-.02,.03);const It=new R(I,s.polishedMarble);It.position.set(0,-.46,.14),It.castShadow=!0,ft.add(yt,Bt,Ft,Vt,Z,It),T.add(ft)}a.add(T);const B=new mi(.24,.075,8,12),Y=new z(.24,.2,.24),V=new z(.52,.72,.12),Q=new de(.045,.06,.22,8);Q.rotateX(Math.PI/2);const G=[];for(let nt=0;nt<8;nt++){const xt=(nt+.5)/8*Math.PI*2,ft=new be;ft.position.set(Math.sin(xt)*2.6,2.32,Math.cos(xt)*2.6),ft.rotation.y=xt;const yt=new R(V,s.marble);yt.position.set(0,-.22,.04),yt.castShadow=!0;const Bt=new R(B,s.limestone);Bt.position.set(0,.04,.09),Bt.castShadow=!0;const Ft=new R(Y,s.limestone);Ft.position.set(0,.02,.16),Ft.castShadow=!0;const Vt=new R(Q,s.agedBronze);Vt.position.set(0,-.02,.26),ft.add(yt,Bt,Ft,Vt),a.add(ft),G.push({x:Math.sin(xt)*2.94,y:2.3,z:Math.cos(xt)*2.94,angle:xt})}const j=new z(.32,.16,.44),st=new Jt(j,s.marble,8),Rt=[];for(let nt=0;nt<8;nt++){const xt=nt/8*Math.PI*2;_.position.set(Math.sin(xt)*4.96,1.44,Math.cos(xt)*4.96),_.rotation.set(0,xt,0),_.scale.set(1,1,1),_.updateMatrix(),st.setMatrixAt(nt,_.matrix),Rt.push({x:Math.sin(xt)*5.14,y:1.42,z:Math.cos(xt)*5.14,angle:xt})}st.instanceMatrix.needsUpdate=!0,st.computeBoundingSphere(),a.add(st),xn(i,y,"corinthian",3.8,.24,s.marble,t,!1);const dt=[new k(3.85,5.07),new k(4.48,5.07),new k(4.5,5.36),new k(4.42,5.4),new k(4.44,5.72),new k(4.54,5.76),new k(4.84,5.95),new k(4.86,6.02),new k(3.85,6.02),new k(3.85,5.07)],pt=new R(new Nn(dt,48),s.marble);pt.castShadow=!0,pt.receiveShadow=!0,a.add(pt);const Mt=new R(new Jn(2.52,4.05,36),s.limestone);Mt.rotation.x=Math.PI/2,Mt.position.y=5.12,a.add(Mt);const Nt=new de(.14,.14,.08,10);Nt.rotateX(Math.PI/2);const K=new Jt(Nt,s.polishedMarble,24);for(let nt=0;nt<24;nt++){const xt=nt/24*Math.PI*2;_.position.set(Math.sin(xt)*4.46,5.56,Math.cos(xt)*4.46),_.rotation.set(0,xt,0),_.scale.set(1,1,1),_.updateMatrix(),K.setMatrixAt(nt,_.matrix)}K.instanceMatrix.needsUpdate=!0,K.computeBoundingSphere(),a.add(K);const it=new z(.13,.11,.16),_t=new Jt(it,s.limestone,72);for(let nt=0;nt<72;nt++){const xt=nt/72*Math.PI*2;_.position.set(Math.sin(xt)*4.58,5.79,Math.cos(xt)*4.58),_.rotation.set(0,xt,0),_.updateMatrix(),_t.setMatrixAt(nt,_.matrix)}_t.instanceMatrix.needsUpdate=!0,_t.computeBoundingSphere(),a.add(_t);const Lt=1.9,wt=4.92,Dt=new R(new Ti(wt,Lt,48,1),s.terracotta);Dt.position.y=6+Lt*.5,Dt.castShadow=!0,Dt.receiveShadow=!0,a.add(Dt);const Yt=Math.hypot(wt-.25,Lt),lt=Math.atan2(wt-.25,Lt),rt=new z(.11,Yt,.14),gt=new Jt(rt,s.limestone,24);for(let nt=0;nt<24;nt++){const xt=nt/24*Math.PI*2,ft=(wt+.25)*.5;_.position.set(Math.sin(xt)*ft,6+Lt*.5+.04,Math.cos(xt)*ft),_.rotation.order="YXZ",_.rotation.set(-lt,xt,0),_.updateMatrix(),gt.setMatrixAt(nt,_.matrix)}gt.instanceMatrix.needsUpdate=!0,gt.computeBoundingSphere(),gt.castShadow=!0,a.add(gt),_.rotation.order="XYZ";const vt=new Ti(.12,.28,4),q=new Jt(vt,s.marble,24);for(let nt=0;nt<24;nt++){const xt=nt/24*Math.PI*2;_.position.set(Math.sin(xt)*(wt-.04),6.14,Math.cos(xt)*(wt-.04)),_.rotation.set(0,xt,0),_.updateMatrix(),q.setMatrixAt(nt,_.matrix)}q.instanceMatrix.needsUpdate=!0,q.computeBoundingSphere(),a.add(q);const W=new R(new de(.32,.52,.24,12),s.marble);W.position.y=7.86;const ut=new R(new de(.24,.3,.12,12),s.goldTrim);ut.position.y=8.01;const ot=new R(new Nn([new k(0,0),new k(.14,.04),new k(.23,.16),new k(.19,.3),new k(.08,.42),new k(0,.48)],12),s.agedBronze);ot.position.y=7.92,ot.castShadow=!0,a.add(W,ut,ot);const $=new Je({transparent:!0,depthWrite:!1,side:yn,uniforms:{uTime:{value:0},uSunDir:{value:new F(.5,.7,.3).normalize()},uSunColor:{value:new $t(16773588)}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vNormal = normalize(mat3(modelMatrix) * normal);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vWorldPos;
      void main() {
        float flow1 = sin(vUv.x * 26.0 - uTime * 11.0 + vUv.y * 6.283) * 0.5 + 0.5;
        float flow2 = sin(vUv.x * 42.0 - uTime * 15.5 - vUv.y * 12.566) * 0.5 + 0.5;
        float foam = pow(flow1 * 0.65 + flow2 * 0.35, 1.8);
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - abs(dot(viewDir, normalize(vNormal))), 2.2);
        vec3 baseWater = vec3(0.32, 0.78, 0.84);
        vec3 whiteFoam = vec3(0.92, 0.98, 1.0);
        vec3 col = mix(baseWater, whiteFoam, clamp(foam * 0.72 + fresnel * 0.45, 0.0, 1.0));
        col += uSunColor * fresnel * 0.25;
        float alpha = clamp(0.46 + foam * 0.32 + fresnel * 0.22, 0.35, 0.9);
        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `});t.waterMaterials.push($);const P=[],bt=[];for(const nt of G){const xt=Math.sin(nt.angle),ft=Math.cos(nt.angle),yt=.74,Bt=1.24,Ft=.14;P.push({ox:nt.x,oy:nt.y,oz:nt.z,dx:xt,dz:ft,reach:yt,endY:Bt,arcLift:Ft});const Vt=[];for(let It=0;It<=10;It++){const mt=It/10,Ot=yt*mt,Wt=nt.y+(Bt-nt.y)*(mt*mt)+Math.sin(mt*Math.PI)*Ft;Vt.push(new F(nt.x+xt*Ot,Wt,nt.z+ft*Ot))}const Z=new Us(Vt);bt.push(new Wa(Z,14,.042,6,!1).toNonIndexed())}for(const nt of Rt){const xt=Math.sin(nt.angle),ft=Math.cos(nt.angle),yt=.85,Bt=.66,Ft=.1;P.push({ox:nt.x,oy:nt.y,oz:nt.z,dx:xt,dz:ft,reach:yt,endY:Bt,arcLift:Ft});const Vt=[];for(let It=0;It<=10;It++){const mt=It/10,Ot=yt*mt,Wt=nt.y+(Bt-nt.y)*(mt*mt)+Math.sin(mt*Math.PI)*Ft;Vt.push(new F(nt.x+xt*Ot,Wt,nt.z+ft*Ot))}const Z=new Us(Vt);bt.push(new Wa(Z,12,.055,6,!1).toNonIndexed())}const Pt=ln(bt);if(Pt){const nt=new R(Pt,$);a.add(nt)}const L=new vo({color:15137791,transparent:!0,opacity:.65,depthWrite:!1}),b=new Jn(.12,.24,16);b.rotateX(-Math.PI/2);const O=new Jt(b,L,P.length);a.add(O);const H=224,J=new ks(.036,0),Tt=new vo({color:14678527,transparent:!0,opacity:.82,depthWrite:!1}),St=new Jt(J,Tt,H);a.add(St);const ct=new Float32Array(H*3);for(let nt=0;nt<H;nt++)ct[nt*3]=nt%P.length,ct[nt*3+1]=nt*.6180339887%1,ct[nt*3+2]=Math.sin(nt*17.31)*.08;const ht=new ge;t.addUpdatable({update:nt=>{for(let xt=0;xt<P.length;xt++){const ft=P[xt],Bt=.65+(nt*1.85+xt*.29)%1*1.45;ht.position.set(ft.ox+ft.dx*ft.reach,ft.endY+.025,ft.oz+ft.dz*ft.reach),ht.rotation.set(0,0,0),ht.scale.set(Bt,1,Bt),ht.updateMatrix(),O.setMatrixAt(xt,ht.matrix)}O.instanceMatrix.needsUpdate=!0;for(let xt=0;xt<H;xt++){const ft=P[ct[xt*3]|0],yt=(nt*1.35+ct[xt*3+1])%1,Bt=ct[xt*3+2];if(yt<.72){const Ft=yt/.72,Vt=ft.reach*Ft,Z=ft.oy+(ft.endY-ft.oy)*(Ft*Ft)+Math.sin(Ft*Math.PI)*ft.arcLift,It=-ft.dz*Bt*(.4+Ft),mt=ft.dx*Bt*(.4+Ft);ht.position.set(ft.ox+ft.dx*Vt+It,Z,ft.oz+ft.dz*Vt+mt),ht.scale.setScalar(.85+Math.sin(Ft*Math.PI)*.45)}else{const Ft=(yt-.72)/.28,Vt=Math.sin(Ft*Math.PI)*(.22+Math.abs(Bt)*1.8),Z=Ft*.34,It=ft.ox+ft.dx*ft.reach,mt=ft.oz+ft.dz*ft.reach;ht.position.set(It+(ft.dx*.4+Bt*4)*Z,ft.endY+.04+Vt,mt+(ft.dz*.4-Bt*4)*Z),ht.scale.setScalar(1-Ft*.55)}ht.updateMatrix(),St.setMatrixAt(xt,ht.matrix)}St.instanceMatrix.needsUpdate=!0}}),i.add(a),[[1,1],[-1,1],[-1,-1],[1,-1]].forEach(([nt,xt])=>{Be(new F(e+nt*6.45,n,o+xt*6.45),1.05,s,t,i)}),t.addCylCollider(e,o,7.6,n-.2,n+8.6)}function z1(i,t){const e=new be;e.name="KibyraAgoraAndFountain";const n=So(),o=6.53;lo(e,34,76,-9,29,o,2.6,n.romanPaving,10),Nr(e,36.2,75.5,-5.4,25.4,o,n.romanPaving,[],11),t.addFlatWalkable(34,76,-9,29,6.55,1),Ki(e,t,{xStart:36,xEnd:73.5,colZ:-7,backZ:-9.3,floorY:o,colHeight:4.5,colRadius:.3,colStep:3.4,order:"doric",colMat:n.limestone,wallMat:n.weatheredLimestone,mats:n,hasBackWall:!0,roofSlopesTowardNorth:!1}),Ki(e,t,{xStart:36,xEnd:44.5,colZ:27,backZ:29.3,floorY:o,colHeight:4.5,colRadius:.3,colStep:3,order:"doric",colMat:n.limestone,wallMat:n.weatheredLimestone,mats:n,hasBackWall:!0,roofSlopesTowardNorth:!0}),Ki(e,t,{xStart:55.5,xEnd:73.5,colZ:27,backZ:29.3,floorY:o,colHeight:4.5,colRadius:.3,colStep:3.3,order:"doric",colMat:n.limestone,wallMat:n.weatheredLimestone,mats:n,hasBackWall:!0,roofSlopesTowardNorth:!0}),[[75.4,-3.225,11.55],[75.4,23.225,11.55]].forEach(([u,f,g])=>{const x=new R(We(new z(.9,1.15,g),.9,1.15,g,4),n.limestone);x.position.set(u,o+.575,f),x.castShadow=!0,x.receiveShadow=!0,e.add(x),t.addCenteredBoxCollider(u,o+.6,f,1,1.4,g)}),[3.2,16.8].forEach(u=>{const f=new R(We(new z(1.62,.34,1.62),1.62,.34,1.62,4),n.weatheredLimestone);f.position.set(75.4,o+.14,u),f.castShadow=!0,f.receiveShadow=!0,e.add(f);const g=new R(We(new z(1.3,5.2,1.3),1.3,5.2,1.3,4),n.limestone);g.position.set(75.4,o+2.6,u),g.castShadow=!0,g.receiveShadow=!0,g.matrixAutoUpdate=!1,g.updateMatrix(),e.add(g);const x=en(1.48,1.48,.58,n.marble);x.position.set(75.4,o+5.2,u),e.add(x);const p=new R(We(new z(1.52,.14,1.52),1.52,.14,1.52,4),n.polishedMarble);p.position.set(75.4,o+5.85,u),p.castShadow=!0,p.receiveShadow=!0,e.add(p),Be(new F(75.4,o+5.92,u),.96,n,t,e),t.addCenteredBoxCollider(75.4,o+2.9,u,1.58,6,1.58)}),[41.5,49,57.5,65.5].forEach(u=>{Xa(u,o,-3.6,0,n,e,t)}),[39.8,59.5].forEach(u=>{Xa(u,o,23.8,Math.PI,n,e,t)}),lc(e,[{x:39.2,y:o,z:-3.2,scale:.95},{x:39.8,y:o,z:-4.1,scale:1.08},{x:43.9,y:o,z:-3.4,scale:.85},{x:44.5,y:o,z:-3.8,scale:1.02},{x:46.8,y:o,z:-3.2,scale:.9},{x:51.3,y:o,z:-3.5,scale:1.1},{x:55.2,y:o,z:-3.4,scale:.95},{x:60,y:o,z:-3.9,scale:1.05},{x:63.2,y:o,z:-3.2,scale:.88},{x:68,y:o,z:-3.6,scale:1.12},{x:68.7,y:o,z:-3.1,scale:.92},{x:37.5,y:o,z:23.6,scale:1},{x:38.2,y:o,z:24.4,scale:.86},{x:42.3,y:o,z:23.5,scale:1.06},{x:57.1,y:o,z:23.9,scale:.94},{x:62.1,y:o,z:23.6,scale:1.1},{x:62.8,y:o,z:24.2,scale:.9},{x:71.2,y:o,z:20.4,scale:1.04},{x:71.9,y:o,z:21.1,scale:.88}],n.terracotta),k1(e,t,67.5,o,21.4,n),zn(46,o,3.6,.95,n,e,!0,t),zn(63,o,3.6,.95,n,e,!0,t),zn(46,o,16.4,.95,n,e,!0,t),zn(63,o,16.4,.95,n,e,!0,t),Be(new F(73.8,o,3.8),1,n,t,e),Be(new F(73.8,o,16.2),1,n,t,e),zi(e,t,{startX:36,startY:6.53,startZ:10,endX:32,endY:9.53,endZ:10,width:14,stepCount:12,material:n.limestone,cheeksMaterial:n.weatheredLimestone,priority:3}),Aa(e,t,34,-9,2.5,6.1,10.35,1.5,n),Aa(e,t,34,17.5,29,6.1,10.35,1.5,n);const s=9.53;lo(e,-4.5,32.05,-9,29,s,2.6,n.romanPaving,10),lo(e,32.05,34,-9,2.7,s,2.6,n.romanPaving,10),lo(e,32.05,34,17.3,29,s,2.6,n.romanPaving,10),Nr(e,-2.2,31.6,-5.4,25.4,s,n.romanPaving,[{minX:9.2,maxX:20.8,minZ:4.2,maxZ:15.8}],29),t.addFlatWalkable(-4.5,32.2,-9,29,9.55,1),t.addFlatWalkable(32,34,-9,2.8,9.55,1),t.addFlatWalkable(32,34,17.2,29,9.55,1),Ki(e,t,{xStart:.5,xEnd:11.5,colZ:-7.2,backZ:-9.2,floorY:s,colHeight:5,colRadius:.33,colStep:3.6,order:"ionic",colMat:n.marble,wallMat:n.limestone,mats:n,hasBackWall:!1,roofSlopesTowardNorth:!1}),Ki(e,t,{xStart:18.5,xEnd:31.5,colZ:-7.2,backZ:-9.2,floorY:s,colHeight:5,colRadius:.33,colStep:3.3,order:"ionic",colMat:n.marble,wallMat:n.limestone,mats:n,hasBackWall:!1,roofSlopesTowardNorth:!1}),Ki(e,t,{xStart:4,xEnd:31.5,colZ:27.2,backZ:29.2,floorY:s,colHeight:5,colRadius:.33,colStep:3.4,order:"ionic",colMat:n.marble,wallMat:n.limestone,mats:n,hasBackWall:!0,roofSlopesTowardNorth:!0});const a=new R(We(new z(11.4,.04,11.4),11.4,.04,11.4,4),n.marble);a.position.set(15,s+.005,10),a.receiveShadow=!0,a.matrixAutoUpdate=!1,a.updateMatrix(),e.add(a);const r=new R(new jn(4.4,32),n.polishedMarble);r.rotation.x=-Math.PI/2,r.position.set(15,s+.028,10),r.receiveShadow=!0,e.add(r);const l=new R(new Jn(3.8,4.4,32),n.porphyryMarble);l.rotation.x=-Math.PI/2,l.position.set(15,s+.032,10),l.receiveShadow=!0,e.add(l);const c=new R(new jn(1.5,24),n.serpentineMarble);c.rotation.x=-Math.PI/2,c.position.set(15,s+.034,10),c.receiveShadow=!0,e.add(c),[7.5,15,22.5].forEach(u=>{Ah(e,t,u,s,1.4,0,n),Ah(e,t,u,s,18.6,Math.PI,n)}),zn(8.5,s,3.8,1,n,e,!0,t),zn(21.5,s,3.8,1,n,e,!0,t),zn(8.5,s,16.2,1,n,e,!0,t),zn(21.5,s,16.2,1,n,e,!0,t),Be(new F(10.5,s,5.5),1,n,t,e),Be(new F(19.5,s,5.5),1,n,t,e),Be(new F(10.5,s,14.5),1,n,t,e),Be(new F(19.5,s,14.5),1,n,t,e),zi(e,t,{startX:-2.5,startY:9.53,startZ:10,endX:-6.5,endY:12.53,endZ:10,width:14,stepCount:12,material:n.marble,cheeksMaterial:n.limestone,priority:3}),Aa(e,t,-4.5,-9,2.5,9.1,13.35,1.4,n),Aa(e,t,-4.5,17.5,29,9.1,13.35,1.4,n);const d=12.53;lo(e,-40,-6.45,-9,29,d,2.6,n.romanPaving,10),lo(e,-6.45,-4.5,-9,2.7,d,2.6,n.romanPaving,10),lo(e,-6.45,-4.5,17.3,29,d,2.6,n.romanPaving,10),Nr(e,-35.8,-6.8,-5.4,25.4,d,n.romanPaving,[{cx:-22,cz:10,radius:7.9}],57),t.addFlatWalkable(-40,-6.3,-9,29,12.55,1),t.addFlatWalkable(-6.4,-4.5,-9,2.8,12.55,1),t.addFlatWalkable(-6.4,-4.5,17.2,29,12.55,1),Ki(e,t,{xStart:-37.5,xEnd:-9.5,colZ:-7.2,backZ:-9.2,floorY:d,colHeight:5.5,colRadius:.34,colStep:3.5,order:"corinthian",colMat:n.marble,wallMat:n.limestone,mats:n,hasBackWall:!0,roofSlopesTowardNorth:!1}),Ki(e,t,{xStart:-37.5,xEnd:-9.5,colZ:27.2,backZ:29.2,floorY:d,colHeight:5.5,colRadius:.34,colStep:3.5,order:"corinthian",colMat:n.marble,wallMat:n.limestone,mats:n,hasBackWall:!0,roofSlopesTowardNorth:!0});const h=(u,f)=>{const g=Math.min(u,f),x=Math.max(u,f),p=x-g,m=(g+x)*.5,v=d+.22,w=new R(We(new z(3.4,.55,p+.8),3.4,.55,p+.8,6),n.limestone);w.position.set(-38.9,v-.275,m),w.receiveShadow=!0,w.castShadow=!0,e.add(w),t.addFlatWalkable(-40.5,-37.2,g-.3,x+.3,v+.02,2);const _=[],y=Math.max(2,Math.round(p/3.4)+1);for(let T=0;T<y;T++)_.push({x:-37.8,y:v,z:g+p*T/(y-1)});xn(e,_,"corinthian",5.5,.34,n.marble,t,!0);const S=en(p+.9,.88,.92,n.marble);S.rotation.y=Math.PI/2,S.position.set(-37.8,v+5.5,m),e.add(S);const E=new R(We(new z(.65,6.92,p+.8),.65,6.92,p+.8,5),n.limestone);E.position.set(-39.9,v+3.46,m),E.castShadow=!0,E.receiveShadow=!0,e.add(E),t.addCenteredBoxCollider(-39.9,v+3.46,m,.85,6.92,p+.8);const M=new R(We(new z(p+1.2,.22,3.6),p+1.2,.22,3.6,5),n.terracotta);M.position.set(-38.85,v+6.72,m),M.rotation.order="YXZ",M.rotation.y=Math.PI/2,M.rotation.x=.19,M.castShadow=!0,M.receiveShadow=!0,e.add(M)};return h(-5.5,5.5),h(14.5,25.5),Th(e,t,"nw",d,n),Th(e,t,"sw",d,n),F1(e,t,d,n),[-8.6,28.6].forEach(u=>{const f=new R(We(new z(4.2,.95,.48),4.2,.95,.48,4),n.limestone);f.position.set(-7.1,d+.475,u),f.castShadow=!0,f.receiveShadow=!0,e.add(f),u<0&&t.addCenteredBoxCollider(-7.1,d+.5,u,4.2,1.1,.55)}),O1(e,t,-22,d,10,n),t.landmarkPins.agora=new F(15,18,10),t.landmarkPins.fountain=new F(-22,23,10),i.add(e),e}function ke(i,t,e,n,o=6){const s=i.attributes.uv,a=i.attributes.normal;for(let r=0;r<s.count;r++){const l=Math.abs(a.getX(r)),c=Math.abs(a.getY(r)),d=s.getX(r),h=s.getY(r);l>.5?s.setXY(r,d*n/o,h*e/o):c>.5?s.setXY(r,d*t/o,h*n/o):s.setXY(r,d*t/o,h*e/o)}return s.needsUpdate=!0,i}function Ll(i,t,e,n,o,s,a,r=8){const l=s.length,c=n+1,d=new Float32Array(c*l*3),h=new Float32Array(c*l*2),u=[];for(let g=0;g<c;g++){const x=g/n,p=t+(e-t)*x,m=a(p);for(let v=0;v<l;v++){const w=g*l+v,_=s[v],y=o+_.u,S=i==="x"?p:y,E=i==="x"?y:p,M=m+_.dy;d[w*3]=S,d[w*3+1]=M,d[w*3+2]=E,h[w*2]=(p-t)/r,h[w*2+1]=(_.u+10)/r}}for(let g=0;g<n;g++)for(let x=0;x<l-1;x++){const p=g*l+x,m=(g+1)*l+x,v=(g+1)*l+(x+1),w=g*l+(x+1);i==="x"?u.push(p,w,m,m,w,v):u.push(p,m,w,w,m,v)}const f=new Ke;return f.setAttribute("position",new sn(d,3)),f.setAttribute("uv",new sn(h,2)),f.setIndex(u),f.computeVertexNormals(),f.computeBoundingSphere(),f}function Ca(i,t){const e=t.roadWidth*.5,n=.055,o=t.curbWidth??.36,s=t.curbHeight??.16,a=[{u:-e-.05,dy:-.35},{u:-e,dy:0},{u:-e*.5,dy:n*.75},{u:0,dy:n},{u:e*.5,dy:n*.75},{u:e,dy:0},{u:e+.05,dy:-.35}],r=Ll(t.axis,t.sStart,t.sEnd,t.segments,t.centerOrtho,a,t.heightFn,12),l=new R(r,t.mats.romanPaving);l.receiveShadow=!0,l.matrixAutoUpdate=!1,l.updateMatrix(),i.add(l),[-1,1].forEach(x=>{const p=x<0?-e-o:e,m=x<0?-e:e+o,v=[{u:p-.04,dy:-.35},{u:p,dy:s},{u:m,dy:s},{u:m+.04,dy:-.35}],w=Ll(t.axis,t.sStart,t.sEnd,t.segments,t.centerOrtho,v,t.heightFn,6),_=new R(w,t.mats.limestone);_.castShadow=!0,_.receiveShadow=!0,_.matrixAutoUpdate=!1,_.updateMatrix(),i.add(_)});const c=t.slabSpacing??1.85,d=Math.max(3,Math.round(t.roadWidth/1.85)),h=(t.roadWidth-.5)/d,u=Math.abs(t.sEnd-t.sStart),f=Math.floor(u/c),g=[];for(let x=0;x<f;x++){const p=t.sStart+(x+.5)/f*(t.sEnd-t.sStart),m=t.heightFn(p-.35),v=t.heightFn(p+.35),w=t.heightFn(p),_=Math.atan2(v-m,.7),y=x%2*.28;for(let S=0;S<d;S++){const E=-e+.25+(S+.5)*h+(S===0||S===d-1?0:(y-.14)*.35),M=Math.min(1,Math.abs(E)/e),T=n*(1-M*M),C=-(2*n*E)/(e*e),N=t.axis==="x"?p:t.centerOrtho+E,D=t.axis==="x"?t.centerOrtho+E:p,U=Math.abs(Math.sin(N*19.31+D*41.77)*43758.5453)%1,I=c*(.87+U*.08),B=h*(.87+U*3.7%1*.08);g.push({x:N,y:w+T-.008+(U-.5)*.005,z:D,pitchX:t.axis==="x"?-C:-_,rollZ:t.axis==="x"?_:C,sx:t.axis==="x"?I:B,sz:t.axis==="x"?B:I,tone:.9+U*.13})}}if(g.length>0){const x=ke(new z(1,.04,1),1.6,.04,1.6,3.5),p=new Jt(x,t.mats.romanPaving,g.length),m=new ge,v=new $t;for(let w=0;w<g.length;w++){const _=g[w];m.position.set(_.x,_.y,_.z),m.rotation.set(_.pitchX,0,_.rollZ),m.scale.set(_.sx,1,_.sz),m.updateMatrix(),p.setMatrixAt(w,m.matrix),v.setRGB(_.tone,_.tone*.98,_.tone*.95),p.setColorAt(w,v)}p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),p.computeBoundingSphere(),p.receiveShadow=!0,p.matrixAutoUpdate=!1,p.updateMatrix(),i.add(p)}}function G1(i,t,e,n,o=5){const s=n*.5,a=e-s,r=e+s,l=[],c=[],d=(S,E,M,T,C,N,D,U,I,B,Y,V,Q,G,j)=>{l.push(S,E,M,N,D,U,Y,V,Q),c.push(T,C,I,B,G,j)},h=[],u=[],f=[];for(let S=0;S<i.length-1;S++){const E=i[S],M=i[S+1],T=t[S],C=t[S+1],N=(E+M)*.5,D=(T+C)*.5;S===0&&(h.push(E),u.push(T),f.push(Math.min(ie(E,10),ie(E,e))-.65)),h.push(N,M),u.push(D,C),f.push(Math.min(ie(N,10),ie(N,e))-.65,Math.min(ie(M,10),ie(M,e))-.65)}for(let S=0;S<h.length-1;S++){const E=h[S],M=h[S+1],T=u[S],C=u[S+1],N=f[S],D=f[S+1],U=E/o,I=M/o;d(E,T,a,U,T/o,M,C,a,I,C/o,M,D,a,I,D/o),d(E,T,a,U,T/o,M,D,a,I,D/o,E,N,a,U,N/o),d(E,T,r,U,T/o,M,D,r,I,D/o,M,C,r,I,C/o),d(E,T,r,U,T/o,E,N,r,U,N/o,M,D,r,I,D/o),d(E,T,a,U,a/o,E,T,r,U,r/o,M,C,r,I,r/o),d(E,T,a,U,a/o,M,C,r,I,r/o,M,C,a,I,a/o)}const g=h[0],x=u[0],p=f[0];d(g,x,a,a/o,x/o,g,p,r,r/o,p/o,g,x,r,r/o,x/o),d(g,x,a,a/o,x/o,g,p,a,a/o,p/o,g,p,r,r/o,p/o);const m=h.length-1,v=h[m],w=u[m],_=f[m];d(v,w,a,a/o,w/o,v,w,r,r/o,w/o,v,_,r,r/o,_/o),d(v,w,a,a/o,w/o,v,_,r,r/o,_/o,v,_,a,a/o,_/o);const y=new Ke;return y.setAttribute("position",new Ee(l,3)),y.setAttribute("uv",new Ee(c,2)),y.computeVertexNormals(),y.computeBoundingSphere(),y}function Pa(i,t,e,n,o,s,a,r,l){const c=Math.min(e,n),d=Math.max(e,n),h=Math.min(s,a),u=Math.max(s,a),f=o<10,g=4.35,x=f?h-10-.34:h-10,p=f?u-10:u-10+.34,m=[{u:x-.06,dy:-.38},{u:x,dy:.18},{u:p,dy:.18},{u:p+.06,dy:-.38}],v=Ll("x",c-.6,d+.6,Math.max(8,Math.round((d-c)/2.2)),10,m,dt=>ie(dt,10),8),w=new R(v,l.limestone);w.receiveShadow=!0,w.castShadow=!0,w.matrixAutoUpdate=!1,w.updateMatrix(),i.add(w),t.addWalkable({minX:c-.6,maxX:d+.6,minZ:f?a-.05:s,maxZ:f?s:a+.05,priority:3,getHeight:dt=>ie(dt,10)+.19});const _=[];for(let dt=0;dt<r;dt++){const pt=c+(d-c)*dt/(r-1),Mt=ie(pt,10)+.18;_.push({x:pt,y:Mt,z:o})}xn(i,_,"ionic",g,.27,l.marble,t,!0);const y=Math.max(4,Math.round((d-c)/4.2)),S=(d-c)/y,E=Math.abs(a-o)+1.05,M=f?o-E*.42:o+E*.42,T=f?.18:-.18,C=[],N=[];for(let dt=0;dt<y;dt++){const pt=c+dt*S-(dt===0?.45:0),Mt=c+(dt+1)*S+(dt===y-1?.45:0),Nt=(pt+Mt)*.5,K=Mt-pt,it=ie(pt,10),_t=ie(Mt,10),Lt=it+.18+g,wt=_t+.18+g,Dt=(Lt+wt)*.5,Yt=Math.atan2(wt-Lt,K),lt=Math.hypot(K,wt-Lt)+.08;dt===0&&(C.push(pt),N.push(Lt+1.38)),C.push(Mt),N.push(wt+1.38),t.addBoxCollider(pt,Mt,Math.min(it,_t)-.5,Math.max(it,_t)+6.4,a-.42,a+.42);const rt=new be;rt.position.set(Nt,Dt,o),rt.rotation.z=Yt;const gt=new R(ke(new z(lt,.34,.62),lt,.34,.62,4),l.marble);gt.position.y=.17,gt.castShadow=!0,gt.receiveShadow=!0;const vt=new R(ke(new z(lt,.32,.68),lt,.32,.68,4),l.limestone);vt.position.y=.5,vt.castShadow=!0,vt.receiveShadow=!0;const q=new R(ke(new z(lt,.22,.86),lt,.22,.86,4),l.marble);q.position.y=.77,q.castShadow=!0,q.receiveShadow=!0,rt.add(gt,vt,q),i.add(rt);const W=new be;W.position.set(Nt,Dt+1.24,M),W.rotation.order="ZYX",W.rotation.z=Yt,W.rotation.x=T;const ut=new R(ke(new z(lt,.18,E),lt,.18,E,4.5),l.terracotta);ut.castShadow=!0,ut.receiveShadow=!0,W.add(ut);const ot=new R(new z(.18,.2,E*.94),l.darkWood);ot.position.y=-.16,W.add(ot),i.add(W)}const D=G1(C,N,a,.54,5),U=new R(D,l.weatheredLimestone);U.castShadow=!0,U.receiveShadow=!0,U.matrixAutoUpdate=!1,U.updateMatrix(),i.add(U);const I=g+1.46,B=ke(new z(.46,I,.22),.46,I,.22,4),Y=ke(new z(.58,.24,.28),.58,.24,.28,3),V=ke(new z(.6,.26,.3),.6,.26,.3,3),Q=new Jt(B,l.limestone,_.length),G=new Jt(Y,l.marble,_.length),j=new Jt(V,l.marble,_.length),st=new ge,Rt=a+(f?.31:-.31);_.forEach((dt,pt)=>{st.position.set(dt.x,dt.y-.1+I*.5,Rt),st.rotation.set(0,0,0),st.updateMatrix(),Q.setMatrixAt(pt,st.matrix),st.position.set(dt.x,dt.y+.1,Rt),st.updateMatrix(),G.setMatrixAt(pt,st.matrix),st.position.set(dt.x,dt.y+g+1.15,Rt),st.updateMatrix(),j.setMatrixAt(pt,st.matrix)}),[Q,G,j].forEach(dt=>{dt.castShadow=!0,dt.receiveShadow=!0,dt.instanceMatrix.needsUpdate=!0,dt.computeBoundingSphere(),i.add(dt)})}function H1(i,t,e){const n=new be;n.name="KibyraMountainAqueduct";const o=-110,s=-34,a=14,r=(s-o)/a,l=a+1,c=10,d=[],h=[];for(let q=0;q<l;q++){const W=o+q*r;d.push(W);const ut=q/a,$=ie(W,c)+3.65,P=16.65,bt=Math.max(ie(o,c)+3.6,33.4),Pt=bt+(P-bt)*(ut*(.86+.14*ut));h.push(Math.max(Pt,$))}h[l-1]=16.65;for(let q=l-2;q>=0;q--){const W=Math.max(ie(d[q],c),ie((d[q]+d[q+1])*.5,c));h[q]=Math.max(h[q],h[q+1]+.35,W+3.5)}const u=fo({shallowColor:6019294,deepColor:1469816,opacity:.9,waveScale:4.5,rippleSpeed:3.8});t.waterMaterials.push(u);const f=new z(2.05,.28,2.15),g=new Jt(f,e.marble,l),x=new ge;for(let q=0;q<l;q++){const W=d[q],ut=ie(W,c),ot=h[q],$=q<a?Math.min(ot,h[q+1]):ot,P=Math.min(ot-2.3,$-2.25),bt=ut-1.5,Pt=Math.max(1,P-bt),L=new R(ke(new z(1.72,Pt,1.88),1.72,Pt,1.88,4.5),e.weatheredLimestone);L.position.set(W,bt+Pt*.5,c),L.castShadow=!0,L.receiveShadow=!0,L.matrixAutoUpdate=!1,L.updateMatrix(),n.add(L);const b=new R(ke(new z(2.15,.9,2.3),2.15,.9,2.3,4),e.limestone);b.position.set(W,ut+.15,c),b.castShadow=!0,b.receiveShadow=!0,n.add(b),x.position.set(W,P+.14,c),x.updateMatrix(),g.setMatrixAt(q,x.matrix),W>=-45&&t.addCenteredBoxCollider(W,ut+Pt*.5,c,2,Pt+1,2.15)}g.instanceMatrix.needsUpdate=!0,g.computeBoundingSphere(),g.castShadow=!0,g.receiveShadow=!0,n.add(g);const p=1.72,m=(r+.16)*.5,v=1.76;for(let q=0;q<a;q++){const W=d[q],ut=d[q+1],ot=h[q],$=h[q+1],P=(W+ut)*.5,bt=(ot+$)*.5,Pt=ut-W,L=$-ot,b=Math.atan2(L,Pt),O=Math.hypot(Pt,L),H=Math.min(ot,$),J=H-3.05,Tt=H-2.22-J,St=new Ze;St.moveTo(-m,0),St.lineTo(-p,0),St.lineTo(-p,Tt),St.absarc(0,Tt,p,Math.PI,0,!0),St.lineTo(p,0),St.lineTo(m,0),St.lineTo(m,$-J-.12),St.lineTo(-m,ot-J-.12),St.closePath();const ct=new ze(St,{depth:v,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:1,curveSegments:16});ct.translate(0,0,-v*.5);const ht=new R(ct,e.limestone);ht.position.set(P,J,c),ht.castShadow=!0,ht.receiveShadow=!0,ht.matrixAutoUpdate=!1,ht.updateMatrix(),n.add(ht);const nt=new be;nt.position.set(P,bt,c),nt.rotation.z=b;const xt=new R(ke(new z(O+.2,.34,1.92),O+.2,.34,1.92,4),e.limestone);xt.position.y=-.17,xt.castShadow=!0,xt.receiveShadow=!0;const ft=new R(new z(O+.16,.08,1.02),e.romanBrick);ft.position.y=.02;const yt=ke(new z(O+.18,.72,.36),O+.18,.72,.36,4);[-.68,.68].forEach(Ft=>{const Vt=new R(yt,e.limestone);Vt.position.set(0,.36,Ft),Vt.castShadow=!0,Vt.receiveShadow=!0,nt.add(Vt)});const Bt=new R(new tn(O+.12,.96,8,2),u);Bt.rotation.x=-Math.PI/2,Bt.position.y=.34,nt.add(xt,ft,Bt),n.add(nt)}const w=-111.5,_=h[0],y=Math.min(ie(-113.6,7.8),ie(-113.6,12.2),ie(-109.6,7.8),ie(-109.6,12.2),ie(w,c)),S=Math.min(_-4.2,y-3.5),E=_+1.92,M=E-S,T=new R(ke(new z(.68,M,3.9),.68,M,3.9,4),e.weatheredLimestone);T.position.set(w-1.65,S+M*.5,c),T.castShadow=!0,T.receiveShadow=!0,n.add(T),[-1.8,1.8].forEach(q=>{const W=new R(ke(new z(3.98,M,.68),3.98,M,.68,4),e.weatheredLimestone);W.position.set(w,S+M*.5,c+q),W.castShadow=!0,W.receiveShadow=!0,n.add(W)});const C=_-.42,N=Math.max(.5,C-S),D=new R(ke(new z(.72,N,3.9),.72,N,3.9,4),e.weatheredLimestone);D.position.set(w+1.65,S+N*.5,c),D.castShadow=!0,D.receiveShadow=!0,n.add(D);const U=Se(3.9,E-C,.72,2.08,1.95,e.limestone);U.rotation.y=Math.PI/2,U.position.set(w+1.65,C,c),n.add(U);const I=ke(new z(.84,M+.06,.84),.84,M+.06,.84,4);[[-1.65,-1.8],[-1.65,1.8],[1.65,-1.8],[1.65,1.8]].forEach(([q,W])=>{const ut=new R(I,e.limestone);ut.position.set(w+q,S+(M+.06)*.5,c+W),ut.castShadow=!0,ut.receiveShadow=!0,n.add(ut)});const B=new R(ke(new z(4.3,.28,4.5),4.3,.28,4.5,4),e.limestone);B.position.set(w,E+.14,c),B.castShadow=!0,B.receiveShadow=!0,n.add(B);const Y=new R(new z(2.8,.35,3),e.darkStone);Y.position.set(w,_-.18,c),n.add(Y);const V=new R(new tn(2.85,2.8,4,4),u);V.rotation.x=-Math.PI/2,V.position.set(w+.15,_+.34,c),n.add(V);const Q=new R(new Ti(3.25,1.45,4),e.terracotta);Q.rotation.y=Math.PI/4,Q.position.set(w,E+.28+.725,c),Q.castShadow=!0,Q.receiveShadow=!0,n.add(Q);const G=12.53,j=new R(ke(new z(1.55,5.25,3.1),1.55,5.25,3.1,4),e.weatheredLimestone);j.position.set(s-.12,G+2.425,c),j.castShadow=!0,j.receiveShadow=!0,n.add(j);const st=Se(3.1,5.02,.96,1.72,3.95,e.marble);st.rotation.y=Math.PI/2,st.position.set(s+1.08,G,c),n.add(st);const Rt=new R(new z(.1,4.1,1.95),e.darkStone);Rt.position.set(s+.65,G+2.05,c),n.add(Rt),[-1.22,1.22].forEach(q=>{const W=new R(new z(.24,4.65,.42),e.marble);W.position.set(s+1.54,G+2.325,c+q),W.castShadow=!0,W.receiveShadow=!0,n.add(W);const ut=new R(new z(1.12,.24,.72),e.marble);ut.position.set(s+1.08,G+3.09,c+q*.9),ut.castShadow=!0,n.add(ut)});const dt=new R(new z(.32,.52,.56),e.marble);dt.position.set(s+.82,G+3.62,c),dt.castShadow=!0;const pt=new R(new de(.11,.14,.34,10),e.agedBronze);pt.rotation.z=Math.PI/2,pt.position.set(s+1.04,G+3.6,c),n.add(dt,pt);const Mt=new R(ke(new z(2.95,.42,3.45),2.95,.42,3.45,4),e.limestone);Mt.position.set(s+.34,G+5.22,c),Mt.castShadow=!0,Mt.receiveShadow=!0;const Nt=new R(ke(new z(3.25,.22,3.7),3.25,.22,3.7,4),e.marble);Nt.position.set(s+.34,G+5.54,c),Nt.castShadow=!0;const K=new R(new Ti(1.95,.72,4),e.terracotta);K.rotation.y=Math.PI/4,K.position.set(s+.34,G+6.01,c),K.castShadow=!0,n.add(Mt,Nt,K);const it=fo({shallowColor:10416375,deepColor:2527906,opacity:.9,waveScale:6.5,rippleSpeed:5.8});t.waterMaterials.push(it);const _t=new R(ke(new z(2.45,2,2.18),2.45,2,2.18,4),e.weatheredLimestone);_t.position.set(s+2.05,G+.85,c),_t.castShadow=!0,_t.receiveShadow=!0,n.add(_t);const Lt=[{xMin:s+.7,xMax:s+1.52,topY:G+3.12,botY:G+2.45,widthZ:1.64},{xMin:s+1.42,xMax:s+2.08,topY:G+2.38,botY:G+1.7,widthZ:1.72},{xMin:s+1.98,xMax:s+2.62,topY:G+1.65,botY:G+.95,widthZ:1.82},{xMin:s+2.52,xMax:s+3.16,topY:G+.98,botY:G-.1,widthZ:1.94}],wt=new R(new tn(.55,.56,2,4),it);wt.rotation.y=Math.PI/2,wt.position.set(s+1.18,G+3.38,c),n.add(wt),Lt.forEach((q,W)=>{const ut=q.xMax-q.xMin,ot=q.topY-q.botY,$=(q.xMin+q.xMax)*.5,P=new R(ke(new z(ut,ot,q.widthZ),ut,ot,q.widthZ,3.5),e.marble);P.position.set($,q.botY+ot*.5,c),P.castShadow=!0,P.receiveShadow=!0,n.add(P),[-1,1].forEach(O=>{const H=new R(ke(new z(ut+.06,.24,.22),ut,.24,.22,3),e.polishedMarble);H.position.set($,q.topY+.1,c+O*(q.widthZ*.5-.08)),H.castShadow=!0,n.add(H)});const bt=new R(new tn(ut+.04,q.widthZ-.36,4,4),it);bt.rotation.x=-Math.PI/2,bt.position.set($+.02,q.topY+.025,c),n.add(bt);const Pt=W<Lt.length-1?Lt[W+1].topY+.02:G+.85,L=Math.max(.18,q.topY+.025-Pt),b=new R(new tn(q.widthZ-.36,L+.04,4,4),it);b.rotation.y=Math.PI/2,b.position.set(q.xMax+.02,Pt+L*.5,c),n.add(b)});const Dt=new R(ke(new z(.96,.55,2.35),.96,.55,2.35,3.5),e.marble);Dt.position.set(s+3.6,G+.225,c),Dt.castShadow=!0,Dt.receiveShadow=!0,n.add(Dt),[-.98,.98].forEach(q=>{const W=new R(ke(new z(.96,.65,.36),.96,.65,.36,3.5),e.marble);W.position.set(s+3.6,G+.72,c+q),W.castShadow=!0,W.receiveShadow=!0,n.add(W)});const Yt=new R(new tn(.96,1.65,4,4),u);Yt.rotation.x=-Math.PI/2,Yt.position.set(s+3.6,G+.86,c),n.add(Yt);const lt=new R(ke(new z(.94,.9,1.56),.94,.9,1.56,3),e.weatheredLimestone);lt.position.set(s+4.46,G+.38,c),lt.castShadow=!0,lt.receiveShadow=!0,n.add(lt),[-.64,.64].forEach(q=>{const W=new R(ke(new z(.98,.32,.28),.98,.32,.28,3),e.marble);W.position.set(s+4.48,G+.9,c+q),W.castShadow=!0,W.receiveShadow=!0,n.add(W)});const rt=new R(ke(new z(.54,.18,1.64),.54,.18,1.64,3),e.limestone);rt.position.set(s+4.24,G+1.08,c),rt.castShadow=!0,rt.receiveShadow=!0,n.add(rt);const gt=new R(new tn(.98,1,4,2),u);gt.rotation.x=-Math.PI/2,gt.position.set(s+4.49,G+.87,c),n.add(gt);const vt=new R(new tn(1,.26,2,2),it);vt.rotation.y=Math.PI/2,vt.position.set(s+4.96,G+.76,c),n.add(vt),t.addBoxCollider(s-.95,s+4.15,G-.3,G+6.2,c-1.75,c+1.75),t.addBoxCollider(s+4,s+5.05,G-.3,G+1.4,c-.95,c+.95),i.add(n)}function V1(i,t){const e=new be;e.name="KibyraColonnadedStreet";const n=So();Ca(e,{axis:"x",sStart:76,sEnd:160,centerOrtho:10,roadWidth:10.5,segments:48,mats:n,heightFn:h=>ie(h,10)+.04,slabSpacing:1.9,curbWidth:.38,curbHeight:.16}),t.addWalkable({minX:75.8,maxX:160.2,minZ:4.35,maxZ:15.65,priority:2,getHeight:h=>ie(h,10)+.05}),Pa(e,t,77,101,4,4.75,1.45,8,n),Pa(e,t,77,101,16,15.25,18.55,8,n),Pa(e,t,109,146,4,4.75,1.45,12,n),Pa(e,t,109,146,16,15.25,18.55,12,n),[81,88,95,115,124].forEach(h=>{const u=ie(h,10)+.18;Xa(h,u,2.25,0,n,e,t)}),[82,91,98,118].forEach(h=>{const u=ie(h,10)+.18;Xa(h,u,17.75,Math.PI,n,e,t)});const o=[];[79.2,83.2,86.2,90.1,93.2,97.1,113.1,117.2,122.2,126.1].forEach((h,u)=>{const f=ie(h,10)+.18;o.push({x:h,y:f,z:u%2===0?2.55:2.9,scale:.88+u%3*.1})}),[80.2,84.3,89.2,93.2,96.2,100.1,116.1,120.2].forEach((h,u)=>{const f=ie(h,10)+.18;o.push({x:h,y:f,z:u%2===0?17.45:17.05,scale:.9+u%3*.08})}),lc(e,o,n.terracotta),[[83,4.9],[97,15.1],[114,4.9],[129,15.1],[142,4.9],[142,15.1]].forEach(([h,u])=>{Be(new F(h,ie(h,10)+.18,u),.95,n,t,e)}),Ca(e,{axis:"z",sStart:-28,sEnd:-8,centerOrtho:-2,roadWidth:7,segments:16,mats:n,heightFn:h=>ie(-2,h)+.04,slabSpacing:1.75}),t.addWalkable({minX:-5.5,maxX:1.5,minZ:-28,maxZ:-8,priority:2,getHeight:(h,u)=>ie(-2,u)+.05});const s=[];[-25,-18,-11].forEach(h=>{const u=ie(-2,h)+.04;s.push({x:-5.8,y:u,z:h},{x:1.8,y:u,z:h})}),xn(e,s,"doric",3.4,.24,n.limestone,t,!0),Be(new F(-5.2,ie(-2,-21)+.12,-21),.88,n,t,e),Be(new F(1.2,ie(-2,-13)+.12,-13),.88,n,t,e),Ca(e,{axis:"z",sStart:29,sEnd:108,centerOrtho:-2,roadWidth:7.5,segments:46,mats:n,heightFn:h=>ie(-2,h)+.04,slabSpacing:1.85}),t.addWalkable({minX:-5.75,maxX:1.75,minZ:29,maxZ:108,priority:2,getHeight:(h,u)=>ie(-2,u)+.05});const a=ie(-2,29)+.04,r=new R(ke(new z(5.8,.55,3.6),5.8,.55,3.6,5),n.romanPaving);r.position.set(-1.1,a-.275,27.8),r.receiveShadow=!0,r.castShadow=!0,e.add(r),t.addFlatWalkable(-3.9,1.8,25.8,29.4,a+.01,2);const l=new R(ke(new z(3.4,.45,2.6),3.4,.45,2.6,4),n.romanPaving);l.position.set(-5.8,(12.53+a)*.5-.225,29.6),l.rotation.z=Math.atan2(a-12.53,3.4),l.receiveShadow=!0,e.add(l),t.addWalkable({minX:-7.5,maxX:-4,minZ:28.4,maxZ:31,priority:2,getHeight:h=>{const u=Math.max(0,Math.min(1,(h- -7.5)/3.5));return 12.55+(a+.01-12.55)*u}}),zi(e,t,{startX:3.2,startY:9.53,startZ:27.2,endX:-.8,endY:a,endZ:27.2,width:3.6,stepCount:10,material:n.limestone,cheeksMaterial:n.weatheredLimestone,priority:3});const c=[];for(let h=38;h<=102;h+=12){const u=ie(-2,h)+.04;c.push({x:-6.1,y:u,z:h},{x:2.1,y:u,z:h})}xn(e,c,"ionic",3.6,.24,n.marble,t,!0),[44,68,94].forEach((h,u)=>{const f=u%2===0?-5.6:1.6;Be(new F(f,ie(-2,h)+.12,h),.9,n,t,e)}),Ca(e,{axis:"z",sStart:28,sEnd:52,centerOrtho:50,roadWidth:7.5,segments:18,mats:n,heightFn:h=>ie(50,h)+.04,slabSpacing:1.8}),t.addWalkable({minX:46.25,maxX:53.75,minZ:28,maxZ:52,priority:2,getHeight:(h,u)=>ie(50,u)+.05});const d=[];return[33,41,49].forEach(h=>{const u=ie(50,h)+.04;d.push({x:45.9,y:u,z:h},{x:54.1,y:u,z:h})}),xn(e,d,"doric",3.5,.24,n.limestone,t,!0),Be(new F(46.2,ie(50,37)+.12,37),.88,n,t,e),Be(new F(53.8,ie(50,45)+.12,45),.88,n,t,e),H1(e,t,n),t.landmarkPins.street=new F(89,13,10),i.add(e),e}function Ht(i,t,e,n,o,s,a,r,l=!0,c=!0){const d=new R(new z(t,e,n),r);return d.position.set(o,s,a),d.castShadow=l,d.receiveShadow=c,d.matrixAutoUpdate=!1,d.updateMatrix(),i.add(d),d}function Kt(i,t){i.matrixAutoUpdate=!1,i.updateMatrix(),t.add(i)}function Dl(i,t,e,n,o){const a=Math.max(1,Math.floor((n-e)/.44)),r=new z(.92,.44*.92,.56),l=new z(.56,.44*.92,.92),c=t.length*a,d=new Jt(r,o,Math.ceil(c/2)+t.length),h=new Jt(l,o,Math.ceil(c/2)+t.length),u=new ge;let f=0,g=0;for(const x of t)for(let p=0;p<a;p++){const m=e+(p+.5)*.44;p%2===0?(u.position.set(x.x+x.sx*.14,m,x.z),u.updateMatrix(),d.setMatrixAt(f++,u.matrix)):(u.position.set(x.x,m,x.z+x.sz*.14),u.updateMatrix(),h.setMatrixAt(g++,u.matrix))}d.count=f,h.count=g,[d,h].forEach(x=>{x.castShadow=!0,x.receiveShadow=!0,x.instanceMatrix.needsUpdate=!0,x.computeBoundingSphere(),i.add(x)})}function Ch(i,t,e,n,o,s){const a=new Float32Array(s*3),r=new Float32Array(s*3);for(let h=0;h<s;h++){const u=h*2.399963%(Math.PI*2),f=Math.sqrt(h*.6180339%1)*n;a[h*3]=i+Math.cos(u)*f,a[h*3+1]=t,a[h*3+2]=e+Math.sin(u)*f,r[h*3]=h*.37%1,r[h*3+1]=.65+h*.29%.7,r[h*3+2]=.7+h*.43%.9}const l=new Ke;l.setAttribute("position",new sn(a,3)),l.setAttribute("aSeed",new sn(r,3));const c=new Je({transparent:!0,depthWrite:!1,blending:qo,uniforms:{uTime:{value:0},uRise:{value:o}},vertexShader:`
      uniform float uTime;
      uniform float uRise;
      attribute vec3 aSeed;
      varying float vAlpha;
      varying float vWarmth;

      void main() {
        float life = fract(aSeed.x + uTime * 0.085 * aSeed.y);
        vec3 pos = position;
        pos.y += life * uRise;
        float swirlAngle = uTime * 0.6 + aSeed.x * 6.2831 + life * 2.4;
        float drift = (0.25 + life * 0.85) * 0.65;
        pos.x += cos(swirlAngle) * drift;
        pos.z += sin(swirlAngle) * drift;

        // Converge gently toward the oculus near top
        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        float sizeScale = mix(22.0, 62.0, life) * aSeed.z;
        gl_PointSize = clamp(sizeScale / max(1.0, -mvPosition.z) * 14.0, 4.0, 96.0);

        float fadeIn = smoothstep(0.0, 0.16, life);
        float fadeOut = 1.0 - smoothstep(0.55, 1.0, life);
        vAlpha = fadeIn * fadeOut * 0.28;
        vWarmth = 1.0 - life * 0.5;
      }
    `,fragmentShader:`
      varying float vAlpha;
      varying float vWarmth;

      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float dist = length(c) * 2.0;
        if (dist > 1.0) discard;
        float soft = pow(1.0 - dist, 2.2);
        vec3 col = mix(vec3(0.92, 0.94, 0.97), vec3(1.0, 0.95, 0.86), vWarmth);
        gl_FragColor = vec4(col, soft * vAlpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),d=new ec(l,c);return d.frustumCulled=!1,{points:d,material:c}}function W1(i,t,e){const n=new be;n.name="RomanBathComplex";const o=5,s=5.04,a=t.romanBrick.clone();a.side=yn;const r=t.limestone.clone();r.side=yn,Ht(n,24.4,.44,48.4,50,o-.18,78,t.romanPaving,!1,!0),Ht(n,14.8,.1,38,50.4,s-.045,78,t.arenaSand,!1,!0),Ht(n,10.5,.16,2,50,o-.05,53.5,t.romanPaving,!1,!0),Ht(n,35.8,.44,16.4,79.8,o-.18,62.4,t.marble,!1,!0),Ht(n,22.8,.44,31.6,73.2,o-.18,86.1,t.marble,!1,!0),Ht(n,16,.02,1.1,73,s+.004,72.2,t.porphyryMarble,!1,!0),Ht(n,16,.02,1.1,73,s+.004,83,t.porphyryMarble,!1,!0),Ht(n,15.2,.44,20.4,91.5,o-.18,82,t.romanPaving,!1,!0);const l=6.2,c=s+l*.5,d=s+l;Ht(n,8.6,l,.72,42.3,c,54,t.romanBrick),Ht(n,8.6,l,.72,57.7,c,54,t.romanBrick);const h=Se(6.8,l,.78,4.4,4.9,t.limestone);h.position.set(50,s,54),Kt(h,n);const u=ti(7.4,.95,1.5,t.limestone,t.marble);u.position.set(50,d,54),Kt(u,n),e.addBoxCollider(37.6,47.7,o,d,53.5,54.5),e.addBoxCollider(52.3,62.2,o,d,53.5,54.5),Ht(n,.72,l,21.6,38,c,64.8,t.romanBrick),Ht(n,.72,l,21.6,38,c,91.2,t.romanBrick);const f=Se(5,l,.78,3.4,4.4,t.limestone);f.position.set(38,s,78),f.rotation.y=Math.PI*.5,Kt(f,n),e.addBoxCollider(37.5,38.5,o,d,53.8,76.2),e.addBoxCollider(37.5,38.5,o,d,79.8,102.2),Ht(n,24.4,l,.74,50,c,102,t.romanBrick),e.addBoxCollider(37.6,62.2,o,d,101.5,102.5),Dl(n,[{x:38,z:54,sx:1,sz:1},{x:38,z:102,sx:1,sz:-1}],s,d,t.limestone);const g=[];[58.6,62.6,66.6,70.6,74.8,81.2,85.4,89.4,93.4,97.4].forEach(zt=>{g.push({x:42.6,y:s,z:zt}),g.push({x:58.2,y:s,z:zt})}),[46.5,54.3].forEach(zt=>{g.push({x:zt,y:s,z:58.6}),g.push({x:zt,y:s,z:97.4})}),xn(n,g,"ionic",4.9,.33,t.marble,e,!0);const p=s+4.9,m=en(40.2,.85,.72,t.limestone);m.rotation.y=Math.PI*.5,m.position.set(42.6,p,78.1),Kt(m,n);const v=en(40.2,.85,.72,t.limestone);v.rotation.y=Math.PI*.5,v.position.set(58.2,p,78.1),Kt(v,n);const w=en(16.4,.85,.72,t.limestone);w.position.set(50.4,p,58.6),Kt(w,n);const _=en(16.4,.85,.72,t.limestone);_.position.set(50.4,p,97.4),Kt(_,n);const y=new R(new z(5.2,.24,48.6),t.terracotta);y.position.set(40.3,p+.95,78),y.rotation.z=-.14,y.castShadow=!0,y.receiveShadow=!0,Kt(y,n);const S=new R(new z(4.4,.24,48.6),t.terracotta);S.position.set(60,p+.95,78),S.rotation.z=.14,S.castShadow=!0,S.receiveShadow=!0,Kt(S,n);const E=new R(new z(16.8,.24,5.2),t.terracotta);E.position.set(50.4,p+.95,56.3),E.rotation.x=.14,E.castShadow=!0,E.receiveShadow=!0,Kt(E,n);const M=new R(new z(16.8,.24,5.2),t.terracotta);M.position.set(50.4,p+.95,99.8),M.rotation.x=-.14,M.castShadow=!0,M.receiveShadow=!0,Kt(M,n);const T=46.1;Ht(n,3.2,.22,4.4,T,s+.11,78,t.limestone),Ht(n,2.8,.56,.32,T,s+.5,76,t.marble),Ht(n,2.8,.56,.32,T,s+.5,80,t.marble),Ht(n,.32,.56,3.7,T-1.24,s+.5,78,t.marble),Ht(n,.32,.56,3.7,T+1.24,s+.5,78,t.marble),Ht(n,2.2,.12,3.7,T,s+.25,78,t.serpentineMarble,!1,!0);const C=fo({shallowColor:6082515,deepColor:1797496,opacity:.85,waveScale:5.5,rippleSpeed:1.8});e.waterMaterials.push(C);const N=new R(new tn(2.16,3.66,8,8),C);N.rotation.x=-Math.PI*.5,N.position.set(T,s+.68,78),Kt(N,n),e.addCenteredBoxCollider(T,s+.5,78,3.3,1.2,4.5),[[39.5,64.5,0],[39.5,71.5,0],[39.5,84.5,0],[39.5,91.5,0],[46.5,100.3,Math.PI*.5],[54.3,100.3,Math.PI*.5]].forEach(([zt,re,fe])=>{const Le=new be;Le.position.set(zt,s,re),Le.rotation.y=fe,Ht(Le,.68,.14,2.8,0,.45,0,t.marble),Ht(Le,.52,.38,.32,0,.19,-1,t.limestone),Ht(Le,.52,.38,.32,0,.19,1,t.limestone),Kt(Le,n),fe===0?e.addCenteredBoxCollider(zt,s+.4,re,.8,.8,2.9):e.addCenteredBoxCollider(zt,s+.4,re,2.9,.8,.8)}),lc(n,[{x:39.2,y:s,z:56.2,scale:.95},{x:39.8,y:s,z:56.8,scale:.85},{x:39.1,y:s,z:57.5,scale:1.02},{x:39.2,y:s,z:98.8,scale:.92},{x:39.9,y:s,z:99.6,scale:1.05},{x:60.5,y:s,z:56.3,scale:.9},{x:60.7,y:s,z:99.1,scale:1},{x:59.8,y:s,z:99.7,scale:.88}],t.terracotta),[[44.2,60.4],[56.6,60.4],[44.2,95.8],[56.6,95.8]].forEach(([zt,re])=>{Be(new F(zt,s,re),1,t,e,n)});const U=8.4,I=s+U*.5,B=s+U;[[54.2,59.5],[65.5,74.5],[80.5,89.5],[95.5,101.8]].forEach(([zt,re])=>{const fe=re-zt,Le=(zt+re)*.5;Ht(n,.85,U,fe,62,I,Le,t.romanBrick),e.addBoxCollider(61.45,62.55,o,B,zt,re)}),[62.5,77.5,92.5].forEach(zt=>{const re=Se(6,U,.88,3.8,5.4,t.limestone);re.position.set(62,s,zt),re.rotation.y=Math.PI*.5,Kt(re,n),e.addBoxCollider(61.45,62.55,o,B,zt-3,zt-1.95),e.addBoxCollider(61.45,62.55,o,B,zt+1.95,zt+3)}),Ht(n,6.4,U,.85,65.2,I,54.4,t.romanBrick),Ht(n,5.2,U,.85,94.9,I,54.4,t.romanBrick),[71.6,80.5,89.4].forEach(zt=>{Ht(n,6.2,4.2,.85,zt,s+2.1,54.4,t.romanBrick);const re=Se(6.2,U-4.2,.82,3.2,3.2,t.limestone);re.position.set(zt,s+4.2,54.4),Kt(re,n)}),Ht(n,2.8,U,.85,76.05,I,54.4,t.romanBrick),Ht(n,2.8,U,.85,84.95,I,54.4,t.romanBrick),e.addBoxCollider(61.8,97.9,o,B,53.85,54.95),Ht(n,.85,U,17.6,97.5,I,63.2,t.romanBrick),e.addBoxCollider(96.95,98.05,o,B,54.2,72.2),zn(95.2,s,62.5,.92,t,n,!0,e),Ht(n,7.6,U,.78,66.2,I,70.4,t.romanBrick),Ht(n,8.2,U,.78,80.1,I,70.4,t.romanBrick),Ht(n,7.2,U,.75,93.9,I,71.8,t.romanBrick);const V=Se(6.4,U,.78,3.6,4.8,t.limestone);V.position.set(87.2,s,71.8),Kt(V,n);const Q=Se(6.2,U,.8,4,5.4,t.limestone);Q.position.set(73,s,70.4),Kt(Q,n),e.addBoxCollider(62.2,70.9,o,B,69.9,70.9),e.addBoxCollider(75.1,84.3,o,B,69.9,70.9),e.addBoxCollider(89.1,97.9,o,B,71.3,72.3),e.addBoxCollider(84,85.3,o,B,71.3,72.3);const G=8,j=new R(new de(G-.18,G-.18,35.4,24,1,!0,0,Math.PI),a);j.rotation.z=Math.PI*.5,j.position.set(79.75,B,62.4),j.castShadow=!0,j.receiveShadow=!0,Kt(j,n);const st=new R(new de(G+.22,G+.22,35.8,24,1,!0,0,Math.PI),t.terracotta);st.rotation.z=Math.PI*.5,st.position.set(79.75,B,62.4),st.castShadow=!0,st.receiveShadow=!0,Kt(st,n);const Rt=new mi(G-.38,.26,8,24,Math.PI);for(let zt=65.5;zt<=94;zt+=6.8){const re=new R(Rt,t.limestone);re.rotation.y=Math.PI*.5,re.position.set(zt,B,62.4),re.castShadow=!0,Kt(re,n)}const dt=new R(new jn(G,24,0,Math.PI),r);dt.rotation.y=-Math.PI*.5,dt.position.set(97.45,B,62.4),Kt(dt,n);const pt=new R(new jn(G,24,0,Math.PI),a);pt.rotation.y=Math.PI*.5,pt.position.set(62.05,B,62.4),Kt(pt,n);const Mt=s+.68;Ht(n,13.4,.68,.65,82,s+.34,58.6,t.marble),Ht(n,13.4,.68,.65,82,s+.34,66.2,t.marble),Ht(n,.65,.68,7.2,88.4,s+.34,62.4,t.marble),Ht(n,.8,.34,6.8,74.6,s+.17,62.4,t.marble),Ht(n,.65,.68,7.2,75.3,s+.34,62.4,t.marble),Ht(n,.65,.4,6.4,76.1,s+.2,62.4,t.marble),Ht(n,12.6,.1,7,82,s+.04,62.4,t.serpentineMarble,!1,!0);const Nt=fo({shallowColor:5559516,deepColor:1205882,opacity:.82,waveScale:4.4,rippleSpeed:1.4});e.waterMaterials.push(Nt);const K=new R(new tn(12.2,6.95,16,10),Nt);K.rotation.x=-Math.PI*.5,K.position.set(82,s+.56,62.4),Kt(K,n),e.addBoxCollider(75.2,88.8,o,Mt+.3,58.2,59),e.addBoxCollider(75.2,88.8,o,Mt+.3,65.8,66.6),e.addBoxCollider(88,88.8,o,Mt+.3,58.6,66.2),e.addFlatWalkable(74.2,87.9,59,65.8,s+.18,3),Be(new F(65.5,s,59),.95,t,e,n),Be(new F(65.5,s,65.8),.95,t,e,n),Ht(n,7.6,U,.78,66.2,I,84.8,t.romanBrick),Ht(n,7.6,U,.78,80.2,I,84.8,t.romanBrick);const it=Se(6.4,U,.8,4,5.4,t.limestone);it.position.set(73,s,84.8),Kt(it,n),e.addBoxCollider(62.2,70.9,o,B,84.3,85.3),e.addBoxCollider(75.1,84.3,o,B,84.3,85.3),[67.2,78.8].forEach(zt=>{const re=Se(3.8,4.8,.55,2.3,3.6,t.limestone);re.position.set(zt,s,71),Kt(re,n),Ht(n,2.1,.45,.65,zt,s+.225,71.15,t.marble);const fe=Se(3.8,4.8,.55,2.3,3.6,t.limestone);fe.position.set(zt,s,84.2),Kt(fe,n),Ht(n,2.1,.45,.65,zt,s+.225,84.05,t.marble)}),Ht(n,.75,U,4.2,84,I,72.5,t.romanBrick),Ht(n,.75,U,4.2,84,I,82.7,t.romanBrick);const _t=Se(6,U,.78,4.4,5.4,t.limestone);_t.position.set(84,s,77.6),_t.rotation.y=Math.PI*.5,Kt(_t,n),e.addBoxCollider(83.5,84.5,o,B,70.4,75.3),e.addBoxCollider(83.5,84.5,o,B,79.9,85),Ht(n,5.4,.58,4.2,73,s+.29,77.6,t.porphyryMarble),Ht(n,5.6,.14,4.4,73,s+.62,77.6,t.marble);const Lt=fo({shallowColor:6079672,deepColor:1729378,opacity:.87,waveScale:4.8,rippleSpeed:1.7});e.waterMaterials.push(Lt);const wt=new R(new tn(4.7,3.5,10,10),Lt);wt.rotation.x=-Math.PI*.5,wt.position.set(73,s+.7,77.6),Kt(wt,n),e.addCenteredBoxCollider(73,s+.5,77.6,5.7,1.2,4.5);const Dt=7.25,Yt=new R(new de(Dt-.16,Dt-.16,22,22,1,!0,0,Math.PI),a);Yt.rotation.z=Math.PI*.5,Yt.position.set(73,B,77.6),Yt.castShadow=!0,Yt.receiveShadow=!0,Kt(Yt,n);const lt=new R(new de(Dt+.2,Dt+.2,22.4,22,1,!0,0,Math.PI),t.terracotta);lt.rotation.z=Math.PI*.5,lt.position.set(73,B,77.6),lt.castShadow=!0,lt.receiveShadow=!0,Kt(lt,n);const rt=new mi(Dt-.34,.24,8,22,Math.PI);for(let zt=65.5;zt<=81.5;zt+=5.2){const re=new R(rt,t.limestone);re.rotation.y=Math.PI*.5,re.position.set(zt,B,77.6),re.castShadow=!0,Kt(re,n)}const gt=new R(new jn(Dt,22,0,Math.PI),a);gt.rotation.y=Math.PI*.5,gt.position.set(62.05,B,77.6),Kt(gt,n);const vt=new R(new jn(Dt,22,0,Math.PI),a);vt.rotation.y=-Math.PI*.5,vt.position.set(83.95,B,77.6),Kt(vt,n),Be(new F(65.5,s,74.2),.95,t,e,n),Be(new F(65.5,s,81),.95,t,e,n);const q=73,W=93.3;Ht(n,5.2,U,.85,64.6,I,101.8,t.romanBrick),Ht(n,5.2,U,.85,81.4,I,101.8,t.romanBrick),Ht(n,2.6,U,.85,73,I,101.8,t.romanBrick),[69.4,76.6].forEach(zt=>{Ht(n,4.6,3.6,.85,zt,s+1.8,101.8,t.romanBrick);const re=Se(4.6,U-3.6,.82,2.5,3.6,t.limestone);re.position.set(zt,s+3.6,101.8),Kt(re,n)}),e.addBoxCollider(61.8,84.5,o,B,101.3,102.3),Ht(n,.78,1.25,6.4,84,s+.625,88.3,t.marble);const ut=Se(6.2,U-1.25,.78,4,4.4,t.limestone);ut.position.set(84,s+1.25,88.3),ut.rotation.y=Math.PI*.5,Kt(ut,n),Ht(n,.82,U,10.6,84,I,96.5,t.romanBrick),e.addBoxCollider(83.5,84.5,o,B,84.8,101.9),[[63.8,86.4],[82.2,86.4],[63.8,100.2],[82.2,100.2]].forEach(([zt,re])=>{Ht(n,3.6,2.2,3.6,zt,B-.8,re,t.romanBrick)});const ot=8.4,$=B+.6,P=.25,bt=new R(new de(ot-.1,ot+.2,1.5,24,1,!0),a);bt.position.set(q,$-.5,W),Kt(bt,n);const Pt=new R(new de(ot+.35,ot+.55,1.6,24,1,!0),t.romanBrick);Pt.position.set(q,$-.5,W),Pt.castShadow=!0,Pt.receiveShadow=!0,Kt(Pt,n);const L=new R(new yi(ot-.12,32,16,0,Math.PI*2,P,Math.PI*.5-P),a);L.position.set(q,$,W),L.castShadow=!0,L.receiveShadow=!0,Kt(L,n);const b=new R(new yi(ot+.32,32,16,0,Math.PI*2,P,Math.PI*.5-P),t.terracotta);b.position.set(q,$,W),b.castShadow=!0,b.receiveShadow=!0,Kt(b,n);const O=$+ot*Math.cos(P),H=ot*Math.sin(P),J=new R(new mi(H+.12,.32,12,32),t.limestone);J.rotation.x=Math.PI*.5,J.position.set(q,O,W),J.castShadow=!0,Kt(J,n);const Tt=new Je({transparent:!0,depthWrite:!1,side:yn,blending:mo,uniforms:{uSunStrength:{value:.35}},vertexShader:`
      varying vec2 vUv;
      varying float vDist;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vDist = -mv.z;
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform float uSunStrength;
      varying vec2 vUv;
      varying float vDist;
      void main() {
        float vertical = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.65, vUv.y);
        float softEdge = sin(vUv.x * 3.14159265);
        float alpha = vertical * (0.56 + 0.44 * softEdge) * 0.14 * uSunStrength;
        gl_FragColor = vec4(1.0, 0.91, 0.72, alpha);
      }
    `}),St=O-(s+.7),ct=new de(H*.92,H*1.95,St,24,1,!0),ht=new R(ct,Tt);ht.position.set(q,s+.7+St*.5,W),Kt(ht,n);const nt=new R(new de(4.45,4.65,.26,28),t.limestone);nt.position.set(q,s+.13,W),nt.receiveShadow=!0,Kt(nt,n);const xt=new R(new de(4.2,4.3,.56,28,1,!0),t.marble);xt.position.set(q,s+.44,W),xt.castShadow=!0,xt.receiveShadow=!0,Kt(xt,n);const ft=new R(new mi(3.92,.32,10,28),t.porphyryMarble);ft.rotation.x=Math.PI*.5,ft.position.set(q,s+.66,W),ft.castShadow=!0,Kt(ft,n);const yt=fo({shallowColor:7069907,deepColor:1865844,opacity:.88,waveScale:5.8,rippleSpeed:2.3});e.waterMaterials.push(yt);const Bt=new R(new jn(3.88,28),yt);Bt.rotation.x=-Math.PI*.5,Bt.position.set(q,s+.62,W),Kt(Bt,n),e.addCylCollider(q,W,4.45,o,s+1.5);const Ft=Ch(q,s+.68,W,3.1,13.5,165);n.add(Ft.points),Be(new F(65.5,s,98.8),1,t,e,n),Be(new F(80.5,s,98.8),1,t,e,n),Dl(n,[{x:97.5,z:54.4,sx:-1,sz:1},{x:84,z:101.8,sx:-1,sz:-1}],s,B,t.limestone);const Vt=s+.04;Ht(n,9.8,.08,13.4,92.5,Vt,81.6,t.romanBrick,!1,!0),Ht(n,.38,.48,13.6,87.45,s+.24,81.6,t.limestone),Ht(n,10.2,.48,.38,92.5,s+.24,74.9,t.limestone),Ht(n,10.2,.48,.38,92.5,s+.24,88.3,t.limestone),e.addBoxCollider(87.2,97.9,o,s+1.2,74.6,88.6);const Z=s+.48,It=[],mt=new de(.065,.075,.04,8);mt.translate(0,.02,0);const Ot=new de(.032,.036,.56,8);Ot.translate(0,.28,0);const Wt=new yi(.046,8,6);Wt.translate(0,.57,0),It.push(mt.toNonIndexed(),Ot.toNonIndexed(),Wt.toNonIndexed());const At=ln(It)??Ot,se=[];for(let zt=0;zt<=8;zt++)se.push([87.45,74.9+zt*(13.4/8)]);for(let zt=1;zt<=6;zt++){const re=87.45+zt*1.625;se.push([re,74.9]),se.push([re,88.3])}const Zt=new Jt(At,t.agedBronze,se.length),ue=new ge;se.forEach(([zt,re],fe)=>{ue.position.set(zt,Z,re),ue.rotation.set(0,0,0),ue.updateMatrix(),Zt.setMatrixAt(fe,ue.matrix)}),Zt.instanceMatrix.needsUpdate=!0,Zt.computeBoundingSphere(),Zt.castShadow=!0,Zt.receiveShadow=!0,n.add(Zt),Ht(n,.08,.06,13.48,87.45,Z+.52,81.6,t.darkWood),Ht(n,9.8,.06,.08,92.35,Z+.52,74.9,t.darkWood),Ht(n,9.8,.06,.08,92.35,Z+.52,88.3,t.darkWood),Ht(n,.035,.035,13.4,87.45,Z+.27,81.6,t.agedBronze),Ht(n,9.75,.035,.035,92.325,Z+.27,74.9,t.agedBronze),Ht(n,9.75,.035,.035,92.325,Z+.27,88.3,t.agedBronze);const Ae=4.6,Qe=s+Ae,rn=.72,kn=Qe+rn;xn(n,[{x:85.8,y:s,z:91.6},{x:90.2,y:s,z:91.6},{x:94.6,y:s,z:91.6},{x:98.4,y:s,z:91.6}],"doric",Ae,.26,t.limestone,e,!0);const Vn=en(14.2,.74,rn,t.limestone);Vn.position.set(91.5,Qe,91.6),Kt(Vn,n);const Ct=3.2,Ut=kn-(s+Ct);Ht(n,.72,Ct,13.1,97.6,s+Ct*.5,78.35,t.romanBrick),Ht(n,.72,.58,1.8,97.6,s+Ct-.29,85.8,t.romanBrick),Ht(n,.72,Ct,5.1,97.6,s+Ct*.5,89.25,t.romanBrick),[73.8,77.8,81.8,85.8,89.8].forEach(zt=>{const re=Se(4,Ut,.7,2.4,1.75,t.limestone);re.position.set(97.6,s+Ct,zt),re.rotation.y=Math.PI*.5,Kt(re,n)}),e.addBoxCollider(97.1,98.2,o,s+5.6,71.8,91.8);const ae=71.8,me=92.2,ve=me-ae,Mn=(ae+me)*.5,Wn=12.96,ei=kn,ni=(Wn-ei)/(91.6-ae),Xn=Math.atan(ni),ii=ve/Math.cos(Xn),ai=ei+(91.6-Mn)*ni+.12/Math.cos(Xn),oi=new Ze;oi.moveTo(ae,kn),oi.lineTo(91.6,kn),oi.lineTo(91.6,kn+.22),oi.lineTo(ae,Wn+.22),oi.closePath();const ri=new ze(oi,{depth:.7,bevelEnabled:!1});ri.translate(0,0,-.35),ri.rotateY(-Math.PI*.5);const Ci=new R(ri,t.romanBrick);Ci.position.set(97.6,0,0),Ci.castShadow=!0,Ci.receiveShadow=!0,Kt(Ci,n);const Et=new z(.18,.24,ii-.14),kt=10,te=new Jt(Et,t.darkWood,kt);for(let zt=0;zt<kt;zt++)ue.position.set(85+zt*1.5,ai,Mn),ue.rotation.set(Xn,0,0),ue.updateMatrix(),te.setMatrixAt(zt,ue.matrix);te.instanceMatrix.needsUpdate=!0,te.computeBoundingSphere(),te.castShadow=!0,te.receiveShadow=!0,n.add(te);const A=new R(new z(15.2,.24,ii),t.terracotta);A.position.set(91.6,ai+.22/Math.cos(Xn),Mn),A.rotation.x=Xn,A.castShadow=!0,A.receiveShadow=!0,Kt(A,n);const X=[],tt=new z(.38,.08,.38);tt.translate(0,.04,0),X.push(tt.toNonIndexed());for(let zt=0;zt<7;zt++){const re=new z(.25,.085,.25);re.translate(0,.125+zt*.105,0),X.push(re.toNonIndexed())}const et=new z(.36,.08,.36);et.translate(0,.87,0),X.push(et.toNonIndexed());const at=ln(X)??new z(.3,.9,.3),qt=[];for(let zt=88.2;zt<=96.7;zt+=.94)for(let re=75.6;re<=87.5;re+=.94)qt.push([zt,re]);const Qt=new Jt(at,t.romanBrick,qt.length),Xt=new ge;qt.forEach(([zt,re],fe)=>{Xt.position.set(zt,Vt+.04,re),Xt.rotation.set(0,fe*17%4*.04,0),Xt.updateMatrix(),Qt.setMatrixAt(fe,Xt.matrix)}),Qt.instanceMatrix.needsUpdate=!0,Qt.computeBoundingSphere(),Qt.castShadow=!0,Qt.receiveShadow=!0,n.add(Qt);const oe=Vt+.95;Ht(n,9.2,.08,6.2,92.4,oe+.04,78.3,t.terracotta),Ht(n,4.4,.08,2.6,90,oe+.04,82.6,t.terracotta),Ht(n,8.8,.1,5.4,92.2,oe+.13,77.9,t.romanBrick),Ht(n,3.8,.1,2,89.7,oe+.13,81.6,t.romanBrick),Ht(n,8.4,.08,4.6,92,oe+.22,77.5,t.polishedMarble),Ht(n,3.2,.08,1.5,89.4,oe+.22,80.5,t.polishedMarble);const le=new z(.18,2.9,.28),xe=[];for(let zt=75.6;zt<=87.4;zt+=.36)xe.push([97.12,zt,0]);for(let zt=88.2;zt<=96.8;zt+=.36)xe.push([zt,75.22,Math.PI*.5]);const _e=new Jt(le,t.terracotta,xe.length);xe.forEach(([zt,re,fe],Le)=>{Xt.position.set(zt,Vt+1.48,re),Xt.rotation.set(0,fe,0),Xt.updateMatrix(),_e.setMatrixAt(Le,Xt.matrix)}),_e.instanceMatrix.needsUpdate=!0,_e.computeBoundingSphere(),_e.castShadow=!0,_e.receiveShadow=!0,n.add(_e);const ee=97.6,Ce=85.8,je=Se(3.2,2.6,1.6,1.7,1.85,t.romanBrick);je.position.set(ee,Vt,Ce),je.rotation.y=Math.PI*.5,Kt(je,n),Ht(n,1.6,.22,2.2,ee-.1,Vt+.11,Ce,t.darkStone);const Ye=new vo({color:16734740}),Fe=new R(new z(1.4,.16,1.25),Ye);Fe.position.set(ee-.35,Vt+.24,Ce),Kt(Fe,n);const wn=new de(.08,.09,1.1,8);[-.25,.15].forEach((zt,re)=>{const fe=new R(wn,t.darkWood);fe.rotation.z=Math.PI*.5,fe.rotation.y=re*.35-.15,fe.position.set(ee-.2,Vt+.34,Ce+zt),Kt(fe,n)});const ne=Cd();e.flameMaterials.push(ne);const mn=new tn(.95,1.1,2,5);mn.translate(0,.5,0);const Pe=new R(mn,ne);Pe.position.set(ee-.3,Vt+.26,Ce);const Tn=new R(mn,ne);Tn.position.set(ee-.3,Vt+.26,Ce),Tn.rotation.y=Math.PI*.5,n.add(Pe,Tn),e.addTorch({position:new F(ee-.8,Vt+.85,Ce),intensity:62,color:16739106,radius:16});const Yn=Ch(ee-.4,Vt+1.4,Ce,.65,5.2,42);n.add(Yn.points),e.addFlatWalkable(37.5,62.5,52.5,102.2,s,2),e.addFlatWalkable(62,97.6,54.4,71.8,s,2),e.addFlatWalkable(62,84.5,70.4,101.8,s,2),e.addFlatWalkable(84,99,72,92.5,s,2),e.addUpdatable({update(zt,re,fe){Ft.material.uniforms.uTime.value=zt,Yn.material.uniforms.uTime.value=zt*1.15,Tt.uniforms.uSunStrength.value=Math.max(.05,Math.min(.65,fe*.9+.12));const Le=.88+Math.sin(zt*7.2)*.12;Ye.color.setRGB(1*Le,.34*Le,.08)}}),e.landmarkPins.bath=new F(68,17,78),i.add(n)}function X1(i,t,e){const n=new be;n.name="CivicBasilica";const o=9.5,s=9.55,a=0,r=36,l=-32,c=-12,d=18,h=-22,u=t.romanBrick.clone();u.side=yn,Ht(n,36.4,.42,20.4,d,s-.21,h,t.romanPaving,!1,!0),Ht(n,27.5,.03,9.2,20.2,s-.008,h,t.marble,!1,!0),Ht(n,28.4,.02,.65,20.2,s-.004,-26.8,t.porphyryMarble,!1,!0),Ht(n,28.4,.02,.65,20.2,s-.004,-17.2,t.porphyryMarble,!1,!0),zi(n,e,{startX:d,startY:9.4,startZ:-10.5,endX:d,endY:9.47,endZ:-12.5,width:14,stepCount:3,material:t.marble,cheeksMaterial:t.limestone,priority:2}),e.addWalkable({minX:11,maxX:25,minZ:-12.5,maxZ:-10.5,priority:4,getHeight:(O,H)=>{const J=Math.max(0,Math.min(1,(-10.5-H)/2));return o+(s-o)*J}});const f=7.6,g=14/3;[0,1,2].forEach(O=>{const H=11+(O+.5)*g,J=Se(g,f,.85,3.25,5.5,t.limestone);J.position.set(H,s,c),Kt(J,n)}),e.addBoxCollider(15.25,16.05,o,s+f,c-.5,c+.5),e.addBoxCollider(19.95,20.75,o,s+f,c-.5,c+.5);const x=en(15.2,1.15,.92,t.limestone);x.position.set(d,s+f,c),Kt(x,n);const p=ti(15.6,1.05,2.4,t.limestone,t.marble);p.position.set(d,s+f+.92,c),Kt(p,n),[[0,11],[25,36]].forEach(([O,H])=>{const J=H-O,Tt=(O+H)*.5;Ht(n,J,2.8,.82,Tt,s+1.4,c,t.limestone);const St=Se(J*.5,f-2.8,.8,2.2,3.4,t.limestone);St.position.set(O+J*.25,s+2.8,c),Kt(St,n);const ct=Se(J*.5,f-2.8,.8,2.2,3.4,t.limestone);ct.position.set(O+J*.75,s+2.8,c),Kt(ct,n),e.addBoxCollider(O-.2,H+.2,o,s+f,c-.5,c+.5)}),Be(new F(9.8,o,-10.5),1,t,e,n),Be(new F(26.2,o,-10.5),1,t,e,n),zn(7.5,o,-10.4,.88,t,n,!0,e),zn(28.5,o,-10.4,.88,t,n,!0,e),Ht(n,36.4,3.2,.84,d,s+1.6,l,t.romanBrick);for(let O=3;O<=33;O+=6){const H=Se(6,f-3.2,.82,2.4,3.4,t.limestone);H.position.set(O,s+3.2,l),Kt(H,n)}e.addBoxCollider(a-.4,r+.4,o,s+f,l-.55,l+.55),Ht(n,.84,3.2,20.4,r,s+1.6,h,t.romanBrick),[-28.67,-22,-15.33].forEach(O=>{const H=Se(6.67,f-3.2,.82,2.6,3.5,t.limestone);H.position.set(r,s+3.2,O),H.rotation.y=Math.PI*.5,Kt(H,n)}),e.addBoxCollider(r-.55,r+.55,o,s+f,l-.3,c+.3),Ht(n,.84,f,6.8,a,s+f*.5,-28.8,t.romanBrick),Ht(n,.84,f,6.8,a,s+f*.5,-15.2,t.romanBrick),e.addBoxCollider(a-.55,a+.55,o,s+f,l-.3,-25.3),e.addBoxCollider(a-.55,a+.55,o,s+f,-18.7,c+.3),Dl(n,[{x:a,z:l,sx:1,sz:1},{x:a,z:c,sx:1,sz:-1},{x:r,z:l,sx:-1,sz:1},{x:r,z:c,sx:-1,sz:-1}],s,s+f,t.limestone);const m=6.8,v=[];for(let O=0;O<8;O++){const H=7.6+O*3.7;v.push({x:H,y:s,z:-26.8}),v.push({x:H,y:s,z:-17.2})}xn(n,v,"corinthian",m,.38,t.marble,e,!0);const w=s+m,_=en(30.2,.92,.95,t.limestone);_.position.set(20.9,w,-26.8),Kt(_,n);const y=en(30.2,.92,.95,t.limestone);y.position.set(20.9,w,-17.2),Kt(y,n);const S=w+.95,E=3.9;for(let O=0;O<8;O++){const H=7.6+O*3.7,J=Se(3.7,E,.62,2.2,3.1,t.limestone);J.position.set(H,S,-26.8),Kt(J,n);const Tt=Se(3.7,E,.62,2.2,3.1,t.limestone);Tt.position.set(H,S,-17.2),Kt(Tt,n)}const M=ti(10.4,.65,3.1,t.limestone,t.romanBrick);M.rotation.y=Math.PI*.5,M.position.set(6,S+E,h),Kt(M,n);const T=ti(10.4,.65,3.1,t.limestone,t.romanBrick);T.rotation.y=Math.PI*.5,T.position.set(35.8,S+E,h),Kt(T,n);const C=S+E,N=s+f,D=C-N;Ht(n,.65,D,10.4,6,N+D*.5,h,t.limestone),Ht(n,.8,.34,10.6,6,N+.17,h,t.limestone),Ht(n,2.5,D,.62,4.8,N+D*.5,-26.8,t.limestone),Ht(n,2.5,D,.62,4.8,N+D*.5,-17.2,t.limestone);const U=s+f+1.6,I=new R(new de(5.15,5.15,2.35,22,1,!0,0,Math.PI),u);I.rotation.z=Math.PI*.5,I.position.set(4.72,U,h),I.castShadow=!0,I.receiveShadow=!0,Kt(I,n);const B=new R(new de(5.52,5.52,2.4,22,1,!0,0,Math.PI),t.terracotta);B.rotation.z=Math.PI*.5,B.position.set(4.72,U,h),B.castShadow=!0,B.receiveShadow=!0,Kt(B,n);const Y=new Ze;Y.absarc(0,0,5.48,0,Math.PI,!1),Y.closePath();const V=new ze(Y,{depth:.3,bevelEnabled:!1,curveSegments:22});V.translate(0,0,-.15),V.rotateY(Math.PI*.5);const Q=new R(V,t.limestone);Q.position.set(5.76,U,h),Q.castShadow=!0,Q.receiveShadow=!0,Kt(Q,n),[-1,1].forEach(O=>{const H=new Ze;H.moveTo(-.2,-(h+O*5)),H.lineTo(3.6,-(h+O*5.05));const J=O<0?Math.PI+Math.acos(3.8/5.05):Math.PI-Math.acos(3.8/5.05),Tt=O<0?Math.PI*1.5:Math.PI*.5;for(let xt=1;xt<=8;xt++){const ft=Tt+(J-Tt)*(xt/8),yt=3.6+Math.cos(ft)*5.05,Bt=h+Math.sin(ft)*5.05;H.lineTo(yt,-Bt)}H.closePath();const St=new ze(H,{depth:.96,bevelEnabled:!1});St.rotateX(-Math.PI*.5);const ct=new R(St,t.romanBrick);ct.position.set(0,N,0),ct.castShadow=!0,ct.receiveShadow=!0,Kt(ct,n);const ht=new ze(H,{depth:.24,bevelEnabled:!1});ht.rotateX(-Math.PI*.5);const nt=new R(ht,t.terracotta);nt.position.set(0,N+.91,0),nt.castShadow=!0,nt.receiveShadow=!0,Kt(nt,n)});const G=new Ze;G.moveTo(-31.8,N),G.lineTo(-26.8,N),G.lineTo(-26.8,N+.89),G.closePath();const j=new ze(G,{depth:.8,bevelEnabled:!1});j.translate(0,0,-.4),j.rotateY(-Math.PI*.5);const st=new Ze;st.moveTo(-17.2,N),st.lineTo(-12.2,N),st.lineTo(-17.2,N+.87),st.closePath();const Rt=new ze(st,{depth:.8,bevelEnabled:!1});Rt.translate(0,0,-.4),Rt.rotateY(-Math.PI*.5),[a,r].forEach(O=>{const H=new R(j,t.romanBrick);H.position.set(O,0,0),H.castShadow=!0,H.receiveShadow=!0,Kt(H,n);const J=new R(Rt,t.romanBrick);J.position.set(O,0,0),J.castShadow=!0,J.receiveShadow=!0,Kt(J,n)});const dt=3.05,pt=9.6,Mt=Math.hypot(pt*.5+.4,dt),Nt=Math.atan2(dt,pt*.5),K=[],it=new z(.28,.34,pt+.4);it.translate(0,.17,0),K.push(it.toNonIndexed());const _t=new z(.24,dt-.15,.24);_t.translate(0,dt*.5,0),K.push(_t.toNonIndexed()),[-1,1].forEach(O=>{const H=new z(.24,.28,Mt);H.rotateX(-O*Nt),H.translate(0,dt*.5+.14,O*pt*.25),K.push(H.toNonIndexed());const J=new z(.18,.18,2.7);J.rotateX(O*.52),J.translate(0,1.05,O*1.45),K.push(J.toNonIndexed())});const Lt=ln(K)??new z(.3,.4,pt),wt=new Jt(Lt,t.darkWood,9),Dt=new ge;for(let O=0;O<9;O++)Dt.position.set(6.4+O*3.65,C-.1,h),Dt.updateMatrix(),wt.setMatrixAt(O,Dt.matrix);wt.instanceMatrix.needsUpdate=!0,wt.computeBoundingSphere(),wt.castShadow=!0,wt.receiveShadow=!0,n.add(wt);const Yt=Math.hypot(5.3,dt),lt=new R(new z(30.6,.26,Yt),t.terracotta);lt.position.set(21,C+dt*.5+.22,h-2.55),lt.rotation.x=-Nt,lt.castShadow=!0,lt.receiveShadow=!0,Kt(lt,n);const rt=new R(new z(30.6,.26,Yt),t.terracotta);rt.position.set(21,C+dt*.5+.22,h+2.55),rt.rotation.x=Nt,rt.castShadow=!0,rt.receiveShadow=!0,Kt(rt,n),Ht(n,30.8,.28,.48,21,C+dt+.24,h,t.limestone);const gt=new R(new z(36.4,.24,5.8),t.terracotta);gt.position.set(d,s+f+.52,-29.4),gt.rotation.x=-.18,gt.castShadow=!0,gt.receiveShadow=!0,Kt(gt,n);const vt=new z(.22,.26,5.6),q=new Jt(vt,t.darkWood,10);for(let O=0;O<10;O++)Dt.position.set(1.5+O*3.7,s+f+.42,-14.6),Dt.rotation.set(.16,0,0),Dt.updateMatrix(),q.setMatrixAt(O,Dt.matrix);q.instanceMatrix.needsUpdate=!0,q.computeBoundingSphere(),q.castShadow=!0,n.add(q);const W=new R(new z(36.4,.24,5.8),t.terracotta);W.position.set(d,s+f+.55,-14.6),W.rotation.x=.16,W.castShadow=!0,W.receiveShadow=!0,Kt(W,n),[[9.2,-25],[9.2,-19],[31,-25],[31,-19]].forEach(([O,H])=>{Be(new F(O,s,H),1,t,e,n)});const ut=10.4,ot=3.6,$=4.6,P=ut-s,bt=10;for(let O=0;O<bt;O++){const H=Math.PI*.5+(O+.5)/bt*Math.PI,J=ot+Math.cos(H)*5.05,Tt=h+Math.sin(H)*5.05;Ht(n,.85,f+1.8,1.85,J,s+(f+1.8)*.5,Tt,t.romanBrick);const St=n.children[n.children.length-1];St.rotation.y=-H,St.updateMatrix(),e.addCylCollider(J,Tt,.72,o,s+f+1.8)}const Pt=new R(new yi(5.15,22,12,-Math.PI*.5,Math.PI,0,Math.PI*.5),u);Pt.position.set(ot,s+f+1.6,h),Pt.castShadow=!0,Pt.receiveShadow=!0,Kt(Pt,n);const L=new R(new yi(5.52,22,12,-Math.PI*.5,Math.PI,0,Math.PI*.5),t.terracotta);L.position.set(ot,s+f+1.6,h),L.castShadow=!0,Kt(L,n);const b=new R(new de($,$+.14,P,24,1,!1,Math.PI,Math.PI),t.marble);b.position.set(ot,s+P*.5,h),b.castShadow=!0,b.receiveShadow=!0,Kt(b,n),Ht(n,.9,P,8.8,4,s+P*.5,h,t.marble),zi(n,e,{startX:5.9,startY:s,startZ:h,endX:4.2,endY:ut,endZ:h,width:6.4,stepCount:5,material:t.marble,cheeksMaterial:t.limestone,priority:3}),e.addWalkable({minX:ot-$,maxX:4.45,minZ:h-$,maxZ:h+$,priority:4,getHeight:(O,H)=>O>=3.6&&O<=4.45&&Math.abs(H-h)<=4.4||O<3.6&&Math.hypot(O-ot,H-h)<=$-.1?ut:null}),zn(1.4,ut,h,1,t,n,!0,e);for(let O=0;O<7;O++){const H=Math.PI*.64+O/6*(Math.PI*.72),J=ot+Math.cos(H)*3.75,Tt=h+Math.sin(H)*3.75,St=new R(new z(.66,.5,1.15),t.marble);St.position.set(J,ut+.25,Tt),St.rotation.y=-H,St.castShadow=!0,St.receiveShadow=!0,Kt(St,n),e.addCylCollider(J,Tt,.55,ut,ut+.8)}e.addFlatWalkable(a,r,l,c,s,2),e.landmarkPins.basilica=new F(18,21,-22),i.add(n)}function Y1(i,t){const e=new be;e.name="BathAndBasilicaGroup";const n=So();return W1(e,n,t),X1(e,n,t),i.add(e),e}class Os extends R{constructor(){const t=Os.SkyShader,e=new Je({name:t.name,uniforms:is.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:Bn,depthWrite:!1});super(new z(1,1,1),e),this.isSky=!0}}Os.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new F},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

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
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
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

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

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
			float zenithAngle = acos( max( 0.0, direction.y ) );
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
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function Qa(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Kn(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function Z1(i,t){const e=ie(i,t),n=ie(i+1.5,t),o=ie(i,t+1.5);return Math.hypot(n-e,o-e)/1.5}function Ra(i,t,e=.038){i.customProgramCacheKey=()=>`kibyra-wind-${e.toFixed(3)}`,i.onBeforeCompile=n=>{n.uniforms.uWindTime=t,n.vertexShader=`uniform float uWindTime;
`+n.vertexShader,n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
        float windPhase = instanceMatrix[3].x * 0.21 + instanceMatrix[3].z * 0.17;
      #else
        float windPhase = 0.0;
      #endif
      float windH = max(0.0, transformed.y - 1.1);
      float gust = sin(uWindTime * 1.45 + windPhase) * 0.65 + cos(uWindTime * 2.25 + windPhase * 1.6) * 0.35;
      transformed.x += gust * ${e.toFixed(4)} * windH;
      transformed.z += cos(uWindTime * 1.12 + windPhase * 1.3) * ${(e*.7).toFixed(4)} * windH;`)}}function q1(i,t,e){const n=new be;n.name="AnatolianFloraAndRocks";const o=Qa(202607),s=new ge,a=new $t,r=(ot,$,P,bt,Pt,L,b,O,H)=>{for(let J=0;J<48;J++){const Tt=ot+o()*($-ot),St=P+o()*(bt-P);if(u1(Tt,St,Math.max(3.2,Pt)))continue;const ct=Z1(Tt,St);if(ct<L||ct>b)continue;let ht=!1;for(let xt=0;xt<O.length;xt++){const ft=O[xt],yt=H+ft.r,Bt=Tt-ft.x,Ft=St-ft.z;if(Bt*Bt+Ft*Ft<yt*yt){ht=!0;break}}if(ht)continue;const nt=ie(Tt,St);return{x:Tt,y:nt,z:St,slope:ct}}return null},l=[],c=140,d=new de(.11,.25,3.6,7);d.translate(0,1.6,0);const h=[];[[.92,3.8,3.4],[.82,4,5.5],[.64,3.6,7.6],[.38,3,9.6]].forEach(([ot,$,P])=>{const bt=new Ti(ot,$,8,1);bt.translate(0,P,0),h.push(bt.toNonIndexed())});const f=ln(h)??new Ti(.9,9,8),g=new Ue({color:5390126,roughness:.94,metalness:0}),x=new Ue({color:16777215,roughness:.88,metalness:0});Ra(x,e,.032);const p=new Jt(d,g,c),m=new Jt(f,x,c);let v=0;for(let ot=0;ot<c;ot++){const $=r(-175,170,-220,195,3.8,0,.72,l,3.6);if(!$)continue;l.push({x:$.x,z:$.z,r:1.5});const P=.78+o()*.62,bt=P*(.88+o()*.22);s.position.set($.x,$.y-.2,$.z),s.rotation.set((o()-.5)*.05,o()*Math.PI*2,(o()-.5)*.05),s.scale.set(bt,P,bt),s.updateMatrix(),p.setMatrixAt(v,s.matrix),m.setMatrixAt(v,s.matrix),a.setHSL(.32+(o()-.5)*.04,.34+o()*.1,.16+o()*.07),m.setColorAt(v,a),Math.abs($.x)<140&&Math.abs($.z)<195&&t.addCylCollider($.x,$.z,.36*bt,$.y,$.y+4*P),v++}p.count=v,m.count=v,[p,m].forEach(ot=>{ot.castShadow=!0,ot.receiveShadow=!0,ot.instanceMatrix.needsUpdate=!0,ot.instanceColor&&(ot.instanceColor.needsUpdate=!0),ot.computeBoundingSphere(),n.add(ot)});const w=90,_=[],y=new de(.2,.34,6.2,7);y.rotateZ(.06),y.translate(.15,3,0),_.push(y.toNonIndexed()),[[.7,.45,.4,.45,0],[-.65,.38,-.35,-.35,.5],[.1,.42,.75,.1,-.55]].forEach(([ot,$,P,bt,Pt])=>{const L=new de(.11,.18,2.5,6);L.rotateZ(P),L.rotateX(bt),L.translate(ot,5.8+Pt*.2,$),_.push(L.toNonIndexed())});const S=ln(_)??new de(.2,.35,6.5,7),E=[];[[0,7.6,0,2.8,1.05],[1.4,7.2,.7,1.9,.85],[-1.35,7.15,.65,1.85,.85],[.5,7.25,-1.45,1.95,.88],[-.85,7.35,-1.1,1.75,.82],[0,8.2,0,2,.75]].forEach(([ot,$,P,bt,Pt])=>{const L=new uo(1,1);L.scale(bt,Pt,bt*.92),L.translate(ot,$,P),E.push(L.toNonIndexed())});const T=ln(E)??new yi(2.8,10,6),C=new Ue({color:6767918,roughness:.92,metalness:0}),N=new Ue({color:16777215,roughness:.86,metalness:0});Ra(N,e,.024);const D=new Jt(S,C,w),U=new Jt(T,N,w);let I=0;for(let ot=0;ot<w;ot++){const $=r(-178,168,-222,196,4.4,0,.65,l,5.2);if(!$)continue;l.push({x:$.x,z:$.z,r:2.8});const P=.82+o()*.48;s.position.set($.x,$.y-.25,$.z),s.rotation.set((o()-.5)*.05,o()*Math.PI*2,(o()-.5)*.05),s.scale.set(P,P*(.92+o()*.16),P),s.updateMatrix(),D.setMatrixAt(I,s.matrix),U.setMatrixAt(I,s.matrix),a.setHSL(.28+(o()-.5)*.04,.36+o()*.1,.22+o()*.08),U.setColorAt(I,a),Math.abs($.x)<140&&Math.abs($.z)<195&&t.addCylCollider($.x,$.z,.45*P,$.y,$.y+4.5*P),I++}D.count=I,U.count=I,[D,U].forEach(ot=>{ot.castShadow=!0,ot.receiveShadow=!0,ot.instanceMatrix.needsUpdate=!0,ot.instanceColor&&(ot.instanceColor.needsUpdate=!0),ot.computeBoundingSphere(),n.add(ot)});const B=72,Y=[],V=new de(.14,.24,2.2,6);V.rotateZ(.24),V.translate(-.18,1.05,0),Y.push(V.toNonIndexed());const Q=new de(.12,.2,2,6);Q.rotateZ(-.28),Q.rotateX(.18),Q.translate(.22,1,.1),Y.push(Q.toNonIndexed());const G=ln(Y)??new de(.16,.25,2.2,6),j=[];[[0,2.65,0,1.55,.95],[.85,2.45,.5,1.15,.78],[-.9,2.5,-.35,1.2,.82],[.15,2.55,-.85,1.1,.75]].forEach(([ot,$,P,bt,Pt])=>{const L=new ks(1,1);L.scale(bt,Pt,bt*.95),L.translate(ot,$,P),j.push(L.toNonIndexed())});const st=ln(j)??new ks(1.6,1),Rt=new Ue({color:6049858,roughness:.95,metalness:0}),dt=new Ue({color:16777215,roughness:.86,metalness:0});Ra(dt,e,.036);const pt=new Jt(G,Rt,B),Mt=new Jt(st,dt,B);let Nt=0;for(let ot=0;ot<B;ot++){const $=r(-172,172,-218,195,3.8,0,.68,l,3.8);if(!$)continue;l.push({x:$.x,z:$.z,r:1.9});const P=.8+o()*.55;s.position.set($.x,$.y-.18,$.z),s.rotation.set(0,o()*Math.PI*2,0),s.scale.set(P,P*(.9+o()*.2),P),s.updateMatrix(),pt.setMatrixAt(Nt,s.matrix),Mt.setMatrixAt(Nt,s.matrix),a.setHSL(.24+(o()-.5)*.04,.2+o()*.09,.38+o()*.09),Mt.setColorAt(Nt,a),Math.abs($.x)<135&&Math.abs($.z)<190&&t.addCylCollider($.x,$.z,.38*P,$.y,$.y+3*P),Nt++}pt.count=Nt,Mt.count=Nt,[pt,Mt].forEach(ot=>{ot.castShadow=!0,ot.receiveShadow=!0,ot.instanceMatrix.needsUpdate=!0,ot.instanceColor&&(ot.instanceColor.needsUpdate=!0),ot.computeBoundingSphere(),n.add(ot)});const K=118,it=[];[[0,.42,0,.78,.52],[.45,.34,.28,.56,.42],[-.42,.36,-.25,.58,.44]].forEach(([ot,$,P,bt,Pt])=>{const L=new uo(1,1);L.scale(bt,Pt,bt*.92),L.translate(ot,$,P),it.push(L.toNonIndexed())});const _t=ln(it)??new uo(.8,1),Lt=new Ue({color:16777215,roughness:.9,metalness:0});Ra(Lt,e,.045);const wt=new Jt(_t,Lt,K);let Dt=0;for(let ot=0;ot<K;ot++){const $=r(-178,174,-222,198,3.3,0,.85,l,.9);if(!$)continue;const P=.68+o()*.82;s.position.set($.x,$.y-.14,$.z),s.rotation.set((o()-.5)*.12,o()*Math.PI*2,(o()-.5)*.12),s.scale.set(P*(.9+o()*.3),P*(.8+o()*.3),P*(.9+o()*.3)),s.updateMatrix(),wt.setMatrixAt(Dt,s.matrix),a.setHSL(.22+(o()-.5)*.06,.25+o()*.14,.27+o()*.11),wt.setColorAt(Dt,a),Dt++}wt.count=Dt,wt.castShadow=!0,wt.receiveShadow=!0,wt.instanceMatrix.needsUpdate=!0,wt.instanceColor&&(wt.instanceColor.needsUpdate=!0),wt.computeBoundingSphere(),n.add(wt);const Yt=160,lt=new uo(1,1),rt=lt.attributes.position;for(let ot=0;ot<rt.count;ot++){let $=rt.getX(ot),P=rt.getY(ot),bt=rt.getZ(ot);const Pt=.88+.22*Math.sin($*3.1+bt*2.4+P*4.5);$*=Pt,bt*=.9+.18*Math.cos($*2.7-P*3.2),P=P<0?P*.62:P*(.78+.16*Math.sin($*4+bt*3.5)),rt.setXYZ(ot,$,P,bt)}lt.computeVertexNormals();const gt=Ad(),vt=new Ue({color:16777215,bumpMap:gt.bump,bumpScale:.18,roughness:.93,metalness:.02}),q=new Jt(lt,vt,Yt),W=[];let ut=0;for(let ot=0;ot<Yt;ot++){const $=ot<110?.08:.01,P=r(-180,175,-225,200,3.2,$,1.35,W,1.6);if(!P)continue;const bt=.75+o()*1.85,Pt=.48+o()*1.15,L=.75+o()*1.75;W.push({x:P.x,z:P.z,r:Math.max(bt,L)*.8}),s.position.set(P.x,P.y-Pt*.28,P.z),s.rotation.set((o()-.5)*.35,o()*Math.PI*2,(o()-.5)*.35),s.scale.set(bt,Pt,L),s.updateMatrix(),q.setMatrixAt(ut,s.matrix);const b=.62+o()*.22;a.setRGB(b*1.04,b*.96,b*.84),q.setColorAt(ut,a);const O=Math.max(bt,L)*.78;O>1&&Math.abs(P.x)<145&&Math.abs(P.z)<200&&t.addCylCollider(P.x,P.z,O,P.y-.5,P.y+Pt*1.1),ut++}q.count=ut,q.castShadow=!0,q.receiveShadow=!0,q.instanceMatrix.needsUpdate=!0,q.instanceColor&&(q.instanceColor.needsUpdate=!0),q.computeBoundingSphere(),n.add(q),i.add(n)}function K1(i){const e=new Float32Array(4800),n=new Float32Array(1600*3),o=new Float32Array(1600),s=new Float32Array(1600),a=Qa(889911),r=new $t;for(let h=0;h<1600;h++){const u=a(),f=a(),g=u*Math.PI*2,x=Math.acos(.03+.97*f),p=3400;e[h*3]=p*Math.sin(x)*Math.cos(g),e[h*3+1]=p*Math.cos(x),e[h*3+2]=p*Math.sin(x)*Math.sin(g);const m=a();m<.25?r.setRGB(.76,.85,1):m<.82?r.setRGB(.98,.97,.94):r.setRGB(1,.87,.72),n[h*3]=r.r,n[h*3+1]=r.g,n[h*3+2]=r.b,o[h]=1.6+Math.pow(a(),3)*4.4,s[h]=a()*Math.PI*2}const l=new Ke;l.setAttribute("position",new sn(e,3)),l.setAttribute("color",new sn(n,3)),l.setAttribute("aSize",new sn(o,1)),l.setAttribute("aPhase",new sn(s,1));const c=new Je({transparent:!0,depthWrite:!1,fog:!1,blending:mo,uniforms:{uTime:{value:0},uOpacity:{value:0}},vertexShader:`
      uniform float uTime;
      attribute float aSize;
      attribute float aPhase;
      attribute vec3 color;
      varying vec3 vColor;
      varying float vTwinkle;

      void main() {
        vColor = color;
        vTwinkle = 0.72 + 0.28 * sin(uTime * 1.9 + aPhase);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = aSize;
      }
    `,fragmentShader:`
      uniform float uOpacity;
      varying vec3 vColor;
      varying float vTwinkle;

      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c) * 2.0;
        if (d > 1.0) discard;
        float glow = pow(1.0 - d, 1.8);
        gl_FragColor = vec4(vColor * glow * vTwinkle, glow * uOpacity);
      }
    `}),d=new ec(l,c);return d.frustumCulled=!1,d.renderOrder=-1,i.add(d),{points:d,material:c}}function $1(i){const e=new Float32Array(1080),n=new Float32Array(360*3),o=Qa(445566);for(let l=0;l<360;l++){const c=-55+o()*170,d=-165+o()*340,h=ie(c,d);e[l*3]=c,e[l*3+1]=h+.8+o()*11.5,e[l*3+2]=d,n[l*3]=o()*Math.PI*2,n[l*3+1]=.4+o()*.9,n[l*3+2]=.6+o()*.9}const s=new Ke;s.setAttribute("position",new sn(e,3)),s.setAttribute("aSeed",new sn(n,3));const a=new Je({transparent:!0,depthWrite:!1,blending:mo,uniforms:{uTime:{value:0},uOpacity:{value:.45}},vertexShader:`
      uniform float uTime;
      attribute vec3 aSeed;
      varying float vAlpha;

      void main() {
        vec3 pos = position;
        float t = uTime * 0.32 * aSeed.y + aSeed.x;
        pos.x += sin(t) * 2.2;
        pos.y += cos(t * 0.73 + aSeed.x) * 0.95;
        pos.z += cos(t * 0.88) * 2.2;

        vec4 mv = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp((24.0 * aSeed.z) / max(2.0, -mv.z), 1.5, 8.5);
        float distFade = smoothstep(130.0, 20.0, -mv.z);
        vAlpha = distFade * (0.45 + 0.55 * sin(uTime * 1.4 + aSeed.x));
      }
    `,fragmentShader:`
      uniform float uOpacity;
      varying float vAlpha;

      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c) * 2.0;
        if (d > 1.0) discard;
        float soft = pow(1.0 - d, 2.0);
        gl_FragColor = vec4(1.0, 0.89, 0.64, soft * vAlpha * uOpacity);
      }
    `}),r=new ec(s,a);return r.frustumCulled=!1,i.add(r),{points:r,material:a}}function J1(i){const t=new be;t.name="AnatolianBirds";const e=[],n=new Ti(.11,.85,6);n.rotateX(Math.PI*.5),e.push(n.toNonIndexed());const o=new z(.32,.03,.36);o.translate(0,0,-.46),e.push(o.toNonIndexed());const s=ln(e)??new z(.16,.1,.85),a=new Ze;a.moveTo(0,.18),a.lineTo(.65,.24),a.lineTo(1.18,.04),a.lineTo(1.12,-.14),a.lineTo(.45,-.12),a.lineTo(0,-.16),a.closePath();const r=new ze(a,{depth:.03,bevelEnabled:!1});r.rotateX(Math.PI*.5);const l=r.clone();l.scale(-1,1,1);const c=new Ue({color:2761759,roughness:.85,metalness:.05,side:yn}),d=[{cx:-12,cz:132,y:42,rx:32,rz:26},{cx:18,cz:8,y:38,rx:38,rz:30},{cx:88,cz:48,y:36,rx:42,rz:36},{cx:-22,cz:-105,y:46,rx:36,rz:44}],h=[],u=Qa(918273);for(let g=0;g<14;g++){const x=d[g%d.length],p=new be,m=new R(s,c),v=new R(r,c),w=new R(l,c);p.add(m,v,w);const _=.85+u()*.45;p.scale.setScalar(_),t.add(p),h.push({root:p,leftWing:v,rightWing:w,centerX:x.cx+(u()-.5)*14,centerZ:x.cz+(u()-.5)*14,baseY:x.y+(u()-.5)*10,radiusX:x.rx*(.75+u()*.5),radiusZ:x.rz*(.75+u()*.5),angularSpeed:(.14+u()*.09)*(g%2===0?1:-1),phase:u()*Math.PI*2,flapOffset:u()*Math.PI*2,flapSpeed:5.8+u()*2.2})}return i.add(t),{group:t,updateBirds:g=>{for(let x=0;x<h.length;x++){const p=h[x],m=g*p.angularSpeed+p.phase,v=p.centerX+Math.cos(m)*p.radiusX,w=p.centerZ+Math.sin(m)*p.radiusZ,_=p.baseY+Math.sin(m*2+p.flapOffset)*2.4,y=-Math.sin(m)*p.radiusX*p.angularSpeed,S=Math.cos(m)*p.radiusZ*p.angularSpeed;p.root.position.set(v,_,w),p.root.rotation.set(0,Math.atan2(y,S),Math.sign(p.angularSpeed)*.24);const E=Math.max(0,Math.sin(g*.55+p.flapOffset)),M=.08+Math.sin(g*p.flapSpeed+p.flapOffset)*.52*E;p.leftWing.rotation.z=M,p.rightWing.rotation.z=-M}}}}function Q1(i,t,e){const n={value:0};q1(i,e,n);const o=new Os;o.scale.setScalar(4500),i.add(o);const s=new Ql(14270104,.00138);i.fog=s;const a=K1(i),r=$1(i),l=J1(i),c=new Pl(t);c.compileEquirectangularShader();const d=new $h,h=new Os;h.scale.setScalar(60),d.add(h);let u=null,f=-999;const g=new kf(10143468,8285007,.72);i.add(g);const x=new Vf(16771005,2.2);x.castShadow=!0,x.target.position.set(15,10,-10),i.add(x.target),i.add(x);const p=x.shadow.camera;p.left=-190,p.right=190,p.top=190,p.bottom=-190,p.near=20,p.far=520,p.updateProjectionMatrix(),x.shadow.mapSize.set(2048,2048),x.shadow.normalBias=.03,x.shadow.bias=-2e-4,x.shadow.intensity=.88;const m=8,v=[];for(let rt=0;rt<m;rt++){const gt=new md(16749626,0,20,2);gt.castShadow=!1,i.add(gt),v.push(gt)}const w=new F(15,16,25);o.onBeforeRender=(rt,gt,vt)=>{w.copy(vt.position)};let _=17.2,y=.37,S="high";const E=new F(.5,.4,.3).normalize(),M=new F(.45,.72,.52).normalize(),T=new F(15,10,-10),C=new $t(16768936),N=new $t(16753763),D=new $t(16764808),U=new $t(16774628),I=new $t(16742210),B=new $t(8165583),Y=new $t(8302296),V=new $t(12751981),Q=new $t(1450554),G=new $t(7298374),j=new $t(6048054),st=new $t(1251106),Rt=new $t(11124692),dt=new $t(12558461),pt=new $t(4931422),Mt=new $t(791332),Nt=new $t,K=new $t,it=new $t,_t=new Int32Array(m),Lt=new Float32Array(m),wt=(rt=!1)=>{const gt=Math.abs(_-f),vt=Math.min(gt,24-gt);if(!rt&&vt<.75)return;f=_;const q=o.material.uniforms,W=h.material.uniforms;W.turbidity.value=q.turbidity.value,W.rayleigh.value=q.rayleigh.value,W.mieCoefficient.value=q.mieCoefficient.value,W.mieDirectionalG.value=q.mieDirectionalG.value,W.sunPosition.value.copy(q.sunPosition.value),W.cloudCoverage.value=q.cloudCoverage.value,W.cloudDensity.value=q.cloudDensity.value,W.showSunDisc.value=0;const ut=c.fromScene(d,.03,.1,150);i.environment=ut.texture,u&&u.dispose(),u=ut},Dt=rt=>{const gt=(_-12.35)/24*Math.PI*2,vt=Math.max(-.98,Math.min(.98,.86*Math.cos(gt)+.11));y=Math.asin(vt);const q=Math.cos(y),W=-Math.sin(gt),ut=Math.cos(gt)*.55+.22,ot=Math.hypot(W,ut)||1;E.set(W/ot*q,vt,ut/ot*q).normalize();const $=Kn(-.04,.25,y),P=Math.exp(-Math.pow((y-.24)/.22,2)),bt=Kn(-.14,.04,y)*(1-Kn(.04,.25,y)),Pt=1-Kn(-.1,.06,y),L=o.material.uniforms;if(L.sunPosition.value.copy(E),L.turbidity.value=2+P*1.8+bt*2.4,L.rayleigh.value=.95+P*.75+bt*1.1,L.mieCoefficient.value=.0016+P*.0014+bt*.002,L.mieDirectionalG.value=.72+P*.04,L.cloudCoverage.value=.28-Pt*.14,L.cloudDensity.value=.34,L.cloudElevation.value=.55,L.showSunDisc.value=0,y>.02)_<12.35?C.copy(N).lerp(U,Kn(.02,.65,y)):C.copy(I).lerp(D,Kn(.02,.22,y)).lerp(U,Kn(.32,.78,y)),x.color.copy(C),x.intensity=.28+Kn(0,.4,y)*.95+Kn(.4,1.1,y)*.32,x.position.copy(T).addScaledVector(E,240),x.shadow.intensity=.78+$*.14;else{const O=Kn(-.12,.02,y);C.copy(B).lerp(I,O*.65),x.color.copy(C),x.intensity=.38,x.position.copy(T).addScaledVector(M,240),x.shadow.intensity=.45}Nt.copy(Q).lerp(V,bt*.65+P*.55).lerp(Y,$*(1-P*.45)),K.copy(st).lerp(j,P*.7+bt*.4).lerp(G,$),g.color.copy(Nt),g.groundColor.copy(K),g.intensity=.18+$*.28,it.copy(Mt).lerp(pt,bt).lerp(dt,P*.9).lerp(Rt,Kn(.38,.9,y)),s.color.copy(it),s.density=58e-5+P*2e-4+Pt*45e-5,a.material.uniforms.uOpacity.value=Kn(.08,-.1,y),r.material.uniforms.uOpacity.value=Math.max(.04,.08+P*.1-Pt*.06),i.environmentIntensity=.06+$*.11,rt&&wt(!0);const b=e.waterMaterials;for(let O=0;O<b.length;O++){const H=b[O].uniforms;H.uSunDir&&H.uSunDir.value.copy(E),H.uSunColor&&H.uSunColor.value.copy(C)}},Yt=rt=>{const gt=S==="low"?4:m,vt=e.torches,q=Kn(.14,-.04,y),W=.65+q*.7,ut=e.flameMaterials;for(let $=0;$<ut.length;$++){const P=ut[$].uniforms;P.uTime&&(P.uTime.value=rt),P.uIntensity&&(P.uIntensity.value=W)}if(y>=.14||vt.length===0){for(let $=0;$<m;$++)v[$].intensity=0;return}const ot=Math.min(gt,vt.length);for(let $=0;$<m;$++)_t[$]=-1,Lt[$]=1/0;for(let $=0;$<vt.length;$++){const P=vt[$].position,bt=P.x-w.x,Pt=P.y-w.y,L=P.z-w.z,b=bt*bt+Pt*Pt+L*L;if(b>=Lt[ot-1])continue;let O=ot-1;for(;O>0&&b<Lt[O-1];)Lt[O]=Lt[O-1],_t[O]=_t[O-1],O--;Lt[O]=b,_t[O]=$}for(let $=0;$<m;$++){const P=v[$],bt=$<ot?_t[$]:-1;if(bt<0){P.intensity=0;continue}const Pt=vt[bt];P.position.copy(Pt.position),P.color.setHex(Pt.color??16749112),P.distance=Pt.radius??20;const L=.86+.1*Math.sin(rt*9.3+bt*2.17)+.05*Math.cos(rt*15.7+bt*1.43);P.intensity=(Pt.intensity??45)*q*L}};return Dt(!0),{setTimeOfDay(rt){_=(rt%24+24)%24,Dt(!1),wt(!1)},getTimeOfDay(){return _},getSunElevation(){return y},getSunDirection(){return E.clone()},update(rt,gt){n.value=rt,o.material.uniforms.time.value=rt,a.material.uniforms.uTime.value=rt,r.material.uniforms.uTime.value=rt;const vt=e.waterMaterials;for(let q=0;q<vt.length;q++){const W=vt[q].uniforms;W.uTime&&(W.uTime.value=rt),W.uSunDir&&W.uSunDir.value.copy(E),W.uSunColor&&W.uSunColor.value.copy(C)}Yt(rt),l.updateBirds(rt)},setQuality(rt){S=rt;const gt=rt==="high"?2048:1024;x.shadow.mapSize.x!==gt&&(x.shadow.mapSize.set(gt,gt),x.shadow.map&&(x.shadow.map.dispose(),x.shadow.map=null)),r.points.visible=rt!=="low"}}}const Qo=[{id:"overview",name:"Kibyra Antik Kenti — Genel Bakış",shortLabel:"Genel Bakış",subtitle:"Üç Tepeli Teras Kent • Gölhisar, Burdur",period:"MÖ 3. yy – MS 7. yy",dimensions:"~380 m × 260 m Anıtsal Çekirdek",description:"Akdağ eteklerinden Gölhisar Ovası’na hâkim üç tepe üzerine teraslanarak kurulan Kibyra, antik dünyada dört farklı dilin (Lidce, Pisidce, Solymce ve Grekçe) konuşulduğu, demir işçiliği ve gladyatör okullarıyla ün salmış görkemli bir Roma metropolüdür.",highlights:["2016 yılından bu yana UNESCO Dünya Mirası Geçici Listesi’nde yer alır.",'MS 23 depreminden sonra İmparator Tiberius desteğiyle "Caesarea Cibyra" unvanını almıştır.',"Hiçbir anıtın birbirinin manzarasını kapatmadığı kademeli teras şehirciliğinin seçkin örneğidir.","Stadyum, Odeion, Agora, Tiyatro ve Roma Hamamı birbiriyle bağlantılı caddelerle bütünleşir."],mapPos:[15,10],walkPos:[84,6.6,10],walkLookAt:[-22,14,10],orbitPos:[115,78,95],orbitTarget:[-5,12,10],pinPos:[15,34,10]},{id:"fountain",name:"Anıtsal Çeşme (Tholos Nymphaeum)",shortLabel:"Anıtsal Çeşme",subtitle:"Yuvarlak Planlı Roma Çeşmesi • MS 23",period:"MS 23 (Tiberius Dönemi)",dimensions:"Çap ~15 m • İki Katlı Tholos & Havuz",description:"Üst Agora’nın batı sınırında yükselen ve MS 23 depreminden hemen sonra İmparator Tiberius döneminde inşa edilen bu eşsiz yuvarlak planlı (tholos) anıtsal çeşme, kente yaklaşık altı yüzyıl boyunca kesintisiz içme suyu dağıtmıştır.",highlights:["Merkezdeki kubbeli tholos pavyonu çevreleyen iki katlı sütunlu portiko ve dairesel su havuzundan oluşur.","Böğrüdelik Yaylası’ndan pişmiş toprak künkler ve su kemerleriyle getirilen kaynak suyu aslan başlı çörtenlerden akardı.","Üç Teraslı Agora’ya inen tören ekseninin batı odak noktasını oluşturur."],mapPos:[-22,10],walkPos:[-8,12.6,10],walkLookAt:[-22,15.5,10],orbitPos:[-5,22,26],orbitTarget:[-22,15.5,10],pinPos:[-22,23,10]},{id:"agora",name:"Üç Teraslı Agora",shortLabel:"Agora",subtitle:"Kademeli Kent Meydanı & Ticaret Stoaları",period:"Geç Helenistik – MS 2. yy",dimensions:"118 m × 40 m • 3 Basamaklı Teras",description:"Kentin siyasal, hukuki ve ticari kalbi olan Agora; batıdan doğuya doğru Üst, Orta ve Alt Agora olmak üzere üç kademeli teras halinde tasarlanmıştır. İki yanında dükkân sıraları (tabernae) ve Dor-İyon düzeninde gölgelikli revaklar (stoa) uzanır.",highlights:["Eğimli topografyayı anıtsal istinat duvarları ve geniş merdivenlerle çözen özgün planlamaya sahiptir.","Stoa önlerindeki dükkânlarda demir zanaatı, seramik, deri ve at koşum ticareti yapılırdı.","Batıda Anıtsal Çeşme’ye, doğuda ise Sütunlu Cadde’ye doğrudan bağlanır."],mapPos:[15,10],walkPos:[30,9.6,10],walkLookAt:[-10,12.5,10],orbitPos:[58,28,36],orbitTarget:[15,9.5,10],pinPos:[15,18,10]},{id:"odeion",name:"Odeion & Medusa Mozaiği",shortLabel:"Odeion & Medusa",subtitle:"Kapalı Meclis / Müzik Salonu & Opus Sectile Mozaik",period:"MS 1. – 2. yy",dimensions:"52 m × 48 m • ~3.600 Kişi Kapasiteli",description:"Anadolu’nun en büyük ve en iyi korunmuş kapalı meclis ve müzik salonlarından (bouleuterion / odeion) biridir. Orkestra zemininde kırmızı, beyaz ve siyah mermerlerin kesme taş tekniğiyle birleştirildiği dünyaca ünlü Medusa Mozaiği yer alır.",highlights:["Orkestra merkezindeki opus sectile Medusa başı, yılan saçları ve hipnotik bakışıyla Kibyra’nın simgesidir.","Ön avlu ve doğu girişinde Dionysos temalı taban mozaikleri ile iki katlı cephe düzeni bulunur.","3.600 kişilik yarım daire cavea oturma sıraları hem kent meclisi toplantılarına hem konserlere ev sahipliği yapmıştır.","Kış aylarında mozaiği korumak amacıyla uygulanan koruma örtüsünü aşağıdaki düğmeden açıp kapatabilirsiniz."],mapPos:[-22,68],walkPos:[-11,15.1,68],walkLookAt:[-22,15.05,68],orbitPos:[-11,25,68],orbitTarget:[-22,15.05,68],pinPos:[-22,29,68]},{id:"stadium",name:"Stadyum — Gladyatörler Arenası",shortLabel:"Stadyum",subtitle:"Anadolu’nun En Görkemli Antik Stadyumlarından",period:"MÖ 1. yy – MS 2. yy",dimensions:"200 m Uzunluk • 10.000 – 12.000 Seyirci",description:'Kentin kuzey yamacına yaslanan U-planlı bu devasa stadyum, Roma İmparatorluk Dönemi’nde atletizm yarışmalarının yanı sıra profesyonel gladyatör müsabakalarına sahne olmuş ve Kibyra’ya "Gladyatörler Şehri" unvanını kazandırmıştır.',highlights:["Batı yamaca oturan 21 basamaklı cavea tribünleri günümüze dek neredeyse eksiksiz ulaşmıştır.","Kuzey ucundaki yarım dairesel dönüş (sphendone) ve anıtsal giriş kapısı (propylon) arenayı çerçeveler.","Kentin ünlü gladyatör okullarında (ludus) yetişen dövüşçüler Roma dünyasının dört bir yanında ün kazanmıştır."],mapPos:[-20,-110],walkPos:[-20,10.1,-172],walkLookAt:[-20,12,-80],orbitPos:[25,38,-165],orbitTarget:[-20,14,-105],pinPos:[-20,26,-110]},{id:"theater",name:"Antik Tiyatro",shortLabel:"Tiyatro",subtitle:"Gölhisar Ovası Manzaralı Greko-Romen Tiyatro",period:"MÖ 2. yy – MS 2. yy",dimensions:"Çap ~94 m • 9.000 – 10.400 Seyirci",description:"Kentin güney tepesinin doğal eğimine oyulmuş olan tiyatro, Gölhisar Ovası ve gölüne bakan eşsiz bir panoramaya sahiptir. İki diazoma ile ayrılmış oturma basamakları ve çok katlı mermer sahne binası (scaenae frons) ile kentin en yüksek anıtsal yapısıdır.",highlights:["Helenistik dönemde yamaca oyularak başlanmış, Roma döneminde yüksek sütunlu sahne binasıyla genişletilmiştir.","At nalı planlı orkestra ve iyi akustiğe sahip cavea sıraları tiyatro oyunları ve halk meclisleri için kullanılmıştır.","Tiyatronun üst basamaklarından tüm Kibyra kent silueti izlenebilir."],mapPos:[-12,135],walkPos:[2,14.1,135],walkLookAt:[-24,21,135],orbitPos:[34,34,155],orbitTarget:[-12,19,135],pinPos:[-12,34,135]},{id:"street",name:"Sütunlu Cadde & Su Kemeri",shortLabel:"Sütunlu Cadde",subtitle:"Doğu-Batı Tören Yolu & Hidrolik Altyapı",period:"MS 1. – 3. yy",dimensions:"Genişlik ~10 m • Korint Revaklı Tören Aksı",description:"Doğu Nekropolü ve Zafer Takı’ndan başlayarak Alt Agora’ya yükselen ana tören yoludur. Mermer bloklarla döşeli cadde zemini, iki yanında gölgelikli Korint sütunlu portikoları ve yeraltı su/atık kanallarıyla Roma şehircilik mühendisliğini sergiler.",highlights:["Cadde boyunca sıralanan sütun kaideleri ve dükkan cepheleri kente görkemli bir giriş koridoru sunar.","Yolun altından geçen taş drenaj kanalları ve yamacı aşan su kemeri ayakları gelişmiş su yönetimini gösterir.","Geçit törenlerinde tüccarların, rahiplerin ve gladyatör kafilelerinin kullandığı kutsal akstır."],mapPos:[89,10],walkPos:[100,4.9,10],walkLookAt:[65,8,10],orbitPos:[115,18,30],orbitTarget:[86,7,10],pinPos:[89,13,10]},{id:"bath",name:"Roma Hamamı & Hipokaust",shortLabel:"Roma Hamamı",subtitle:"Anıtsal Termal Kompleks & Palaestra",period:"MS 2. – 3. yy",dimensions:"~5.400 m² • Anadolu’nun Büyük Hamamlarından",description:"Güneydoğu terasında konumlanan devasa Roma Hamamı, soğukluk (frigidarium), ılıklık (tepidarium), sıcaklık (caldarium) salonları ve açık spor avlusuyla (palaestra) kentin günlük sosyal buluşma noktasıydı.",highlights:["Zemin altındaki pişmiş toprak tuğla sütuncuklardan (suspensurae) oluşan hipokaust ısıtma sistemi açıkça gözlemlenir.","Fırından (praefurnium) gelen sıcak hava hem zemin altından hem duvar içindeki künklerden (tubuli) dolaştırılırdı.","Tonozlu geniş salonları ve mermer kaplı havuzlarıyla Roma imparatorluk mimarisinin gücünü yansıtır."],mapPos:[68,78],walkPos:[50,5.1,78],walkLookAt:[78,9,78],orbitPos:[95,28,112],orbitTarget:[68,8,78],pinPos:[68,17,78]},{id:"basilica",name:"Bazilika (Geç Antik Kilise)",shortLabel:"Bazilika",subtitle:"Üç Nefli Erken Bizans Kilisesi",period:"MS 5. – 6. yy",dimensions:"36 m × 22 m • Apsisli Üç Nefli Plan",description:"Orta Agora’nın kuzeyindeki terasta inşa edilen üç nefli bu büyük kilise, Kibyra’nın Geç Antik ve Erken Bizans dönemlerindeki piskoposluk merkezi kimliğini simgeler. Roma sivil yapılarından devşirilen sütunlar narteks ve nef dizilerinde yeniden kullanılmıştır.",highlights:["Doğuya bakan yarım dairesel apsis ve iki sıra sütunla ayrılmış geniş orta nef dikkat çeker.","Girişteki narteks bölümü ve vaftizhane eklentileri Anadolu erken Hristiyan mimarisinin izlerini taşır.","Stadyum ile Agora arasındaki ana kuzey bağlantı aksının hemen doğusunda yükselir."],mapPos:[18,-22],walkPos:[18,9.6,-12],walkLookAt:[18,13,-24],orbitPos:[42,24,-2],orbitTarget:[18,12,-22],pinPos:[18,21,-22]},{id:"necropolis",name:"Nekropol, Zafer Takı & Gladyatör Kabartmaları",shortLabel:"Nekropol",subtitle:"Doğu Kent Kapısı, Anıt Mezarlar & Frizler",period:"MS 1. – 3. yy",dimensions:"Doğu Yaklaşım Yolu Boyunca ~180 m",description:"Sütunlu Cadde’nin doğu başlangıcında yükselen anıtsal Roma Zafer Takı, ziyaretçileri Doğu Nekropolü’nün arasından geçirerek kente karşılar. Yolun iki yanındaki tapınak cepheli anıt mezarlar ve lahitler arasında kentin dünyaca ünlü gladyatör kabartmaları yer alır.",highlights:["Üç kemerli Roma Zafer Takı, kentin anıtsal tören kapısı olarak Gölhisar Ovası’na açılır.","Kuzey ve güney mezarlık alanlarında lahitler, yeraltı oda mezarları (hipoje) ve anıt mezarlar sıralanır.","Nekropolde bulunan kabartmalı gladyatör frizleri (miğfer, kalkan, ağ ve kılıç sahneleri) Kibyra’nın en nadide eserlerindendir."],mapPos:[122,10],walkPos:[132,3,10],walkLookAt:[105,6.5,10],orbitPos:[148,18,28],orbitTarget:[116,6,10],pinPos:[122,12,10]}],j1=new Map(Qo.map(i=>[i.id,i]));function Fi(i){return j1.get(i)??Qo[0]}const Oo=new Ei(0,0,0,"YXZ"),zo=new F,tv={type:"change"},ev={type:"lock"},nv={type:"unlock"},Ph=.002,Rh=Math.PI/2;class iv extends xd{constructor(t,e=null){super(t,e),this.isLocked=!1,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.pointerSpeed=1,this._onMouseMove=ov.bind(this),this._onPointerlockChange=sv.bind(this),this._onPointerlockError=av.bind(this),this.domElement!==null&&this.connect(this.domElement)}connect(t){super.connect(t),this.domElement.ownerDocument.addEventListener("mousemove",this._onMouseMove),this.domElement.ownerDocument.addEventListener("pointerlockchange",this._onPointerlockChange),this.domElement.ownerDocument.addEventListener("pointerlockerror",this._onPointerlockError)}disconnect(){this.domElement.ownerDocument.removeEventListener("mousemove",this._onMouseMove),this.domElement.ownerDocument.removeEventListener("pointerlockchange",this._onPointerlockChange),this.domElement.ownerDocument.removeEventListener("pointerlockerror",this._onPointerlockError)}dispose(){this.disconnect()}getDirection(t){return t.set(0,0,-1).applyQuaternion(this.object.quaternion)}moveForward(t){if(this.enabled===!1)return;const e=this.object;zo.setFromMatrixColumn(e.matrix,0),zo.crossVectors(e.up,zo),e.position.addScaledVector(zo,t)}moveRight(t){if(this.enabled===!1)return;const e=this.object;zo.setFromMatrixColumn(e.matrix,0),e.position.addScaledVector(zo,t)}lock(t=!1){this.domElement.requestPointerLock({unadjustedMovement:t})}unlock(){this.domElement.ownerDocument.exitPointerLock()}}function ov(i){if(this.enabled===!1||this.isLocked===!1)return;const t=this.object;Oo.setFromQuaternion(t.quaternion),Oo.y-=i.movementX*Ph*this.pointerSpeed,Oo.x-=i.movementY*Ph*this.pointerSpeed,Oo.x=Math.max(Rh-this.maxPolarAngle,Math.min(Rh-this.minPolarAngle,Oo.x)),t.quaternion.setFromEuler(Oo),this.dispatchEvent(tv)}function sv(){this.domElement.ownerDocument.pointerLockElement===this.domElement?(this.dispatchEvent(ev),this.isLocked=!0):(this.dispatchEvent(nv),this.isLocked=!1)}function av(){console.error("THREE.PointerLockControls: Unable to use Pointer Lock API")}const Ih={type:"change"},cc={type:"start"},Rd={type:"end"},Ia=new jl,Lh=new Ni,rv=Math.cos(70*un.DEG2RAD),gn=new F,On=2*Math.PI,Xe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Br=1e-6;class lv extends xd{constructor(t,e=null){super(t,e),this.state=Xe.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zo.ROTATE,MIDDLE:Zo.DOLLY,RIGHT:Zo.PAN},this.touches={ONE:Wo.ROTATE,TWO:Wo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new ji,this._lastTargetPosition=new F,this._quat=new ji().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Kc,this._sphericalDelta=new Kc,this._scale=1,this._panOffset=new F,this._rotateStart=new k,this._rotateEnd=new k,this._rotateDelta=new k,this._panStart=new k,this._panEnd=new k,this._panDelta=new k,this._dollyStart=new k,this._dollyEnd=new k,this._dollyDelta=new k,this._dollyDirection=new F,this._mouse=new k,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=hv.bind(this),this._onPointerDown=cv.bind(this),this._onPointerUp=dv.bind(this),this._onContextMenu=vv.bind(this),this._onMouseWheel=pv.bind(this),this._onKeyDown=mv.bind(this),this._onTouchStart=gv.bind(this),this._onTouchMove=xv.bind(this),this._onMouseDown=uv.bind(this),this._onMouseMove=fv.bind(this),this._interceptControlDown=_v.bind(this),this._interceptControlUp=Mv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Xe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();const t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ih),this.update(),this.state=Xe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const e=this.object.position;gn.copy(e).sub(this.target),gn.applyQuaternion(this._quat),this._spherical.setFromVector3(gn),this.autoRotate&&this.state===Xe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(n)&&isFinite(o)&&(n<-Math.PI?n+=On:n>Math.PI&&(n-=On),o<-Math.PI?o+=On:o>Math.PI&&(o-=On),n<=o?this._spherical.theta=Math.max(n,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+o)/2?Math.max(n,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(gn.setFromSpherical(this._spherical),gn.applyQuaternion(this._quatInverse),e.copy(this.target).add(gn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const r=gn.length();a=this._clampDistance(r*this._scale);const l=r-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const r=new F(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(r),this.object.updateMatrixWorld(),a=gn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ia.origin.copy(this.object.position),Ia.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ia.direction))<rv?this.object.lookAt(this.target):(Lh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ia.intersectPlane(Lh,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Br||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Br||this._lastTargetPosition.distanceToSquared(this.target)>Br?(this.dispatchEvent(Ih),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?On/60*this.autoRotateSpeed*t:On/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){gn.setFromMatrixColumn(e,0),gn.multiplyScalar(-t),this._panOffset.add(gn)}_panUp(t,e){this.screenSpacePanning===!0?gn.setFromMatrixColumn(e,1):(gn.setFromMatrixColumn(e,0),gn.crossVectors(this.object.up,gn)),gn.multiplyScalar(t),this._panOffset.add(gn)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;gn.copy(o).sub(this.target);let s=gn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),o=t-n.left,s=e-n.top,a=n.width,r=n.height;this._mouse.x=o/a*2-1,this._mouse.y=-(s/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(On*this._rotateDelta.x/e.clientHeight),this._rotateUp(On*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._rotateStart.set(n,o)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._panStart.set(n,o)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,o=t.pageY-e.y,s=Math.sqrt(n*n+o*o);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),o=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(o,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(On*this._rotateDelta.x/e.clientHeight),this._rotateUp(On*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._panEnd.set(n,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,o=t.pageY-e.y,s=Math.sqrt(n*n+o*o);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,r=(t.pageY+e.y)*.5;this._updateZoomParameters(a,r)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new k,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function cv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function hv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function dv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Rd),this.state=Xe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function uv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Zo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Xe.DOLLY;break;case Zo.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Xe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Xe.ROTATE}break;case Zo.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Xe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Xe.PAN}break;default:this.state=Xe.NONE}this.state!==Xe.NONE&&this.dispatchEvent(cc)}function fv(i){switch(this.state){case Xe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Xe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Xe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function pv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Xe.NONE||(i.preventDefault(),this.dispatchEvent(cc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Rd))}function mv(i){this.enabled!==!1&&this._handleKeyDown(i)}function gv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Wo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Xe.TOUCH_ROTATE;break;case Wo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Xe.TOUCH_PAN;break;default:this.state=Xe.NONE}break;case 2:switch(this.touches.TWO){case Wo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Xe.TOUCH_DOLLY_PAN;break;case Wo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Xe.TOUCH_DOLLY_ROTATE;break;default:this.state=Xe.NONE}break;default:this.state=Xe.NONE}this.state!==Xe.NONE&&this.dispatchEvent(cc)}function xv(i){switch(this._trackPointer(i),this.state){case Xe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Xe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Xe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Xe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Xe.NONE}}function vv(i){this.enabled!==!1&&i.preventDefault()}function _v(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Mv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const xs=1.72,$i=.45,wv=6.5,Sv=13,yv=8.2,bv=22,hn=210,Ev=78,vs=[{pos:[148,17,26],look:[105,6.5,10],landmarkId:"necropolis"},{pos:[98,13,18],look:[48,8.5,10],landmarkId:"street"},{pos:[48,24,34],look:[-8,12.5,10],landmarkId:"agora"},{pos:[-4,19.5,22],look:[-22,15.5,10],landmarkId:"fountain"},{pos:[34,21,-6],look:[18,12,-22],landmarkId:"basilica"},{pos:[18,34,-162],look:[-20,13,-102],landmarkId:"stadium"},{pos:[-2,30,-48],look:[-22,14,15],landmarkId:"stadium"},{pos:[-9,24.5,68],look:[-22,15.05,68],landmarkId:"odeion"},{pos:[34,33,152],look:[-14,19,135],landmarkId:"theater"},{pos:[90,25,108],look:[68,8,78],landmarkId:"bath"},{pos:[126,62,86],look:[2,12,10],landmarkId:"overview"}];class Tv{camera;domElement;registry;callbacks;pointerControls;orbitControls;fallbackTimer;mode;activeLandmarkId="overview";pinsVisible=!0;disposed=!1;feetY=10;verticalVel=0;isGrounded=!0;walkVel=new k(0,0);keys=new Set;dragPointerId=null;dragStartX=0;dragStartY=0;dragLastX=0;dragLastY=0;hasDragged=!1;flyActive=!1;flyElapsed=0;flyDuration=.9;flyStartPos=new F;flyEndPos=new F;flyStartTarget=new F;flyEndTarget=new F;tourPosCurve;tourLookCurve;tourProgress=0;tourBlendElapsed=0;tourBlendStartPos=new F;tourBlendStartLook=new F;lastTourLandmarkId=null;pinOverlay;pinEntries=[];tmpEuler=new Ei(0,0,0,"YXZ");tmpVecA=new F;tmpVecB=new F;tmpVecC=new F;tmpForward=new F;tmpRight=new F;tmpMove=new k;tmpCamSpace=new F;tmpProj=new F;constructor(t,e,n,o={},s="orbit"){this.camera=t,this.domElement=e,this.registry=n,this.callbacks=o,this.mode=s,this.fallbackTimer=new ac,this.fallbackTimer.connect(document),this.camera.rotation.order="YXZ",this.pointerControls=new iv(t,e),this.pointerControls.minPolarAngle=.1,this.pointerControls.maxPolarAngle=Math.PI-.1,this.pointerControls.pointerSpeed=.95,this.orbitControls=new lv(t,e),this.orbitControls.enableDamping=!0,this.orbitControls.dampingFactor=.065,this.orbitControls.minPolarAngle=.06,this.orbitControls.maxPolarAngle=Math.PI*.492,this.orbitControls.minDistance=4,this.orbitControls.maxDistance=260,this.orbitControls.panSpeed=.85,this.orbitControls.rotateSpeed=.78,this.orbitControls.screenSpacePanning=!1,this.tourPosCurve=new Us(vs.map(a=>new F(...a.pos)),!0,"centripetal",.5),this.tourLookCurve=new Us(vs.map(a=>new F(...a.look)),!0,"centripetal",.5),this.pinOverlay=this.resolveOrCreatePinOverlay(),this.buildPins(),this.pointerControls.addEventListener("lock",this.onPointerLock),this.pointerControls.addEventListener("unlock",this.onPointerUnlock),this.orbitControls.addEventListener("start",this.onOrbitInteractionStart),window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onWindowBlur),this.domElement.addEventListener("pointerdown",this.onCanvasPointerDown),window.addEventListener("pointermove",this.onWindowPointerMove),window.addEventListener("pointerup",this.onWindowPointerUp),window.addEventListener("pointercancel",this.onWindowPointerUp),this.applyModeEnableFlags(),this.teleportTo(Fi("overview"),!0)}getMode(){return this.mode}setMode(t,e){if(this.disposed)return;const n=this.mode;if(n!==t){if(n==="walk"&&this.pointerControls.isLocked&&this.pointerControls.unlock(),this.mode=t,this.flyActive=!1,this.dragPointerId=null,this.walkVel.set(0,0),this.keys.clear(),t==="walk"){const o=un.clamp(this.camera.position.x,-hn,hn),s=un.clamp(this.camera.position.z,-hn,hn),a=qi(o,s,this.registry,this.camera.position.y-xs);if(n==="orbit"&&this.camera.position.y-a>28){const r=Fi(this.activeLandmarkId);this.snapWalkToLandmark(r)}else{const r=this.resolveCollisions(o,s,a);this.feetY=qi(r.x,r.z,this.registry,a),this.verticalVel=0,this.isGrounded=!0,this.camera.position.set(r.x,this.feetY+xs,r.z),this.zeroCameraRoll()}}else if(t==="orbit"){this.camera.getWorldDirection(this.tmpForward);const o=n==="walk"?22:28;this.orbitControls.target.copy(this.camera.position).addScaledVector(this.tmpForward,o),n==="walk"&&(this.camera.position.y+=6),this.clampOrbitAboveTerrain()}else t==="tour"&&(this.tourBlendElapsed=0,this.tourBlendStartPos.copy(this.camera.position),this.camera.getWorldDirection(this.tmpForward),this.tourBlendStartLook.copy(this.camera.position).addScaledVector(this.tmpForward,20),this.lastTourLandmarkId=null);this.applyModeEnableFlags(),this.callbacks.onModeChange?.(t)}t==="walk"&&e?.lockPointer&&this.lockPointer()}teleportTo(t,e=!1){const n=typeof t=="string"?Fi(t):t;if(this.activeLandmarkId=n.id,this.updateActivePinClass(),this.mode==="tour"&&(this.mode="orbit",this.applyModeEnableFlags(),this.callbacks.onModeChange?.("orbit")),this.mode==="walk"){this.snapWalkToLandmark(n);return}e?(this.flyActive=!1,this.camera.position.set(...n.orbitPos),this.orbitControls.target.set(...n.orbitTarget),this.clampOrbitAboveTerrain(),this.orbitControls.update()):(this.flyStartPos.copy(this.camera.position),this.flyEndPos.set(...n.orbitPos),this.flyStartTarget.copy(this.orbitControls.target),this.flyEndTarget.set(...n.orbitTarget),this.flyElapsed=0,this.flyActive=!0)}teleportToPosition(t,e){const n=un.clamp(t,-hn,hn),o=un.clamp(e,-hn,hn);if(this.mode==="tour"&&(this.mode="orbit",this.applyModeEnableFlags(),this.callbacks.onModeChange?.("orbit")),this.mode==="walk"){const l=qi(n,o,this.registry),c=this.resolveCollisions(n,o,l);this.feetY=qi(c.x,c.z,this.registry,l),this.verticalVel=0,this.isGrounded=!0,this.walkVel.set(0,0),this.camera.position.set(c.x,this.feetY+xs,c.z),this.zeroCameraRoll();return}const s=ie(n,o),a=this.tmpVecA.copy(this.camera.position).sub(this.orbitControls.target);a.length()<14?a.set(22,18,22):a.length()>85&&(a.setLength(55),a.y=Math.max(a.y,22)),this.flyStartPos.copy(this.camera.position),this.flyStartTarget.copy(this.orbitControls.target),this.flyEndTarget.set(n,s+2.5,o),this.flyEndPos.copy(this.flyEndTarget).add(a);const r=ie(this.flyEndPos.x,this.flyEndPos.z)+2.5;this.flyEndPos.y<r&&(this.flyEndPos.y=r),this.flyElapsed=0,this.flyActive=!0}lockPointer(){if(this.mode==="walk")try{this.pointerControls.lock()}catch{}}unlockPointer(){if(this.pointerControls.isLocked)try{this.pointerControls.unlock()}catch{}}isPointerLocked(){return this.pointerControls.isLocked}setPinsVisible(t){this.pinsVisible=t,this.pinOverlay.style.display=t?"block":"none"}getPinsVisible(){return this.pinsVisible}getPlayerPosition(t=new F){return t.copy(this.camera.position)}getPlayerYaw(){return this.camera.getWorldDirection(this.tmpForward),Math.atan2(this.tmpForward.z,this.tmpForward.x)}update(t){if(this.disposed)return;let e;t===void 0?(this.fallbackTimer.update(),e=this.fallbackTimer.getDelta()):e=t;const n=Math.min(Math.max(e,0),.05);this.mode==="walk"?this.updateWalk(n):this.mode==="orbit"?this.updateOrbit(n):this.updateTour(n),this.updatePins()}dispose(){if(!this.disposed){this.disposed=!0,this.pointerControls.removeEventListener("lock",this.onPointerLock),this.pointerControls.removeEventListener("unlock",this.onPointerUnlock),this.orbitControls.removeEventListener("start",this.onOrbitInteractionStart),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onWindowBlur),this.domElement.removeEventListener("pointerdown",this.onCanvasPointerDown),window.removeEventListener("pointermove",this.onWindowPointerMove),window.removeEventListener("pointerup",this.onWindowPointerUp),window.removeEventListener("pointercancel",this.onWindowPointerUp),this.pointerControls.dispose(),this.orbitControls.dispose(),this.fallbackTimer.dispose();for(const t of this.pinEntries)t.el.remove();this.pinEntries.length=0}}applyModeEnableFlags(){this.pointerControls.enabled=this.mode==="walk",this.orbitControls.enabled=this.mode==="orbit"}snapWalkToLandmark(t){const e=un.clamp(t.walkPos[0],-hn,hn),n=un.clamp(t.walkPos[2],-hn,hn),o=t.walkPos[1],s=qi(e,n,this.registry,o),a=Math.abs(s-o)<=.85?s:o,r=this.resolveCollisions(e,n,a);this.feetY=qi(r.x,r.z,this.registry,a),Math.abs(this.feetY-o)>1.2&&(this.feetY=a),this.verticalVel=0,this.isGrounded=!0,this.walkVel.set(0,0),this.camera.position.set(r.x,this.feetY+xs,r.z),this.camera.lookAt(t.walkLookAt[0],t.walkLookAt[1],t.walkLookAt[2]),this.zeroCameraRoll()}zeroCameraRoll(){this.tmpEuler.setFromQuaternion(this.camera.quaternion,"YXZ"),this.tmpEuler.x=un.clamp(this.tmpEuler.x,-Math.PI*.45,Math.PI*.45),this.tmpEuler.z=0,this.camera.quaternion.setFromEuler(this.tmpEuler)}updateWalk(t){const e=Number(this.keys.has("KeyW")||this.keys.has("ArrowUp"))-Number(this.keys.has("KeyS")||this.keys.has("ArrowDown")),n=Number(this.keys.has("KeyD")||this.keys.has("ArrowRight"))-Number(this.keys.has("KeyA")||this.keys.has("ArrowLeft")),o=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight");this.tmpForward.set(0,0,-1).applyQuaternion(this.camera.quaternion),this.tmpForward.y=0,this.tmpForward.lengthSq()>1e-6?this.tmpForward.normalize():(this.tmpEuler.setFromQuaternion(this.camera.quaternion,"YXZ"),this.tmpForward.set(-Math.sin(this.tmpEuler.y),0,-Math.cos(this.tmpEuler.y)).normalize()),this.tmpRight.set(1,0,0).applyQuaternion(this.camera.quaternion),this.tmpRight.y=0,this.tmpRight.lengthSq()>1e-6?this.tmpRight.normalize():this.tmpRight.crossVectors(this.tmpForward,this.camera.up).normalize(),this.tmpMove.set(this.tmpForward.x*e+this.tmpRight.x*n,this.tmpForward.z*e+this.tmpRight.z*n),this.tmpMove.lengthSq()>1e-6&&this.tmpMove.normalize();const s=o?Sv:wv;this.walkVel.x=un.damp(this.walkVel.x,this.tmpMove.x*s,14,t),this.walkVel.y=un.damp(this.walkVel.y,this.tmpMove.y*s,14,t);let a=this.camera.position.x,r=this.camera.position.z;const l=this.walkVel.x*t,c=this.walkVel.y*t,d=Math.hypot(l,c),h=Math.max(1,Math.ceil(d/.3));for(let f=0;f<h;f++){a+=l/h,r+=c/h;const g=this.resolveCollisions(a,r,this.feetY);a=g.x,r=g.z}const u=qi(a,r,this.registry,this.feetY);if(this.isGrounded&&(this.feetY-u>.65?(this.isGrounded=!1,this.verticalVel=0):(this.feetY=un.damp(this.feetY,u,22,t),this.verticalVel=0)),!this.isGrounded){this.verticalVel-=bv*t,this.feetY+=this.verticalVel*t;const f=qi(a,r,this.registry,this.feetY);this.feetY<=f&&(this.feetY=f,this.verticalVel=0,this.isGrounded=!0)}this.camera.position.set(a,this.feetY+xs,r)}resolveCollisions(t,e,n){let o=un.clamp(t,-hn,hn),s=un.clamp(e,-hn,hn);const a=n+.28,r=n+1.72,l=$i*$i;for(let c=0;c<2;c++){for(const d of this.registry.collidersBox){if(r<=d.minY||a>=d.maxY)continue;const h=Math.max(d.minX,Math.min(o,d.maxX)),u=Math.max(d.minZ,Math.min(s,d.maxZ)),f=o-h,g=s-u,x=f*f+g*g;if(x<l)if(x>1e-8){const p=Math.sqrt(x),m=$i-p;o+=f/p*m,s+=g/p*m}else{const p=o-d.minX,m=d.maxX-o,v=s-d.minZ,w=d.maxZ-s,_=Math.min(p,m,v,w);_===p?o=d.minX-$i:_===m?o=d.maxX+$i:_===v?s=d.minZ-$i:s=d.maxZ+$i}}for(const d of this.registry.collidersCyl){if(r<=d.minY||a>=d.maxY)continue;const h=o-d.x,u=s-d.z,f=d.radius+$i,g=h*h+u*u;if(g<f*f)if(g>1e-8){const x=Math.sqrt(g),p=(f-x)/x;o+=h*p,s+=u*p}else o+=f}o=un.clamp(o,-hn,hn),s=un.clamp(s,-hn,hn)}return{x:o,z:s}}updateOrbit(t){if(this.flyActive){this.flyElapsed+=t;const e=Math.min(1,this.flyElapsed/this.flyDuration),n=e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2;this.camera.position.lerpVectors(this.flyStartPos,this.flyEndPos,n),this.orbitControls.target.lerpVectors(this.flyStartTarget,this.flyEndTarget,n),this.clampOrbitAboveTerrain(),this.orbitControls.update(t),e>=1&&(this.flyActive=!1);return}this.orbitControls.update(t),this.clampOrbitAboveTerrain()}clampOrbitAboveTerrain(){const t=this.orbitControls.target;t.x=un.clamp(t.x,-220,220),t.z=un.clamp(t.z,-220,220);const e=ie(t.x,t.z)+.6;t.y<e&&(t.y=e);const n=this.camera.position;n.x=un.clamp(n.x,-340,340),n.z=un.clamp(n.z,-340,340);const o=ie(n.x,n.z)+.6;n.y<o&&(n.y=o,this.camera.lookAt(t))}updateTour(t){this.tourProgress=(this.tourProgress+t/Ev)%1,this.tourBlendElapsed+=t,this.tourPosCurve.getPointAt(this.tourProgress,this.tmpVecA),this.tourLookCurve.getPointAt(this.tourProgress,this.tmpVecB);const e=Math.min(1,this.tourBlendElapsed/1.4),n=e*e*(3-2*e);n<1&&(this.tmpVecA.lerpVectors(this.tourBlendStartPos,this.tmpVecA,n),this.tmpVecB.lerpVectors(this.tourBlendStartLook,this.tmpVecB,n));const o=ie(this.tmpVecA.x,this.tmpVecA.z)+1.5;this.tmpVecA.y<o&&(this.tmpVecA.y=o),this.camera.position.copy(this.tmpVecA),this.camera.lookAt(this.tmpVecB),this.zeroCameraRoll();const s=Math.round(this.tourProgress*vs.length)%vs.length,a=vs[s].landmarkId;a!==this.lastTourLandmarkId&&(this.lastTourLandmarkId=a,a!==this.activeLandmarkId&&(this.activeLandmarkId=a,this.updateActivePinClass(),this.callbacks.onLandmarkSelect?.(Fi(a))))}resolveOrCreatePinOverlay(){const t=document.querySelector(".pin-overlay");if(t)return t.innerHTML="",t;const e=document.createElement("div");e.className="pin-overlay";const n=document.getElementById("hud-root");return n?n.prepend(e):document.body.appendChild(e),e}buildPins(){for(const t of Qo){if(t.id==="overview")continue;const e=document.createElement("button");e.type="button",e.className="landmark-pin",e.textContent=t.shortLabel,e.title=t.name,e.dataset.landmarkId=t.id,e.addEventListener("pointerdown",n=>{n.stopPropagation()}),e.addEventListener("click",n=>{n.stopPropagation(),this.teleportTo(t),this.callbacks.onLandmarkSelect?.(t),e.blur()}),this.pinOverlay.appendChild(e),this.pinEntries.push({landmark:t,el:e})}}updateActivePinClass(){for(const t of this.pinEntries)t.el.classList.toggle("active",t.landmark.id===this.activeLandmarkId)}updatePins(){if(!this.pinOverlay.isConnected){this.pinOverlay=this.resolveOrCreatePinOverlay();for(const e of this.pinEntries)this.pinOverlay.appendChild(e.el)}if(!this.pinsVisible){this.pinOverlay.style.display!=="none"&&(this.pinOverlay.style.display="none");return}this.pinOverlay.style.display!=="block"&&(this.pinOverlay.style.display="block");const t=this.domElement.getBoundingClientRect();if(!(t.width<=0||t.height<=0)){this.camera.updateMatrixWorld();for(const e of this.pinEntries){const n=this.registry.landmarkPins[e.landmark.id];if(n?this.tmpVecC.copy(n):this.tmpVecC.set(...e.landmark.pinPos),this.tmpCamSpace.copy(this.tmpVecC).applyMatrix4(this.camera.matrixWorldInverse),this.tmpCamSpace.z>=-.6){e.el.style.display="none";continue}const o=this.camera.position.distanceTo(this.tmpVecC);if(o>450){e.el.style.display="none";continue}if(this.tmpProj.copy(this.tmpVecC).project(this.camera),this.tmpProj.z<-1||this.tmpProj.z>1||this.tmpProj.x<-1.08||this.tmpProj.x>1.08||this.tmpProj.y<-1.08||this.tmpProj.y>1.08){e.el.style.display="none";continue}const s=t.left+(this.tmpProj.x*.5+.5)*t.width,a=t.top+(-this.tmpProj.y*.5+.5)*t.height;e.el.style.display="block",e.el.style.left=`${s.toFixed(1)}px`,e.el.style.top=`${a.toFixed(1)}px`,e.el.style.opacity=o>230?"0.72":"1"}}}onPointerLock=()=>{this.dragPointerId=null,this.callbacks.onPointerLockChange?.(!0)};onPointerUnlock=()=>{this.keys.clear(),this.callbacks.onPointerLockChange?.(!1)};onOrbitInteractionStart=()=>{this.flyActive=!1};onWindowBlur=()=>{this.keys.clear(),this.dragPointerId=null};onKeyDown=t=>{const e=t.target;e&&(e.tagName==="TEXTAREA"||e.tagName==="SELECT"||e.isContentEditable||e.tagName==="INPUT"&&e.type!=="range")||(this.keys.add(t.code),this.mode==="walk"&&((t.code==="Space"||t.code==="ArrowUp"||t.code==="ArrowDown"||t.code==="ArrowLeft"||t.code==="ArrowRight")&&t.preventDefault(),t.code==="Space"&&!t.repeat&&this.isGrounded&&(this.verticalVel=yv,this.isGrounded=!1)))};onKeyUp=t=>{this.keys.delete(t.code)};onCanvasPointerDown=t=>{this.mode!=="walk"||this.pointerControls.isLocked||t.pointerType==="mouse"&&t.button!==0||(this.dragPointerId=t.pointerId,this.dragStartX=t.clientX,this.dragStartY=t.clientY,this.dragLastX=t.clientX,this.dragLastY=t.clientY,this.hasDragged=!1)};onWindowPointerMove=t=>{if(this.mode!=="walk"||this.pointerControls.isLocked||this.dragPointerId!==t.pointerId)return;const e=t.clientX-this.dragLastX,n=t.clientY-this.dragLastY;this.dragLastX=t.clientX,this.dragLastY=t.clientY,Math.hypot(t.clientX-this.dragStartX,t.clientY-this.dragStartY)>4&&(this.hasDragged=!0),this.tmpEuler.setFromQuaternion(this.camera.quaternion,"YXZ"),this.tmpEuler.y-=e*.0034,this.tmpEuler.x-=n*.0034,this.tmpEuler.x=un.clamp(this.tmpEuler.x,-Math.PI*.45,Math.PI*.45),this.tmpEuler.z=0,this.camera.quaternion.setFromEuler(this.tmpEuler)};onWindowPointerUp=t=>{if(this.dragPointerId!==t.pointerId)return;const e=!this.hasDragged&&t.pointerType==="mouse"&&t.button===0&&this.mode==="walk"&&!this.pointerControls.isLocked;this.dragPointerId=null,e&&this.lockPointer()}}function Fr(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}class Av{ctx=null;masterGain=null;windFilter=null;windGain=null;waterMixGain=null;windSource=null;waterSource=null;lfos=[];enabled=!1;disposed=!1;birdCooldown=2.4;isEnabled(){return this.enabled}async setEnabled(t){if(this.disposed)return!1;if(!t){if(this.enabled=!1,this.ctx&&this.masterGain){const o=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(o),this.masterGain.gain.setTargetAtTime(0,o,.14)}return!1}if(!this.ensureGraph()||!this.ctx||!this.masterGain)return this.enabled=!1,!1;if(this.ctx.state==="suspended")try{await this.ctx.resume()}catch{return this.enabled=!1,!1}this.enabled=!0;const n=this.ctx.currentTime;return this.masterGain.gain.cancelScheduledValues(n),this.masterGain.gain.setTargetAtTime(.72,n,.22),!0}async toggle(){return this.setEnabled(!this.enabled)}update(t,e,n){if(this.disposed||!this.enabled||!this.ctx||this.ctx.state!=="running")return;const o=Math.min(Math.max(t,0),.1),s=this.ctx.currentTime,a=Fr(-.05,.65,n);if(this.windFilter&&this.windGain){const r=215+a*175,l=1.2-a*.42,c=.14+a*.05;this.windFilter.frequency.setTargetAtTime(r,s,.45),this.windFilter.Q.setTargetAtTime(l,s,.45),this.windGain.gain.setTargetAtTime(c,s,.45)}if(this.waterMixGain){const r=e.y??12,l=Math.hypot(e.x- -22,(r-14)*.35,e.z-10),c=Math.hypot(e.x-68,(r-8)*.35,e.z-78),d=(1-Fr(4,38,l))*.3,h=(1-Fr(6,34,c))*.17,u=Math.min(.34,Math.max(d,h));this.waterMixGain.gain.setTargetAtTime(u,s,.12)}if(n>.05&&(this.birdCooldown-=o,this.birdCooldown<=0)){const r=1-Math.abs(n-.35)*.3;this.birdCooldown=(3+Math.random()*5.2)/Math.max(.65,r),this.triggerBirdChirp(n)}}dispose(){if(!this.disposed){this.disposed=!0,this.enabled=!1;try{this.windSource?.stop(),this.waterSource?.stop();for(const t of this.lfos)t.stop();this.ctx?.close()}catch{}this.windSource=null,this.waterSource=null,this.lfos=[],this.ctx=null,this.masterGain=null,this.windFilter=null,this.windGain=null,this.waterMixGain=null}}ensureGraph(){if(this.ctx)return!0;const t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;try{const e=new t;this.ctx=e;const n=e.createGain();n.gain.value=0,n.connect(e.destination),this.masterGain=n;const o=this.createBreezeNoiseBuffer(e,4),s=e.createBufferSource();s.buffer=o,s.loop=!0;const a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=290,a.Q.value=.9;const r=e.createGain();r.gain.value=.16;const l=e.createOscillator();l.type="sine",l.frequency.value=.11;const c=e.createGain();c.gain.value=78,l.connect(c),c.connect(a.frequency);const d=e.createOscillator();d.type="sine",d.frequency.value=.065;const h=e.createGain();h.gain.value=.045,d.connect(h),h.connect(r.gain),s.connect(a),a.connect(r),r.connect(n),s.start(),l.start(),d.start(),this.windSource=s,this.windFilter=a,this.windGain=r,this.lfos.push(l,d);const u=this.createWaterNoiseBuffer(e,3),f=e.createBufferSource();f.buffer=u,f.loop=!0;const g=e.createBiquadFilter();g.type="bandpass",g.frequency.value=610,g.Q.value=1.35;const x=e.createGain();x.gain.value=.62;const p=e.createBiquadFilter();p.type="bandpass",p.frequency.value=1950,p.Q.value=2.6;const m=e.createGain();m.gain.value=.45;const v=e.createOscillator();v.type="sine",v.frequency.value=3.7;const w=e.createGain();w.gain.value=460,v.connect(w),w.connect(p.frequency);const _=e.createGain();return _.gain.value=0,f.connect(g),g.connect(x),x.connect(_),f.connect(p),p.connect(m),m.connect(_),_.connect(n),f.start(),v.start(),this.waterSource=f,this.waterMixGain=_,this.lfos.push(v),!0}catch{return!1}}createBreezeNoiseBuffer(t,e){const n=Math.floor(t.sampleRate*e),o=t.createBuffer(1,n,t.sampleRate),s=o.getChannelData(0);let a=0,r=0,l=0,c=0,d=0,h=0,u=0,f=0;for(let g=0;g<n;g++){const x=Math.random()*2-1;a=.99886*a+x*.0555179,r=.99332*r+x*.0750759,l=.969*l+x*.153852,c=.8665*c+x*.3104856,d=.55*d+x*.5329522,h=-.7616*h-x*.016898;const p=(a+r+l+c+d+h+u+x*.5362)*.11;u=x*.115926,f=(f+.025*x)/1.025,s[g]=Math.max(-.9,Math.min(.9,p*.65+f*1.35))}return this.crossfadeLoopEdges(s,Math.floor(t.sampleRate*.12)),o}createWaterNoiseBuffer(t,e){const n=Math.floor(t.sampleRate*e),o=t.createBuffer(1,n,t.sampleRate),s=o.getChannelData(0);let a=0;for(let r=0;r<n;r++){const l=Math.random()*2-1;a=a*.68+l*.32;const c=.72+.28*Math.sin(r/t.sampleRate*Math.PI*2*2.5);s[r]=(l*.55+a*.55)*c*.65}return this.crossfadeLoopEdges(s,Math.floor(t.sampleRate*.08)),o}crossfadeLoopEdges(t,e){const n=t.length,o=Math.min(e,Math.floor(n*.25));for(let s=0;s<o;s++){const a=s/o,r=t[s],l=t[n-o+s];t[s]=r*a+l*(1-a)}}triggerBirdChirp(t){if(!this.ctx||!this.masterGain)return;const e=this.ctx,n=e.currentTime+.02,o=2+Math.floor(Math.random()*3),s=2250+Math.random()*1150+t*220;let a=this.masterGain,r=null;typeof e.createStereoPanner=="function"&&(r=e.createStereoPanner(),r.pan.value=(Math.random()*2-1)*.65,r.connect(this.masterGain),a=r);let l=n;for(let c=0;c<o;c++){const d=.065+Math.random()*.065,h=e.createOscillator(),u=e.createGain();h.type=c%2===0?"sine":"triangle";const f=s*(.92+Math.random()*.2),g=f*(1.16+Math.random()*.22),x=f*(.96+Math.random()*.1);h.frequency.setValueAtTime(f,l),h.frequency.exponentialRampToValueAtTime(g,l+d*.45),h.frequency.exponentialRampToValueAtTime(x,l+d),u.gain.setValueAtTime(1e-4,l),u.gain.exponentialRampToValueAtTime(.028+Math.random()*.016,l+d*.2),u.gain.exponentialRampToValueAtTime(1e-4,l+d),h.connect(u),u.connect(a);const p=c===o-1;h.onended=()=>{h.disconnect(),u.disconnect(),p&&r&&r.disconnect()},h.start(l),h.stop(l+d+.015),l+=d+.045+Math.random()*.06}}}const Dh=[{id:"dawn",label:"Şafak",hour:6.2},{id:"noon",label:"Öğle",hour:12.5},{id:"golden",label:"Altın Saat",hour:17.2},{id:"night",label:"Gece",hour:21.5}],kr=["low","medium","high"],Uh={low:"Kalite: Düşük",medium:"Kalite: Orta",high:"Kalite: Yüksek"},dn=210,Ji=2,Or=-210,zr=-215,Go=420;function Nh(i){const t=(i%24+24)%24,e=Math.round(t*60)%1440,n=Math.floor(e/60),o=e%60;return`${String(n).padStart(2,"0")}:${String(o).padStart(2,"0")}`}class Cv{root;callbacks;activeLandmark;mode;timeHour;medusaCovered;pinsVisible;audioEnabled;quality;photoMode=!1;pointerLocked=!1;infoCollapsed=!1;welcomeVisible=!0;disposed=!1;welcomeModal;infoDrawer;infoCollapseBtn;infoTagEl;infoTitleEl;infoPeriodEl;infoDimensionsEl;infoBodyEl;infoHighlightsEl;landmarkButtons=new Map;modeButtons=new Map;timePresetButtons=new Map;timeSlider;timeReadout;medusaBtn;pinsBtn;audioBtn;qualityBtn;photoBtn;photoRestoreBtn;crosshairEl;walkHintEl;minimapCanvas;minimapCtx;staticMapCanvas;minimapPosEl;minimapAltEl;lastCoordKey="";constructor(t,e,n){this.root=t,this.callbacks=e,this.activeLandmark=Fi(n?.landmarkId??"overview"),this.mode=n?.mode??"orbit",this.timeHour=n?.timeHour??17.2,this.medusaCovered=n?.medusaCovered??!1,this.pinsVisible=n?.pinsVisible??!0,this.audioEnabled=n?.audioEnabled??!1,this.quality=n?.quality??"high",this.buildDom(),this.buildStaticMinimapLayer(),this.syncAllUi(),window.addEventListener("keydown",this.onKeyDown)}setActiveLandmark(t){const e=typeof t=="string"?Fi(t):t;this.activeLandmark=e,this.syncLandmarkUi()}setMode(t){this.mode=t,this.syncModeUi()}setTimeOfDay(t){this.timeHour=Math.max(0,Math.min(24,t)),this.syncTimeUi()}setMedusaCovered(t){this.medusaCovered=t,this.medusaBtn.classList.toggle("active",t)}setPinsVisible(t){this.pinsVisible=t,this.pinsBtn.classList.toggle("active",t)}setAudioEnabled(t){this.audioEnabled=t,this.audioBtn.classList.toggle("active",t),this.audioBtn.textContent=t?"Ses: Açık":"Ses"}setQuality(t){this.quality=t,this.qualityBtn.textContent=Uh[t]}setPhotoMode(t){this.photoMode=t,this.root.classList.toggle("photo-mode",t),this.photoBtn.classList.toggle("active",t);const e=this.root.querySelector(".pin-overlay");e&&(e.style.visibility=t?"hidden":""),this.syncModeUi()}setPointerLocked(t){this.pointerLocked=t,this.syncModeUi()}hideWelcomeModal(){this.welcomeVisible=!1,this.welcomeModal.classList.add("hidden"),this.syncModeUi()}updateMinimap(t,e){if(this.disposed)return;const n=this.minimapCtx;n.drawImage(this.staticMapCanvas,0,0,dn,dn);for(const x of Qo){if(x.id==="overview")continue;const[p,m]=this.worldToMinimap(x.mapPos[0],x.mapPos[1]),v=x.id===this.activeLandmark.id;v&&(n.beginPath(),n.arc(p,m,6.2,0,Math.PI*2),n.fillStyle="rgba(240, 215, 123, 0.28)",n.fill(),n.lineWidth=1.4,n.strokeStyle="#f0d77b",n.stroke()),n.beginPath(),n.arc(p,m,v?2.8:2.1,0,Math.PI*2),n.fillStyle=v?"#fff3c4":"#d4af37",n.fill()}const[o,s]=this.worldToMinimap(t.x,t.z),a=Math.max(4,Math.min(dn-4,o)),r=Math.max(4,Math.min(dn-4,s)),l=24,c=.56,d=n.createRadialGradient(a,r,2,a,r,l);d.addColorStop(0,"rgba(240, 215, 123, 0.58)"),d.addColorStop(1,"rgba(240, 215, 123, 0.0)"),n.beginPath(),n.moveTo(a,r),n.arc(a,r,l,e-c,e+c),n.closePath(),n.fillStyle=d,n.fill(),n.beginPath(),n.arc(a,r,4.1,0,Math.PI*2),n.fillStyle="#ffffff",n.fill(),n.lineWidth=1.6,n.strokeStyle="#1b150e",n.stroke(),n.beginPath(),n.arc(a,r,2.2,0,Math.PI*2),n.fillStyle="#d4af37",n.fill();const h=Math.round(t.x),u=Math.round(t.z),f=Math.round(ie(t.x,t.z)),g=`${h}_${u}_${f}`;g!==this.lastCoordKey&&(this.lastCoordKey=g,this.minimapPosEl.textContent=`X: ${h}m • Z: ${u}m`,this.minimapAltEl.textContent=`Rakım: ${f}m`)}dispose(){if(this.disposed)return;this.disposed=!0,window.removeEventListener("keydown",this.onKeyDown);const t=Array.from(this.root.children);for(const e of t)e.classList.contains("pin-overlay")||e.remove()}buildDom(){let t=this.root.querySelector(".pin-overlay");const e=Array.from(this.root.children).filter(D=>!D.classList.contains("pin-overlay"));for(const D of e)D.remove();t||(t=document.createElement("div"),t.className="pin-overlay",this.root.prepend(t));const n=document.createElement("div");n.className="hud-top-bar";const o=document.createElement("div");o.className="brand-pill hud-interactive";const s=document.createElement("div"),a=document.createElement("h2");a.textContent="KIBYRA";const r=document.createElement("span");r.textContent="Gladyatörler Şehri • Gölhisar",s.append(a,r),o.appendChild(s);const l=document.createElement("div");l.className="landmark-strip hud-interactive",Qo.forEach((D,U)=>{const I=U===9?"0":String(U+1),B=document.createElement("button");B.type="button",B.className="hud-btn",B.textContent=D.shortLabel,B.title=`${D.name} [${I}]`,B.dataset.landmarkId=D.id,B.addEventListener("click",()=>{this.selectLandmark(D),B.blur()}),this.landmarkButtons.set(D.id,B),l.appendChild(B)}),n.append(o,l),this.infoDrawer=document.createElement("aside"),this.infoDrawer.className="hud-info-drawer hud-interactive";const c=document.createElement("div");c.className="info-header";const d=document.createElement("div");this.infoTagEl=document.createElement("div"),this.infoTagEl.className="info-tag",this.infoTitleEl=document.createElement("h3"),this.infoTitleEl.className="info-title",d.append(this.infoTagEl,this.infoTitleEl),this.infoCollapseBtn=document.createElement("button"),this.infoCollapseBtn.type="button",this.infoCollapseBtn.className="hud-btn",this.infoCollapseBtn.textContent="Gizle",this.infoCollapseBtn.addEventListener("click",()=>{this.infoCollapsed=!this.infoCollapsed,this.infoDrawer.classList.toggle("collapsed",this.infoCollapsed),this.infoCollapseBtn.textContent=this.infoCollapsed?"Bilgi":"Gizle",this.infoCollapseBtn.blur()}),c.append(d,this.infoCollapseBtn);const h=document.createElement("div");h.className="info-meta";const u=document.createElement("div");u.className="info-meta-item";const f=document.createElement("label");f.textContent="Dönem",this.infoPeriodEl=document.createElement("span"),u.append(f,this.infoPeriodEl);const g=document.createElement("div");g.className="info-meta-item";const x=document.createElement("label");x.textContent="Ölçü & Kapasite",this.infoDimensionsEl=document.createElement("span"),g.append(x,this.infoDimensionsEl),h.append(u,g),this.infoBodyEl=document.createElement("p"),this.infoBodyEl.className="info-body",this.infoHighlightsEl=document.createElement("ul"),this.infoHighlightsEl.className="info-highlights",this.infoDrawer.append(c,h,this.infoBodyEl,this.infoHighlightsEl);const p=document.createElement("div");p.className="hud-minimap-wrap hud-interactive";const m=document.createElement("div");m.className="minimap-header";const v=document.createElement("span");v.textContent="KENT PLANI";const w=document.createElement("span");w.textContent="Tıkla & Işınlan",m.append(v,w),this.minimapCanvas=document.createElement("canvas"),this.minimapCanvas.id="kibyra-minimap",this.minimapCanvas.width=dn*Ji,this.minimapCanvas.height=dn*Ji;const _=this.minimapCanvas.getContext("2d");if(!_)throw new Error("Could not initialize 2D minimap context.");this.minimapCtx=_,this.minimapCtx.setTransform(Ji,0,0,Ji,0,0),this.minimapCanvas.addEventListener("click",D=>{const U=this.minimapCanvas.getBoundingClientRect();if(U.width<=0||U.height<=0)return;const I=(D.clientX-U.left)/U.width*dn,B=(D.clientY-U.top)/U.height*dn,[Y,V]=this.minimapToWorld(I,B);this.callbacks.onMinimapTeleport(Y,V)});const y=document.createElement("div");y.className="minimap-coords",this.minimapPosEl=document.createElement("span"),this.minimapPosEl.textContent="X: 0m • Z: 0m",this.minimapAltEl=document.createElement("span"),this.minimapAltEl.textContent="Rakım: 10m",y.append(this.minimapPosEl,this.minimapAltEl),p.append(m,this.minimapCanvas,y);const S=document.createElement("div");S.className="hud-bottom-controls";const E=document.createElement("div");E.className="control-group hud-interactive";const M=document.createElement("span");M.className="control-label",M.textContent="Mod",E.appendChild(M);const T=[{id:"walk",label:"Yürüyüş",title:"Birinci Şahıs Yürüyüş [V]"},{id:"orbit",label:"Serbest Kamera",title:"Kuşbakışı Serbest Kamera [V]"},{id:"tour",label:"Sinematik Tur",title:"Otomatik Sinematik Kent Turu"}];for(const D of T){const U=document.createElement("button");U.type="button",U.className="hud-btn",U.textContent=D.label,U.title=D.title,U.addEventListener("click",()=>{this.setMode(D.id),this.callbacks.onModeChange(D.id),U.blur()}),this.modeButtons.set(D.id,U),E.appendChild(U)}const C=document.createElement("div");C.className="control-group hud-interactive";for(const D of Dh){const U=document.createElement("button");U.type="button",U.className="hud-btn",U.textContent=D.label,U.addEventListener("click",()=>{this.setTimeOfDay(D.hour),this.callbacks.onTimeChange(D.hour),U.blur()}),this.timePresetButtons.set(D.id,U),C.appendChild(U)}this.timeSlider=document.createElement("input"),this.timeSlider.type="range",this.timeSlider.className="time-slider",this.timeSlider.min="0",this.timeSlider.max="24",this.timeSlider.step="0.05",this.timeSlider.value=String(this.timeHour),this.timeSlider.setAttribute("aria-label","Günün Saati"),this.timeSlider.addEventListener("input",()=>{const D=Number(this.timeSlider.value);this.setTimeOfDay(D),this.callbacks.onTimeChange(D)}),this.timeReadout=document.createElement("span"),this.timeReadout.className="control-label",this.timeReadout.textContent=Nh(this.timeHour),C.append(this.timeSlider,this.timeReadout);const N=document.createElement("div");N.className="control-group hud-interactive",this.medusaBtn=document.createElement("button"),this.medusaBtn.type="button",this.medusaBtn.className="hud-btn",this.medusaBtn.textContent="Medusa Koruma Örtüsü",this.medusaBtn.addEventListener("click",()=>{this.setMedusaCovered(!this.medusaCovered),this.callbacks.onToggleMedusaCover(this.medusaCovered),this.medusaBtn.blur()}),this.pinsBtn=document.createElement("button"),this.pinsBtn.type="button",this.pinsBtn.className="hud-btn",this.pinsBtn.textContent="Pinler [H]",this.pinsBtn.addEventListener("click",()=>{this.setPinsVisible(!this.pinsVisible),this.callbacks.onTogglePins(this.pinsVisible),this.pinsBtn.blur()}),this.audioBtn=document.createElement("button"),this.audioBtn.type="button",this.audioBtn.className="hud-btn",this.audioBtn.textContent="Ses",this.audioBtn.title="Ortam Seslerini Aç/Kapat [M]",this.audioBtn.addEventListener("click",()=>{this.setAudioEnabled(!this.audioEnabled),this.callbacks.onToggleAudio(this.audioEnabled),this.audioBtn.blur()}),this.qualityBtn=document.createElement("button"),this.qualityBtn.type="button",this.qualityBtn.className="hud-btn",this.qualityBtn.textContent=Uh[this.quality],this.qualityBtn.addEventListener("click",()=>{const D=kr.indexOf(this.quality),U=kr[(D+1)%kr.length];this.setQuality(U),this.callbacks.onQualityChange(U),this.qualityBtn.blur()}),this.photoBtn=document.createElement("button"),this.photoBtn.type="button",this.photoBtn.className="hud-btn",this.photoBtn.textContent="Fotoğraf Modu [U]",this.photoBtn.addEventListener("click",()=>{this.setPhotoMode(!this.photoMode),this.callbacks.onPhotoModeChange?.(this.photoMode),this.photoBtn.blur()}),N.append(this.medusaBtn,this.pinsBtn,this.audioBtn,this.qualityBtn,this.photoBtn),S.append(E,C,N),this.crosshairEl=document.createElement("div"),this.crosshairEl.className="crosshair",this.walkHintEl=document.createElement("div"),this.walkHintEl.className="walk-hint",this.walkHintEl.textContent="W A S D Hareket • Fare Bakış • Shift Koşu • ESC İmleç",this.photoRestoreBtn=document.createElement("button"),this.photoRestoreBtn.type="button",this.photoRestoreBtn.className="hud-btn hud-interactive photo-restore-btn",this.photoRestoreBtn.textContent="Arayüzü Göster [U]",this.photoRestoreBtn.addEventListener("click",()=>{this.setPhotoMode(!1),this.callbacks.onPhotoModeChange?.(!1),this.photoRestoreBtn.blur()}),this.welcomeModal=this.createWelcomeModal(),this.root.append(n,this.infoDrawer,p,S,this.crosshairEl,this.walkHintEl,this.photoRestoreBtn,this.welcomeModal)}createWelcomeModal(){const t=document.createElement("div");t.className="welcome-modal hud-interactive";const e=document.createElement("div");e.className="welcome-card";const n=document.createElement("div");n.className="welcome-badge",n.textContent="Gölhisar, Burdur • UNESCO Dünya Mirası Geçici Listesi";const o=document.createElement("h1");o.textContent="KIBYRA ANTİK KENTİ";const s=document.createElement("p");s.className="welcome-desc",s.textContent='Akdağ eteklerinden Gölhisar Ovası’na uzanan üç teraslı "Gladyatörler Şehri" Kibyra’yı gerçek zamanlı 3B sanal rekonstrüksiyon ile keşfedin. Stadyumdan Odeion’daki Medusa Mozaiği’ne tüm anıtları yürüyerek veya kuşbakışı inceleyebilirsiniz.';const a=document.createElement("div");a.className="welcome-grid";const r=[["Yürüyüş & Serbest Kamera","WASD ile teraslarda gezin, zıplayın veya kuşbakışı kamerayla yapıları inceleyin."],["Anıtsal Yapılar & Medusa","10.000 kişilik Stadyum, Odeion, Anıtsal Çeşme, Agora, Hamam ve Tiyatro birebir ölçekte."],["Güneş Döngüsü & Ses","Şafaktan gece meşalelerine ışık atmosferini ve mekânsal ortam seslerini kontrol edin."]];for(const[h,u]of r){const f=document.createElement("div");f.className="welcome-feat";const g=document.createElement("strong");g.textContent=h;const x=document.createElement("span");x.textContent=u,f.append(g,x),a.appendChild(f)}const l=document.createElement("div");l.className="welcome-actions";const c=document.createElement("button");c.type="button",c.className="btn-primary",c.textContent="Keşfe Başla (Yürüyüş Modu)",c.addEventListener("click",()=>{this.hideWelcomeModal(),this.setMode("walk"),this.callbacks.onStartExplore?this.callbacks.onStartExplore("walk"):this.callbacks.onModeChange("walk"),c.blur()});const d=document.createElement("button");return d.type="button",d.className="btn-secondary",d.textContent="Serbest Kamera (Kuşbakışı)",d.addEventListener("click",()=>{this.hideWelcomeModal(),this.setMode("orbit"),this.callbacks.onStartExplore?this.callbacks.onStartExplore("orbit"):this.callbacks.onModeChange("orbit"),d.blur()}),l.append(c,d),e.append(n,o,s,a,l),t.appendChild(e),t}selectLandmark(t){this.setActiveLandmark(t),this.callbacks.onSelectLandmark(t)}syncAllUi(){this.syncLandmarkUi(),this.syncModeUi(),this.syncTimeUi(),this.setMedusaCovered(this.medusaCovered),this.setPinsVisible(this.pinsVisible),this.setAudioEnabled(this.audioEnabled),this.setQuality(this.quality)}syncLandmarkUi(){for(const[t,e]of this.landmarkButtons)e.classList.toggle("active",t===this.activeLandmark.id);this.infoTagEl.textContent=this.activeLandmark.subtitle,this.infoTitleEl.textContent=this.activeLandmark.name,this.infoPeriodEl.textContent=this.activeLandmark.period,this.infoDimensionsEl.textContent=this.activeLandmark.dimensions,this.infoBodyEl.textContent=this.activeLandmark.description,this.infoHighlightsEl.innerHTML="";for(const t of this.activeLandmark.highlights){const e=document.createElement("li");e.textContent=t,this.infoHighlightsEl.appendChild(e)}}syncModeUi(){for(const[e,n]of this.modeButtons)n.classList.toggle("active",e===this.mode);const t=this.mode==="walk"&&!this.photoMode&&!this.welcomeVisible;this.crosshairEl.classList.toggle("visible",t),this.walkHintEl.classList.toggle("visible",t),this.walkHintEl.dataset.locked=String(this.pointerLocked)}syncTimeUi(){this.timeSlider.value=String(this.timeHour),this.timeReadout.textContent=Nh(this.timeHour);for(const t of Dh){const e=this.timePresetButtons.get(t.id);e&&e.classList.toggle("active",Math.abs(this.timeHour-t.hour)<.45)}}worldToMinimap(t,e){const n=(t-Or)/Go*dn,o=(e-zr)/Go*dn;return[n,o]}minimapToWorld(t,e){const n=Or+t/dn*Go,o=zr+e/dn*Go;return[n,o]}buildStaticMinimapLayer(){const t=document.createElement("canvas");t.width=dn*Ji,t.height=dn*Ji;const e=t.getContext("2d");if(!e)return;const n=105,o=document.createElement("canvas");o.width=n,o.height=n;const s=o.getContext("2d");if(s){const _=s.createImageData(n,n),y=new Float32Array(n*n);for(let S=0;S<n;S++){const E=zr+(S+.5)/n*Go;for(let M=0;M<n;M++){const T=Or+(M+.5)/n*Go;y[S*n+M]=ie(T,E)}}for(let S=0;S<n;S++)for(let E=0;E<n;E++){const M=S*n+E,T=y[M],C=Math.floor(T/4),N=E>0?Math.floor(y[M-1]/4):C,D=S>0?Math.floor(y[M-n]/4):C,U=C!==N||C!==D,I=Math.max(0,Math.min(1,(T-2)/36));let B=24+I*34,Y=23+I*27,V=17+I*16;U&&(B+=22,Y+=19,V+=10);const Q=M*4;_.data[Q]=Math.min(255,Math.round(B)),_.data[Q+1]=Math.min(255,Math.round(Y)),_.data[Q+2]=Math.min(255,Math.round(V)),_.data[Q+3]=255}s.putImageData(_,0,0),e.drawImage(o,0,0,t.width,t.height)}e.save(),e.scale(Ji,Ji);const a=(_,y,S,E,M,T)=>{const[C,N]=this.worldToMinimap(_,y),[D,U]=this.worldToMinimap(S,E);e.fillStyle=M,e.fillRect(C,N,D-C,U-N),T&&(e.strokeStyle=T,e.lineWidth=.8,e.strokeRect(C,N,D-C,U-N))},r="rgba(206, 180, 128, 0.36)",l="rgba(212, 175, 55, 0.72)",c="rgba(176, 152, 108, 0.28)";a(-9,-32,5,108,c),a(34,28,56,54,c),a(76,4,162,16,c,"rgba(212, 175, 55, 0.4)"),a(108,-17,156,1,"rgba(165, 142, 98, 0.22)","rgba(212, 175, 55, 0.38)"),a(108,19,156,37,"rgba(165, 142, 98, 0.22)","rgba(212, 175, 55, 0.38)"),a(109,3,115,17,r,l),a(35,-8,76,28,r,l),a(-4,-9,35,29,r,l),a(-39,-8,-4,28,r,l);const[d,h]=this.worldToMinimap(-22,10);e.beginPath(),e.arc(d,h,4.2,0,Math.PI*2),e.fillStyle="rgba(115, 186, 214, 0.55)",e.fill(),e.lineWidth=1,e.strokeStyle=l,e.stroke(),a(0,-32,36,-12,r,l),a(-46,-200,-33,-24,"rgba(182, 154, 102, 0.3)",l),a(-33,-200,-7,-24,"rgba(145, 128, 92, 0.28)",l);const[u,f]=this.worldToMinimap(-20,-200);e.beginPath(),e.arc(u,f,6.5,Math.PI,0),e.fillStyle="rgba(182, 154, 102, 0.3)",e.fill(),e.strokeStyle=l,e.stroke(),a(-50,46,-4,90,r,l);const[g,x]=this.worldToMinimap(-22,68);e.beginPath(),e.arc(g,x,3.2,0,Math.PI*2),e.fillStyle="rgba(218, 96, 82, 0.65)",e.fill();const[p,m]=this.worldToMinimap(-12,135);e.beginPath(),e.arc(p,m,19,Math.PI*.5,Math.PI*1.5),e.closePath(),e.fillStyle=r,e.fill(),e.strokeStyle=l,e.stroke(),a(-4,114,12,156,r,l),a(38,52,98,104,r,l);const[v,w]=this.worldToMinimap(68,78);e.beginPath(),e.arc(v,w,3,0,Math.PI*2),e.fillStyle="rgba(115, 186, 214, 0.48)",e.fill(),e.fillStyle="rgba(240, 215, 123, 0.65)",e.font="600 8px Inter, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("K",dn*.5,9),e.fillText("G",dn*.5,dn-8),e.fillText("B",8,dn*.5),e.fillText("D",dn-8,dn*.5),e.restore(),this.staticMapCanvas=t}onKeyDown=t=>{if(t.ctrlKey||t.metaKey||t.altKey)return;const e=t.target;if(e&&(e.tagName==="TEXTAREA"||e.tagName==="SELECT"||e.isContentEditable||e.tagName==="INPUT"&&e.type!=="range"))return;const n=t.code;if(n.startsWith("Digit")&&n.length===6){const o=Number(n.charAt(5));if(!Number.isNaN(o)){const s=o===0?9:o-1,a=Qo[s];a&&(this.welcomeVisible&&this.hideWelcomeModal(),this.selectLandmark(a))}return}if(n==="KeyH")this.setPinsVisible(!this.pinsVisible),this.callbacks.onTogglePins(this.pinsVisible);else if(n==="KeyU")this.setPhotoMode(!this.photoMode),this.callbacks.onPhotoModeChange?.(this.photoMode);else if(n==="KeyM")this.setAudioEnabled(!this.audioEnabled),this.callbacks.onToggleAudio(this.audioEnabled);else if(n==="KeyV"){this.welcomeVisible&&this.hideWelcomeModal();const o=this.mode==="walk"?"orbit":"walk";this.setMode(o),this.callbacks.onModeChange(o)}}}function vi(i,t){const e=document.getElementById("loading-bar"),n=document.getElementById("loading-status");e&&(e.style.width=`${Math.min(100,Math.max(4,i))}%`),n&&(n.textContent=t)}function Qi(){return new Promise(i=>requestAnimationFrame(()=>i()))}async function Pv(){const i=document.getElementById("kibyra-canvas"),t=document.getElementById("hud-root"),e=document.getElementById("loading-screen");if(!i||!t)throw new Error("Kibyra canvas or HUD root element missing");vi(8,"WebGL sahnesi ve ışık motoru hazırlanıyor...");const n=new Wx({canvas:i,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});n.toneMapping=Ya,n.toneMappingExposure=.84,n.shadowMap.enabled=!0,n.shadowMap.type=ys;let o="high";const s=w=>{const _=w==="high"?2:w==="medium"?1.5:1;n.setPixelRatio(Math.min(window.devicePixelRatio||1,_)),n.setSize(window.innerWidth,window.innerHeight)};s(o),e1(n.capabilities.getMaxAnisotropy());const a=new $h,r=new Hn(58,window.innerWidth/window.innerHeight,.25,2400),l=new In(window.innerWidth,window.innerHeight,{type:Fn,samples:4}),c=new $x(n,l);c.setSize(window.innerWidth,window.innerHeight),c.addPass(new Jx(a,r));const d=new os(new k(window.innerWidth,window.innerHeight),0,.32,1.42);c.addPass(d),c.addPass(new jx);const h=t1();vi(18,"Akdağ etekleri, üç tepeli topoğrafya ve Gölhisar Ovası oluşturuluyor..."),await Qi(),f1(a,h),vi(34,"Gladyatörler Stadyumu, Zafer Takı ve Nekropol inşa ediliyor..."),await Qi(),b1(a,h),R1(a,h),vi(52,"Odeion, 11 metrelik Medusa Mozaiği ve Antik Tiyatro yerleştiriliyor..."),await Qi(),D1(a,h),B1(a,h),vi(68,"Üç Teraslı Agora, Anıtsal Çeşme (MS 23) ve Sütunlu Cadde kuruluyor..."),await Qi(),z1(a,h),V1(a,h),vi(82,"Roma Hamamı, Hipokaust, Bazilika ve Akdeniz florası ekleniyor..."),await Qi(),Y1(a,h);const u=Q1(a,n,h);u.setTimeOfDay(17.2),u.setQuality(o),vi(90,"Gezinme sistemleri, mekânsal ses ve müze arayüzü başlatılıyor..."),await Qi();const f=new Av;let g;const x=new Tv(r,i,h,{onModeChange:w=>{g.setMode(w)},onPointerLockChange:w=>{g.setPointerLocked(w)},onLandmarkSelect:w=>{g.setActiveLandmark(w)}},"orbit");g=new Cv(t,{onSelectLandmark:w=>{x.teleportTo(w,!1),g.setActiveLandmark(w)},onModeChange:w=>{x.setMode(w,{lockPointer:!1}),g.setMode(w)},onTimeChange:w=>{u.setTimeOfDay(w),g.setTimeOfDay(w)},onToggleMedusaCover:w=>{h.toggles.setMedusaCover?.(w),g.setMedusaCovered(h.toggles.getMedusaCover?.()??w)},onTogglePins:w=>{x.setPinsVisible(w),g.setPinsVisible(x.getPinsVisible())},onToggleAudio:w=>{f.setEnabled(w).then(_=>{g.setAudioEnabled(_)})},onQualityChange:w=>{o=w,s(w),c.setPixelRatio(n.getPixelRatio()),c.setSize(window.innerWidth,window.innerHeight),u.setQuality(w),d.enabled=w!=="low",g.setQuality(w)},onMinimapTeleport:(w,_)=>{x.teleportToPosition(w,_)},onStartExplore:w=>{w==="walk"?(x.teleportTo(Fi("agora"),!0),x.setMode("walk",{lockPointer:!0})):(x.setMode("orbit"),x.teleportTo(Fi("overview"),!1)),g.setMode(x.getMode())}},{landmarkId:"overview",mode:"orbit",timeHour:17.2,medusaCovered:h.toggles.getMedusaCover?.()??!1,pinsVisible:!0,audioEnabled:!1,quality:o}),vi(96,"Gölgelendiriciler (shaders) derleniyor..."),await Qi();try{await n.compileAsync(a,r)}catch(w){console.warn("Shader pre-compile warning:",w)}vi(100,"Kibyra Antik Kenti hazır!"),window.__kibyra={teleportTo:(w,_=!0)=>{const y=Fi(w);x.teleportTo(y,_),g.setActiveLandmark(y)},setTimeOfDay:w=>{u.setTimeOfDay(w),g.setTimeOfDay(w)},setMode:w=>{x.setMode(w,{lockPointer:!1}),g.setMode(w)},toggleMedusaCover:()=>{const w=!(h.toggles.getMedusaCover?.()??!1);return h.toggles.setMedusaCover?.(w),g.setMedusaCovered(w),w},setQuality:w=>{o=w,s(w),c.setPixelRatio(n.getPixelRatio()),c.setSize(window.innerWidth,window.innerHeight),u.setQuality(w),g.setQuality(w)},dismissWelcome:()=>{g.hideWelcomeModal()},getStats:()=>({calls:n.info.render.calls,triangles:n.info.render.triangles,geometries:n.info.memory.geometries,textures:n.info.memory.textures,torches:h.torches.length,colliders:h.collidersBox.length+h.collidersCyl.length})};const p=()=>{const w=window.innerWidth,_=window.innerHeight;r.aspect=w/_,r.updateProjectionMatrix(),s(o),c.setPixelRatio(n.getPixelRatio()),c.setSize(w,_)};window.addEventListener("resize",p);const m=new ac;m.connect(document);const v=new F;n.setAnimationLoop(()=>{m.update();const w=Math.min(m.getDelta(),.05),_=m.getElapsed();x.update(w),u.update(_);const y=u.getSunElevation();for(let S=0;S<h.updatables.length;S++)h.updatables[S].update(_,w,y);d.strength=y<.08?.28:0,x.getPlayerPosition(v),f.update(w,v,y),g.updateMinimap(v,x.getPlayerYaw()),o==="low"?n.render(a,r):c.render()}),await Qi(),e?.classList.add("hidden")}Pv().catch(i=>{console.error("Kibyra 3D initialization error:",i),vi(100,`Hata: ${i instanceof Error?i.message:String(i)}`)});

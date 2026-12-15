const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/instruments-DK_lkwoa.js","assets/three-core-BSr9WrF5.js","assets/index-CrOg6XfE.js","assets/index-DAXmnSph.css"])))=>i.map(i=>d[i]);
import{_ as Cr}from"./index-CrOg6XfE.js";import{U as yt,c as wr,N as Ht,S as di,C as qe,R as Pr,e as je,w as Xe,V as Ct,l as bi,M as rn,F as Lr,a as Ia,W as Ci,b as It,d as nt,L as Xt,H as Bt,D as wt,B as Lt,f as Sn,g as Ie,p as Dr,h as wi,i as Ur,j as yr,A as un,O as Nr,k as Ir,m as Fr,n as Or,o as Br,q as Gr,r as Hr,s as Vr,t as zr,u as kr,v as Wr,x as Xr,y as qr,z as Yr,Z as Kr,E as Zr,G as ri,I as $r,J as qn,K as Nt,P as Pn,Q as Qr,T as jt,X as Jr,Y as jr,_ as Fa,$ as eo,a0 as Oa,a1 as to,a2 as Ba,a3 as no,a4 as io,a5 as ao,a6 as rt,a7 as gt,a8 as zt,a9 as Kt,aa as Pt,ab as yn,ac as ro,ad as an,ae as mn,af as on,ag as xn,ah as qt,ai as En,aj as Ga,ak as tn,al as Mn,am as oo,an as Ha,ao as en,ap as sn,aq as Qe,ar as so,as as Nn,at as lo,au as Yn,av as Yt,aw as co,ax as fo,ay as uo,az as nn,aA as He,aB as po,aC as Va,aD as za,aE as ka,aF as Bn,aG as Wa,aH as Xa,aI as ho,aJ as mo,aK as _o,aL as go,aM as vo,aN as So,aO as xo,aP as Eo,aQ as Pi,aR as Mo,aS as In,aT as To,aU as Li,aV as Di,aW as Vt,aX as Ao,aY as Ui,aZ as Ro,a_ as ln,a$ as oi,b0 as cn,b1 as qa,b2 as Ya,b3 as si,b4 as Ka,b5 as bo,b6 as Co,b7 as wo,b8 as Po,b9 as Za,ba as Lo,bb as Do,bc as Uo,bd as Kn,be as Zn,bf as $n,bg as Qn,bh as yi,bi as Ni,bj as Ii,bk as Fi,bl as Oi,bm as Bi,bn as Gi,bo as Hi,bp as Vi,bq as li,br as zi,bs as ki,bt as Wi,bu as Xi,bv as qi,bw as Yi,bx as Ki,by as Zi,bz as $i,bA as Qi,bB as Ji,bC as ji,bD as ea,bE as ta,bF as na,bG as ia,bH as aa,bI as ra,bJ as oa,bK as sa,bL as ci,bM as la,bN as $a,bO as ca,bP as Qa,bQ as yo,bR as No,bS as fa,bT as bt,bU as Io,bV as Ja,bW as ja,bX as er,bY as tr,bZ as nr,b_ as ir,b$ as ar,c0 as Jn,c1 as jn,c2 as rr,c3 as Gn,c4 as Tn,c5 as Fo,c6 as Oo,c7 as Bo,c8 as Go,c9 as Ho,ca as Vo,cb as zo,cc as ko,cd as Wo,ce as Xo,cf as _t,cg as gn,ch as ei,ci as vn,cj as or,ck as qo,cl as Rn,cm as Vn,cn as sr,co as Yo,cp as An,cq as da,cr as lr,cs as Ko,ct as Zo,cu as $o,cv as ui,cw as Qo,cx as Jo,cy as jo,cz as es}from"./three-core-BSr9WrF5.js";function cr(){let e=null,n=!1,t=null,i=null;function r(a,f){i=e.requestAnimationFrame(r),t(a,f)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(r),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(a){t=a},setContext:function(a){e=a}}}function ts(e){const n=new WeakMap;function t(u,R){const x=u.array,M=u.usage,C=x.byteLength,m=e.createBuffer();e.bindBuffer(R,m),e.bufferData(R,x,M),u.onUploadCallback();let _;if(x instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array<"u"&&x instanceof Float16Array)_=e.HALF_FLOAT;else if(x instanceof Uint16Array)u.isFloat16BufferAttribute?_=e.HALF_FLOAT:_=e.UNSIGNED_SHORT;else if(x instanceof Int16Array)_=e.SHORT;else if(x instanceof Uint32Array)_=e.UNSIGNED_INT;else if(x instanceof Int32Array)_=e.INT;else if(x instanceof Int8Array)_=e.BYTE;else if(x instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(x instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+x);return{buffer:m,type:_,bytesPerElement:x.BYTES_PER_ELEMENT,version:u.version,size:C}}function i(u,R,x){const M=R.array,C=R.updateRanges;if(e.bindBuffer(x,u),C.length===0)e.bufferSubData(x,0,M);else{C.sort((_,h)=>_.start-h.start);let m=0;for(let _=1;_<C.length;_++){const h=C[m],b=C[_];b.start<=h.start+h.count+1?h.count=Math.max(h.count,b.start+b.count-h.start):(++m,C[m]=b)}C.length=m+1;for(let _=0,h=C.length;_<h;_++){const b=C[_];e.bufferSubData(x,b.start*M.BYTES_PER_ELEMENT,M,b.start,b.count)}R.clearUpdateRanges()}R.onUploadCallback()}function r(u){return u.isInterleavedBufferAttribute&&(u=u.data),n.get(u)}function a(u){u.isInterleavedBufferAttribute&&(u=u.data);const R=n.get(u);R&&(e.deleteBuffer(R.buffer),n.delete(u))}function f(u,R){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){const M=n.get(u);(!M||M.version<u.version)&&n.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}const x=n.get(u);if(x===void 0)n.set(u,t(u,R));else if(x.version<u.version){if(x.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(x.buffer,u,R),x.version=u.version}}return{get:r,remove:a,update:f}}var ns=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,is=`#ifdef USE_ALPHAHASH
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
#endif`,as=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rs=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,os=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ss=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ls=`#ifdef USE_AOMAP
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
#endif`,cs=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fs=`#ifdef USE_BATCHING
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
#endif`,ds=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,us=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ps=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hs=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ms=`#ifdef USE_IRIDESCENCE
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
#endif`,_s=`#ifdef USE_BUMPMAP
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
#endif`,gs=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ss=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xs=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Es=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ms=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ts=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,As=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Rs=`#define PI 3.141592653589793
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
} // validated`,bs=`vec3 transformedNormal = objectNormal;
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
#endif`,Cs=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ws=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ps=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ls=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ds="gl_FragColor = linearToOutputTexel( gl_FragColor );",Us=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ys=`#ifdef USE_ENVMAP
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
#endif`,Ns=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Is=`#ifdef USE_ENVMAP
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
#endif`,Fs=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Os=`#ifdef USE_ENVMAP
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
#endif`,Bs=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gs=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hs=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vs=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zs=`#ifdef USE_GRADIENTMAP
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
}`,ks=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ws=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xs=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qs=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ys=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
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
				#ifdef ENVMAP_TYPE_PMREM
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
#endif`,Ks=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zs=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$s=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qs=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Js=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
#endif`,js=`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,el=`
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,tl=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,nl=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,il=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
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
#endif`,al=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ol=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ll=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dl=`#if defined( USE_POINTS_UV )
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
#endif`,ul=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ml=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_l=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gl=`#ifdef USE_MORPHTARGETS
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
#endif`,vl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,El=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ml=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Al=`#ifdef USE_NORMALMAP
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
#endif`,Rl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ll=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ul=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Il=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ol=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,Bl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hl=`float getShadowMask() {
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
}`,Vl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zl=`#ifdef USE_SKINNING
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
#endif`,kl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wl=`#ifdef USE_SKINNING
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
#endif`,Xl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ql=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kl=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zl=`#ifdef USE_TRANSMISSION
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
#endif`,$l=`#ifdef USE_TRANSMISSION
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
#endif`,Ql=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Jl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,jl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,ec=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nc=`uniform sampler2D t2D;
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
}`,ic=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ac=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sc=`#include <common>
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
}`,lc=`#if DEPTH_PACKING == 3200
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
}`,cc=`#define DISTANCE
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
}`,fc=`#define DISTANCE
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
}`,dc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pc=`uniform float scale;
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
}`,hc=`uniform vec3 diffuse;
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
}`,mc=`#include <common>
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
}`,_c=`uniform vec3 diffuse;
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
}`,gc=`#define LAMBERT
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
}`,vc=`#define LAMBERT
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
}`,Sc=`#define MATCAP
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
}`,xc=`#define MATCAP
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
}`,Ec=`#define NORMAL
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
}`,Mc=`#define NORMAL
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
}`,Tc=`#define PHONG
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
}`,Ac=`#define PHONG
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
}`,Rc=`#define STANDARD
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
}`,bc=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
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
}`,Cc=`#define TOON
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
}`,wc=`#define TOON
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
}`,Pc=`uniform float size;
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
}`,Lc=`uniform vec3 diffuse;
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
}`,Dc=`#include <common>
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
}`,Uc=`uniform vec3 color;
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
}`,yc=`uniform float rotation;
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
}`,Nc=`uniform vec3 diffuse;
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
}`,Ne={alphahash_fragment:ns,alphahash_pars_fragment:is,alphamap_fragment:as,alphamap_pars_fragment:rs,alphatest_fragment:os,alphatest_pars_fragment:ss,aomap_fragment:ls,aomap_pars_fragment:cs,batching_pars_vertex:fs,batching_vertex:ds,begin_vertex:us,beginnormal_vertex:ps,bsdfs:hs,iridescence_fragment:ms,bumpmap_pars_fragment:_s,clipping_planes_fragment:gs,clipping_planes_pars_fragment:vs,clipping_planes_pars_vertex:Ss,clipping_planes_vertex:xs,color_fragment:Es,color_pars_fragment:Ms,color_pars_vertex:Ts,color_vertex:As,common:Rs,defaultnormal_vertex:bs,displacementmap_pars_vertex:Cs,displacementmap_vertex:ws,emissivemap_fragment:Ps,emissivemap_pars_fragment:Ls,colorspace_fragment:Ds,colorspace_pars_fragment:Us,envmap_fragment:ys,envmap_common_pars_fragment:Ns,envmap_pars_fragment:Is,envmap_pars_vertex:Fs,envmap_physical_pars_fragment:Ys,envmap_vertex:Os,fog_vertex:Bs,fog_pars_vertex:Gs,fog_fragment:Hs,fog_pars_fragment:Vs,gradientmap_pars_fragment:zs,lightmap_pars_fragment:ks,lights_lambert_fragment:Ws,lights_lambert_pars_fragment:Xs,lights_pars_begin:qs,lights_toon_fragment:Ks,lights_toon_pars_fragment:Zs,lights_phong_fragment:$s,lights_phong_pars_fragment:Qs,lights_physical_fragment:Js,lights_physical_pars_fragment:js,lights_fragment_begin:el,lights_fragment_maps:tl,lights_fragment_end:nl,lightprobes_pars_fragment:il,logdepthbuf_fragment:al,logdepthbuf_pars_fragment:rl,logdepthbuf_pars_vertex:ol,logdepthbuf_vertex:sl,map_fragment:ll,map_pars_fragment:cl,map_particle_fragment:fl,map_particle_pars_fragment:dl,metalnessmap_fragment:ul,metalnessmap_pars_fragment:pl,morphinstance_vertex:hl,morphcolor_vertex:ml,morphnormal_vertex:_l,morphtarget_pars_vertex:gl,morphtarget_vertex:vl,normal_fragment_begin:Sl,normal_fragment_maps:xl,normal_pars_fragment:El,normal_pars_vertex:Ml,normal_vertex:Tl,normalmap_pars_fragment:Al,clearcoat_normal_fragment_begin:Rl,clearcoat_normal_fragment_maps:bl,clearcoat_pars_fragment:Cl,iridescence_pars_fragment:wl,opaque_fragment:Pl,packing:Ll,premultiplied_alpha_fragment:Dl,project_vertex:Ul,dithering_fragment:yl,dithering_pars_fragment:Nl,roughnessmap_fragment:Il,roughnessmap_pars_fragment:Fl,shadowmap_pars_fragment:Ol,shadowmap_pars_vertex:Bl,shadowmap_vertex:Gl,shadowmask_pars_fragment:Hl,skinbase_vertex:Vl,skinning_pars_vertex:zl,skinning_vertex:kl,skinnormal_vertex:Wl,specularmap_fragment:Xl,specularmap_pars_fragment:ql,tonemapping_fragment:Yl,tonemapping_pars_fragment:Kl,transmission_fragment:Zl,transmission_pars_fragment:$l,uv_pars_fragment:Ql,uv_pars_vertex:Jl,uv_vertex:jl,worldpos_vertex:ec,background_vert:tc,background_frag:nc,backgroundCube_vert:ic,backgroundCube_frag:ac,cube_vert:rc,cube_frag:oc,depth_vert:sc,depth_frag:lc,distance_vert:cc,distance_frag:fc,equirect_vert:dc,equirect_frag:uc,linedashed_vert:pc,linedashed_frag:hc,meshbasic_vert:mc,meshbasic_frag:_c,meshlambert_vert:gc,meshlambert_frag:vc,meshmatcap_vert:Sc,meshmatcap_frag:xc,meshnormal_vert:Ec,meshnormal_frag:Mc,meshphong_vert:Tc,meshphong_frag:Ac,meshphysical_vert:Rc,meshphysical_frag:bc,meshtoon_vert:Cc,meshtoon_frag:wc,points_vert:Pc,points_frag:Lc,shadow_vert:Dc,shadow_frag:Uc,sprite_vert:yc,sprite_frag:Nc},ge={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Ot={basic:{uniforms:bt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:bt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:bt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:bt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:bt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new qe(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:bt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:bt([ge.points,ge.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:bt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:bt([ge.common,ge.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:bt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:bt([ge.sprite,ge.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distance:{uniforms:bt([ge.common,ge.displacementmap,{referencePosition:{value:new Ie},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distance_vert,fragmentShader:Ne.distance_frag},shadow:{uniforms:bt([ge.lights,ge.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};Ot.physical={uniforms:bt([Ot.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};const Ln={r:0,b:0,g:0},Ic=new rn,fr=new He;fr.set(-1,0,0,0,1,0,0,0,1);function Fc(e,n,t,i,r,a){const f=new qe(0);let u=r===!0?0:1,R,x,M=null,C=0,m=null;function _(g){let y=g.isScene===!0?g.background:null;if(y&&y.isTexture){const S=g.backgroundBlurriness>0;y=n.get(y,S)}return y}function h(g){let y=!1;const S=_(g);S===null?d(f,u):S&&S.isColor&&(d(S,1),y=!0);const P=e.xr.getEnvironmentBlendMode();P==="additive"?t.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(e.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function b(g,y){const S=_(y);S&&S.isCubeTexture?(x===void 0&&(x=new Pt(new ln(1,1,1),new rt({name:"BackgroundCubeMaterial",uniforms:oi(Ot.backgroundCube.uniforms),vertexShader:Ot.backgroundCube.vertexShader,fragmentShader:Ot.backgroundCube.fragmentShader,side:Lt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),x.geometry.deleteAttribute("normal"),x.geometry.deleteAttribute("uv"),x.onBeforeRender=function(P,T,s){this.matrixWorld.copyPosition(s.matrixWorld)},Object.defineProperty(x.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(x)),x.material.uniforms.envMap.value=S,x.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,x.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,x.material.uniforms.backgroundRotation.value.setFromMatrix4(Ic.makeRotationFromEuler(y.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&x.material.uniforms.backgroundRotation.value.premultiply(fr),x.material.toneMapped=nt.getTransfer(S.colorSpace)!==Qe,(M!==S||C!==S.version||m!==e.toneMapping)&&(x.material.needsUpdate=!0,M=S,C=S.version,m=e.toneMapping),x.layers.enableAll(),g.unshift(x,x.geometry,x.material,0,0,null)):S&&S.isTexture&&(R===void 0&&(R=new Pt(new cn(2,2),new rt({name:"BackgroundMaterial",uniforms:oi(Ot.background.uniforms),vertexShader:Ot.background.vertexShader,fragmentShader:Ot.background.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),R.geometry.deleteAttribute("normal"),Object.defineProperty(R.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(R)),R.material.uniforms.t2D.value=S,R.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,R.material.toneMapped=nt.getTransfer(S.colorSpace)!==Qe,S.matrixAutoUpdate===!0&&S.updateMatrix(),R.material.uniforms.uvTransform.value.copy(S.matrix),(M!==S||C!==S.version||m!==e.toneMapping)&&(R.material.needsUpdate=!0,M=S,C=S.version,m=e.toneMapping),R.layers.enableAll(),g.unshift(R,R.geometry,R.material,0,0,null))}function d(g,y){g.getRGB(Ln,qa(e)),t.buffers.color.setClear(Ln.r,Ln.g,Ln.b,y,a)}function l(){x!==void 0&&(x.geometry.dispose(),x.material.dispose(),x=void 0),R!==void 0&&(R.geometry.dispose(),R.material.dispose(),R=void 0)}return{getClearColor:function(){return f},setClearColor:function(g,y=1){f.set(g),u=y,d(f,u)},getClearAlpha:function(){return u},setClearAlpha:function(g){u=g,d(f,u)},render:h,addToRenderList:b,dispose:l}}function Oc(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=m(null);let a=r,f=!1;function u(U,N,F,A,V){let H=!1;const q=C(U,A,F,N);a!==q&&(a=q,x(a.object)),H=_(U,A,F,V),H&&h(U,A,F,V),V!==null&&n.update(V,e.ELEMENT_ARRAY_BUFFER),(H||f)&&(f=!1,S(U,N,F,A),V!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(V).buffer))}function R(){return e.createVertexArray()}function x(U){return e.bindVertexArray(U)}function M(U){return e.deleteVertexArray(U)}function C(U,N,F,A){const V=A.wireframe===!0;let H=i[N.id];H===void 0&&(H={},i[N.id]=H);const q=U.isInstancedMesh===!0?U.id:0;let J=H[q];J===void 0&&(J={},H[q]=J);let X=J[F.id];X===void 0&&(X={},J[F.id]=X);let Q=X[V];return Q===void 0&&(Q=m(R()),X[V]=Q),Q}function m(U){const N=[],F=[],A=[];for(let V=0;V<t;V++)N[V]=0,F[V]=0,A[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:F,attributeDivisors:A,object:U,attributes:{},index:null}}function _(U,N,F,A){const V=a.attributes,H=N.attributes;let q=0;const J=F.getAttributes();for(const X in J)if(J[X].location>=0){const j=V[X];let ee=H[X];if(ee===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(ee=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(ee=U.instanceColor)),j===void 0||j.attribute!==ee||ee&&j.data!==ee.data)return!0;q++}return a.attributesNum!==q||a.index!==A}function h(U,N,F,A){const V={},H=N.attributes;let q=0;const J=F.getAttributes();for(const X in J)if(J[X].location>=0){let j=H[X];j===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(j=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(j=U.instanceColor));const ee={};ee.attribute=j,j&&j.data&&(ee.data=j.data),V[X]=ee,q++}a.attributes=V,a.attributesNum=q,a.index=A}function b(){const U=a.newAttributes;for(let N=0,F=U.length;N<F;N++)U[N]=0}function d(U){l(U,0)}function l(U,N){const F=a.newAttributes,A=a.enabledAttributes,V=a.attributeDivisors;F[U]=1,A[U]===0&&(e.enableVertexAttribArray(U),A[U]=1),V[U]!==N&&(e.vertexAttribDivisor(U,N),V[U]=N)}function g(){const U=a.newAttributes,N=a.enabledAttributes;for(let F=0,A=N.length;F<A;F++)N[F]!==U[F]&&(e.disableVertexAttribArray(F),N[F]=0)}function y(U,N,F,A,V,H,q){q===!0?e.vertexAttribIPointer(U,N,F,V,H):e.vertexAttribPointer(U,N,F,A,V,H)}function S(U,N,F,A){b();const V=A.attributes,H=F.getAttributes(),q=N.defaultAttributeValues;for(const J in H){const X=H[J];if(X.location>=0){let Q=V[J];if(Q===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(Q=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(Q=U.instanceColor)),Q!==void 0){const j=Q.normalized,ee=Q.itemSize,Ae=n.get(Q);if(Ae===void 0)continue;const k=Ae.buffer,te=Ae.type,fe=Ae.bytesPerElement,ae=te===e.INT||te===e.UNSIGNED_INT||Q.gpuType===Za;if(Q.isInterleavedBufferAttribute){const re=Q.data,we=re.isInterleavedBuffer===!0?re.stride:re.itemSize,it=Q.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let Te=0;Te<X.locationSize;Te++)l(X.location+Te,re.meshPerAttribute);U.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Te=0;Te<X.locationSize;Te++)d(X.location+Te);e.bindBuffer(e.ARRAY_BUFFER,k);for(let Te=0;Te<X.locationSize;Te++)y(X.location+Te,ee/X.locationSize,te,j,we*fe,(it+ee/X.locationSize*Te)*fe,ae)}else{if(Q.isInstancedBufferAttribute){for(let re=0;re<X.locationSize;re++)l(X.location+re,Q.meshPerAttribute);U.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let re=0;re<X.locationSize;re++)d(X.location+re);e.bindBuffer(e.ARRAY_BUFFER,k);for(let re=0;re<X.locationSize;re++)y(X.location+re,ee/X.locationSize,te,j,ee*fe,ee/X.locationSize*re*fe,ae)}}else if(q!==void 0){const j=q[J];if(j!==void 0)switch(j.length){case 2:e.vertexAttrib2fv(X.location,j);break;case 3:e.vertexAttrib3fv(X.location,j);break;case 4:e.vertexAttrib4fv(X.location,j);break;default:e.vertexAttrib1fv(X.location,j)}}}}g()}function P(){G();for(const U in i){const N=i[U];for(const F in N){const A=N[F];for(const V in A){const H=A[V];for(const q in H)M(H[q].object),delete H[q];delete A[V]}}delete i[U]}}function T(U){if(i[U.id]===void 0)return;const N=i[U.id];for(const F in N){const A=N[F];for(const V in A){const H=A[V];for(const q in H)M(H[q].object),delete H[q];delete A[V]}}delete i[U.id]}function s(U){for(const N in i){const F=i[N];for(const A in F){const V=F[A];if(V[U.id]===void 0)continue;const H=V[U.id];for(const q in H)M(H[q].object),delete H[q];delete V[U.id]}}}function v(U){for(const N in i){const F=i[N],A=U.isInstancedMesh===!0?U.id:0,V=F[A];if(V!==void 0){for(const H in V){const q=V[H];for(const J in q)M(q[J].object),delete q[J];delete V[H]}delete F[A],Object.keys(F).length===0&&delete i[N]}}}function G(){L(),f=!0,a!==r&&(a=r,x(a.object))}function L(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:u,reset:G,resetDefaultState:L,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfObject:v,releaseStatesOfProgram:s,initAttributes:b,enableAttribute:d,disableUnusedAttributes:g}}function Bc(e,n,t){let i;function r(R){i=R}function a(R,x){e.drawArrays(i,R,x),t.update(x,i,1)}function f(R,x,M){M!==0&&(e.drawArraysInstanced(i,R,x,M),t.update(x,i,M))}function u(R,x,M){if(M===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,R,0,x,0,M);let m=0;for(let _=0;_<M;_++)m+=x[_];t.update(m,i,1)}this.setMode=r,this.render=a,this.renderInstances=f,this.renderMultiDraw=u}function Gc(e,n,t,i){let r;function a(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){const s=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(s.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function f(s){return!(s!==Yt&&i.convert(s)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(s){const v=s===Bt&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(s!==yt&&s!==qt&&!v&&i.convert(s)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function R(s){if(s==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";s="mediump"}return s==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let x=t.precision!==void 0?t.precision:"highp";const M=R(x);M!==x&&(Xe("WebGLRenderer:",x,"not supported, using",M,"instead."),x=M);const C=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),m=t.logarithmicDepthBuffer===!0&&C===!1;t.reversedDepthBuffer===!0&&C===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&C===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const _=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=e.getParameter(e.MAX_TEXTURE_SIZE),d=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),l=e.getParameter(e.MAX_VERTEX_ATTRIBS),g=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),S=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),P=e.getParameter(e.MAX_SAMPLES),T=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:R,textureFormatReadable:f,textureTypeReadable:u,precision:x,logarithmicDepthBuffer:m,reversedDepthBuffer:C,maxTextures:_,maxVertexTextures:h,maxTextureSize:b,maxCubemapSize:d,maxAttributes:l,maxVertexUniforms:g,maxVaryings:y,maxFragmentUniforms:S,maxSamples:P,samples:T}}function Hc(e){const n=this;let t=null,i=0,r=!1,a=!1;const f=new po,u=new He,R={value:null,needsUpdate:!1};this.uniform=R,this.numPlanes=0,this.numIntersection=0,this.init=function(C,m){const _=C.length!==0||m||i!==0||r;return r=m,i=C.length,_},this.beginShadows=function(){a=!0,M(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(C,m){t=M(C,m,0)},this.setState=function(C,m,_){const h=C.clippingPlanes,b=C.clipIntersection,d=C.clipShadows,l=e.get(C);if(!r||h===null||h.length===0||a&&!d)a?M(null):x();else{const g=a?0:i,y=g*4;let S=l.clippingState||null;R.value=S,S=M(h,m,y,_);for(let P=0;P!==y;++P)S[P]=t[P];l.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=g}};function x(){R.value!==t&&(R.value=t,R.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function M(C,m,_,h){const b=C!==null?C.length:0;let d=null;if(b!==0){if(d=R.value,h!==!0||d===null){const l=_+b*4,g=m.matrixWorldInverse;u.getNormalMatrix(g),(d===null||d.length<l)&&(d=new Float32Array(l));for(let y=0,S=_;y!==b;++y,S+=4)f.copy(C[y]).applyMatrix4(g,u),f.normal.toArray(d,S),d[S+3]=f.constant}R.value=d,R.needsUpdate=!0}return n.numPlanes=b,n.numIntersection=0,d}}class pi extends It{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},r=[i,i,i,i,i,i];this.texture=new Ya(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ln(5,5,5),a=new rt({name:"CubemapFromEquirect",uniforms:oi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Lt,blending:an});a.uniforms.tEquirect.value=t;const f=new Pt(r,a),u=t.minFilter;return t.minFilter===Xt&&(t.minFilter=Nt),new si(1,10,this).update(n,f),t.minFilter=u,f.geometry.dispose(),f.material.dispose(),this}clear(n,t=!0,i=!0,r=!0){const a=n.getRenderTarget();for(let f=0;f<6;f++)n.setRenderTarget(this,f),n.clear(t,i,r);n.setRenderTarget(a)}}const ua=256,Vc=3,zc=20,dr=256,ur=16,kc=3,Wc=new Ie,Xc=new qe;class Hn{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new si(1,10,null),this._boxMesh=new Pt(new ln(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,r=100,a={}){const{size:f=256,position:u=Wc}=a,R=this._renderer;this._setSize(f);const x=this._allocateTarget(),M=this._getSourceTarget(!0);t>0&&(M.texture.mipmapsAutoUpdate=!1);const C=R.autoClear,m=R.autoClearColor,_=R.autoClearDepth,h=R.autoClearStencil,b=n.background;R.autoClear=!0,R.autoClearColor=!0,R.autoClearDepth=!0,R.autoClearStencil=!0,b===null&&(n.background=R.getClearColor(Xc));const d=new si(i,r,M);return d.position.copy(u),d.update(R,n),R.autoClear=C,R.autoClearColor=m,R.autoClearDepth=_,R.autoClearStencil=h,n.background=b,t>0&&(M.texture.mipmapsAutoUpdate=!0,this._blur(x,t)),this._applyPMREM(x),x}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ma(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ha(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(ua,Fo(n))}_fromTexture(n,t){n.mapping===Gn||n.mapping===Tn?this._setSize(n.image.length===0?ua:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(n),this._applyPMREM(i),i}_allocateTarget(){const n=this._cubeSize,t=pa(n,!1,!1),i=Math.log2(n)-Vc;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:n>>r,height:n>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=pa(t,!0,n)),this._sourceTarget}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(n,t,i){const r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=n,a.activeMipmapLevel=t;const f=n.width>>t;n.viewport.set(0,0,f,f),a.update(this._renderer,r),n.viewport.set(0,0,n.width,n.height)}_textureToCubemap(n){let t;n.mapping===Gn||n.mapping===Tn?(this._cubemapMaterial===null&&(this._cubemapMaterial=ma()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ha()),t=this._equirectMaterial),t.uniforms.envMap.value=n,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=qc(),this._integrationMaterial=Yc());const t=this._cubeSize,i=n.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/ur);for(let f=0;f<=i;f++){const u=Hn.lodToRoughness(f,i);if(f>i-kc)a.roughness.value=u,this._renderCube(n,f,this._integrationMaterial);else{const R=u>0?Math.log2(t)+.5*Math.log2(6/(dr*Math.pow(u,4)))+.5:0;r.roughness.value=u,r.lodBias.value=R,this._renderCube(n,f,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=Kc());const i=this._blurMaterial,r=i.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(n,0,i),r.envMap.value=n.texture,this._renderCube(a,0,i)}}function pa(e,n,t){return new pi(e,{minFilter:Xt,generateMipmaps:n,type:Bt,colorSpace:rr,depthBuffer:t})}function bn(e,n,t){return new rt({name:e,uniforms:n,vertexShader:Ne.cube_vert,fragmentShader:t,side:Lt,blending:an,depthTest:!1,depthWrite:!1})}function qc(){return bn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dr}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Yc(){return bn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ur}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Kc(){return bn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zc}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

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

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ha(){return bn("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ma(){return bn("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Zc(e){let n=new WeakMap,t=new WeakMap,i=null;function r(m,_=!1){return m==null?null:_?f(m):a(m)}function a(m){if(m&&m.isTexture){const _=m.mapping;if(_===Jn||_===jn)if(n.has(m)){const h=n.get(m).texture;return u(h,m.mapping)}else{const h=m.image;if(h&&h.height>0){const b=new pi(h.height);return b.fromEquirectangularTexture(e,m),n.set(m,b),m.addEventListener("dispose",x),u(b.texture,m.mapping)}else return null}}return m}function f(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){const _=m.mapping,h=_===Jn||_===jn,b=_===Gn||_===Tn;if(h||b){let d=t.get(m);const l=d!==void 0?d.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==l)return i===null&&(i=new Hn(e)),d=h?i.fromEquirectangular(m,d):i.fromCubemap(m,d),d.texture.pmremVersion=m.pmremVersion,t.set(m,d),d.texture;if(d!==void 0)return d.texture;{const g=m.image;return h&&g&&g.height>0||b&&g&&R(g)?(i===null&&(i=new Hn(e)),d=h?i.fromEquirectangular(m):i.fromCubemap(m),d.texture.pmremVersion=m.pmremVersion,t.set(m,d),m.addEventListener("dispose",M),d.texture):null}}}return m}function u(m,_){return _===Jn?m.mapping=Gn:_===jn&&(m.mapping=Tn),m}function R(m){let _=0;const h=6;for(let b=0;b<h;b++)m[b]!==void 0&&_++;return _===h}function x(m){const _=m.target;_.removeEventListener("dispose",x);const h=n.get(_);h!==void 0&&(n.delete(_),h.dispose())}function M(m){const _=m.target;_.removeEventListener("dispose",M);const h=t.get(_);h!==void 0&&(t.delete(_),h.dispose())}function C(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:C}}function $c(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const r=e.getExtension(i);return n[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&uo("WebGLRenderer: "+i+" extension not supported."),r}}}function Qc(e,n,t,i){const r={},a=new WeakMap,f=new FinalizationRegistry(h=>delete r[h]);function u(h){R(h.target)}function R(h){h.index!==null&&n.remove(h.index);for(const d in h.attributes)n.remove(h.attributes[d]);h.removeEventListener("dispose",u),delete r[h.id],f.unregister(h);const b=a.get(h);b&&(n.remove(b),a.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function x(h,b){return r[b.id]!==void 0||(b.addEventListener("dispose",u),r[b.id]=new WeakRef(b),f.register(b,b.id,b),t.memory.geometries++),b}function M(h){const b=h.attributes;for(const d in b)n.update(b[d],e.ARRAY_BUFFER)}function C(h){const b=h.index,d=h.attributes.position;let l=0;if(d===void 0)return;const g=b!==null?b.array.length:d.array.length/3-1,y=d.count>=65535?yo:No,S=new y(Math.ceil(g/3)*6,1),P=S.array;if(b!==null){const s=b.array;l=b.version;for(let v=0,G=0;v<g;v+=3){const L=s[v+0],U=s[v+1],N=s[v+2];P[G++]=L,P[G++]=U,P[G++]=U,P[G++]=N,P[G++]=N,P[G++]=L}}else{l=d.version;for(let s=0,v=0;s<g;s+=3){const G=s+0,L=s+1,U=s+2;P[v++]=G,P[v++]=L,P[v++]=L,P[v++]=U,P[v++]=U,P[v++]=G}}S.version=l;const T=a.get(h);T&&n.remove(T),a.set(h,S)}function m(h){const b=a.get(h);if(b){const d=h.index;d!==null&&b.version<d.version&&C(h)}else C(h);return a.get(h)}function _(){for(const h in r){const b=r[h].deref();b!==void 0&&R(b)}}return{get:x,update:M,getWireframeAttribute:m,dispose:_}}function Jc(e,n,t){let i;function r(C){i=C}let a,f;function u(C){a=C.type,f=C.bytesPerElement}function R(C,m){e.drawElements(i,m,a,C*f),t.update(m,i,1)}function x(C,m,_){_!==0&&(e.drawElementsInstanced(i,m,a,C*f,_),t.update(m,i,_))}function M(C,m,_){if(_===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,a,C,0,_);let b=0;for(let d=0;d<_;d++)b+=m[d];t.update(b,i,1)}this.setMode=r,this.setIndex=u,this.render=R,this.renderInstances=x,this.renderMultiDraw=M}function jc(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,f,u){switch(t.calls++,f){case e.TRIANGLES:t.triangles+=u*(a/3);break;case e.LINES:t.lines+=u*(a/2);break;case e.LINE_STRIP:t.lines+=u*(a-1);break;case e.LINE_LOOP:t.lines+=u*a;break;case e.POINTS:t.points+=u*a;break;default:je("WebGLInfo: Unknown draw mode:",f);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:i}}function ef(e,n,t){const i=new WeakMap,r=new Ct;function a(f,u,R){const x=f.morphTargetInfluences,M=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,C=M!==void 0?M.length:0;let m=i.get(u);if(m===void 0||m.count!==C){let G=function(){s.dispose(),i.delete(u),u.removeEventListener("dispose",G)};m!==void 0&&m.texture.dispose();const _=u.morphAttributes.position!==void 0,h=u.morphAttributes.normal!==void 0,b=u.morphAttributes.color!==void 0,d=u.morphAttributes.position||[],l=u.morphAttributes.normal||[],g=u.morphAttributes.color||[];let y=0;_===!0&&(y=1),h===!0&&(y=2),b===!0&&(y=3);let S=u.attributes.position.count*y,P=1;S>n.maxTextureSize&&(P=Math.ceil(S/n.maxTextureSize),S=n.maxTextureSize);const T=new Float32Array(S*P*4*C),s=new $a(T,S,P,C);s.type=qt,s.needsUpdate=!0;const v=y*4;for(let L=0;L<C;L++){const U=d[L],N=l[L],F=g[L],A=S*P*4*L;for(let V=0;V<U.count;V++){const H=V*v;_===!0&&(r.fromBufferAttribute(U,V),T[A+H+0]=r.x,T[A+H+1]=r.y,T[A+H+2]=r.z,T[A+H+3]=0),h===!0&&(r.fromBufferAttribute(N,V),T[A+H+4]=r.x,T[A+H+5]=r.y,T[A+H+6]=r.z,T[A+H+7]=0),b===!0&&(r.fromBufferAttribute(F,V),T[A+H+8]=r.x,T[A+H+9]=r.y,T[A+H+10]=r.z,T[A+H+11]=F.itemSize===4?r.w:1)}}m={count:C,texture:s,size:new gt(S,P)},i.set(u,m),u.addEventListener("dispose",G)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)R.getUniforms().setValue(e,"morphTexture",f.morphTexture,t);else{let _=0;for(let b=0;b<x.length;b++)_+=x[b];const h=u.morphTargetsRelative?1:1-_;R.getUniforms().setValue(e,"morphTargetBaseInfluence",h),R.getUniforms().setValue(e,"morphTargetInfluences",x)}R.getUniforms().setValue(e,"morphTargetsTexture",m.texture,t),R.getUniforms().setValue(e,"morphTargetsTextureSize",m.size)}return{update:a}}function tf(e,n,t,i,r){let a=new WeakMap;function f(x){const M=r.render.frame,C=x.geometry,m=n.get(x,C);if(a.get(m)!==M&&(n.update(m),a.set(m,M)),x.isInstancedMesh&&(x.hasEventListener("dispose",R)===!1&&x.addEventListener("dispose",R),a.get(x)!==M&&(t.update(x.instanceMatrix,e.ARRAY_BUFFER),x.instanceColor!==null&&t.update(x.instanceColor,e.ARRAY_BUFFER),a.set(x,M))),x.isSkinnedMesh){const _=x.skeleton;a.get(_)!==M&&(_.update(),a.set(_,M))}return m}function u(){a=new WeakMap}function R(x){const M=x.target;M.removeEventListener("dispose",R),i.releaseStatesOfObject(M),t.remove(M.instanceMatrix),M.instanceColor!==null&&t.remove(M.instanceColor)}return{update:f,dispose:u}}const nf={[ar]:"LINEAR_TONE_MAPPING",[ir]:"REINHARD_TONE_MAPPING",[nr]:"CINEON_TONE_MAPPING",[tr]:"ACES_FILMIC_TONE_MAPPING",[er]:"AGX_TONE_MAPPING",[ja]:"NEUTRAL_TONE_MAPPING",[Ja]:"CUSTOM_TONE_MAPPING"};function af(e,n,t,i,r,a){const f=new It(n,t,{type:e,depthBuffer:r,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let u=null,R=null,x=null;const M=new zt;M.setAttribute("position",new Mn([-1,3,0,-1,-1,0,3,-1,0],3)),M.setAttribute("uv",new Mn([0,2,0,0,2,0],2));const C=new oo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new Pt(M,C),_=new Ha(-1,1,1,-1,0,1);let h=null,b=null,d=!1,l,g=null,y=[],S=!1;this.setSize=function(P,T){f.setSize(P,T),u!==null&&u.setSize(P,T),R!==null&&R.setSize(P,T);for(let s=0;s<y.length;s++){const v=y[s];v.setSize&&v.setSize(P,T)}},this.setEffects=function(P){y=P,S=y.length>0&&y[0].isRenderPass===!0;const T=f.width,s=f.height;y.length>0&&u===null&&(u=new It(T,s,{type:Bt,depthBuffer:!1,stencilBuffer:!1}),R=new It(T,s,{type:Bt,depthBuffer:!1,stencilBuffer:!1}));const v=r===!0&&y.some(G=>G.needsDepthTexture===!0);v!==(f.depthTexture!==null)&&(v===!0&&x===null&&(x=new xn(T,s),a===!0&&(x.format=en,x.type=sn)),f.dispose(),f.depthTexture=v?x:null,f.resolveDepthBuffer=v,f.storeMultisampledDepthBuffer=v);for(let G=0;G<y.length;G++){const L=y[G];L.setSize&&L.setSize(T,s),v&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(x)}},this.begin=function(P,T){if(d||P.toneMapping===Ht&&y.length===0)return!1;if(g=T,T!==null){const s=T.width,v=T.height;(f.width!==s||f.height!==v)&&this.setSize(s,v)}return S===!1&&P.setRenderTarget(f),l=P.toneMapping,P.toneMapping=Ht,!0},this.hasRenderPass=function(){return S},this.end=function(P,T){P.toneMapping=l,d=!0;let s=f,v=u;for(let G=0;G<y.length;G++){const L=y[G];L.enabled!==!1&&(L.render(P,v,s,T),L.needsSwap!==!1&&(s=v,v=v===u?R:u))}if(h!==P.outputColorSpace||b!==P.toneMapping){h=P.outputColorSpace,b=P.toneMapping,C.defines={},nt.getTransfer(h)===Qe&&(C.defines.SRGB_TRANSFER="");const G=nf[b];G&&(C.defines[G]=""),C.needsUpdate=!0}C.uniforms.tDiffuse.value=s.texture,P.setRenderTarget(g),P.render(m,_),g=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){f.dispose(),u!==null&&u.dispose(),R!==null&&R.dispose(),M.dispose(),C.dispose()}}const pr=new zo,hr=new xn(1,1),mr=new Ga(1),_r=new $a,gr=new Vo,vr=new Ya,_a=[],ga=[],va=new Float32Array(16),Sa=new Float32Array(9),xa=new Float32Array(4);function fn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const r=n*t;let a=_a[r];if(a===void 0&&(a=new Float32Array(r),_a[r]=a),n!==0){i.toArray(a,0);for(let f=1,u=0;f!==n;++f)u+=t,e[f].toArray(a,u)}return a}function dt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function ut(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function zn(e,n){let t=ga[n];t===void 0&&(t=new Int32Array(n),ga[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function rf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function of(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(dt(t,n))return;e.uniform2fv(this.addr,n),ut(t,n)}}function sf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(dt(t,n))return;e.uniform3fv(this.addr,n),ut(t,n)}}function lf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(dt(t,n))return;e.uniform4fv(this.addr,n),ut(t,n)}}function cf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(dt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),ut(t,n)}else{if(dt(t,i))return;xa.set(i),e.uniformMatrix2fv(this.addr,!1,xa),ut(t,i)}}function ff(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(dt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),ut(t,n)}else{if(dt(t,i))return;Sa.set(i),e.uniformMatrix3fv(this.addr,!1,Sa),ut(t,i)}}function df(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(dt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),ut(t,n)}else{if(dt(t,i))return;va.set(i),e.uniformMatrix4fv(this.addr,!1,va),ut(t,i)}}function uf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function pf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(dt(t,n))return;e.uniform2iv(this.addr,n),ut(t,n)}}function hf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(dt(t,n))return;e.uniform3iv(this.addr,n),ut(t,n)}}function mf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(dt(t,n))return;e.uniform4iv(this.addr,n),ut(t,n)}}function _f(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function gf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(dt(t,n))return;e.uniform2uiv(this.addr,n),ut(t,n)}}function vf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(dt(t,n))return;e.uniform3uiv(this.addr,n),ut(t,n)}}function Sf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(dt(t,n))return;e.uniform4uiv(this.addr,n),ut(t,n)}}function kn(e){return e.version===0&&(e.compareFunction=Ba,e.needsUpdate=!0),e}function xf(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let a;this.type===e.SAMPLER_2D_SHADOW?a=kn(hr):a=pr,t.setTexture2D(n||a,r)}function Ef(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(n||gr,r)}function Mf(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let a;this.type===e.SAMPLER_CUBE_SHADOW?a=kn(mr):a=vr,t.setTextureCube(n||a,r)}function Tf(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(n||_r,r)}function Af(e){switch(e){case 5126:return rf;case 35664:return of;case 35665:return sf;case 35666:return lf;case 35674:return cf;case 35675:return ff;case 35676:return df;case 5124:case 35670:return uf;case 35667:case 35671:return pf;case 35668:case 35672:return hf;case 35669:case 35673:return mf;case 5125:return _f;case 36294:return gf;case 36295:return vf;case 36296:return Sf;case 35678:case 36198:case 36298:case 36306:case 35682:return xf;case 35679:case 36299:case 36307:return Ef;case 35680:case 36300:case 36308:case 36293:return Mf;case 36289:case 36303:case 36311:case 36292:return Tf}}function Rf(e,n){e.uniform1fv(this.addr,n)}function bf(e,n){const t=fn(n,this.size,2);e.uniform2fv(this.addr,t)}function Cf(e,n){const t=fn(n,this.size,3);e.uniform3fv(this.addr,t)}function wf(e,n){const t=fn(n,this.size,4);e.uniform4fv(this.addr,t)}function Pf(e,n){const t=fn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Lf(e,n){const t=fn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Df(e,n){const t=fn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Uf(e,n){e.uniform1iv(this.addr,n)}function yf(e,n){e.uniform2iv(this.addr,n)}function Nf(e,n){e.uniform3iv(this.addr,n)}function If(e,n){e.uniform4iv(this.addr,n)}function Ff(e,n){e.uniform1uiv(this.addr,n)}function Of(e,n){e.uniform2uiv(this.addr,n)}function Bf(e,n){e.uniform3uiv(this.addr,n)}function Gf(e,n){e.uniform4uiv(this.addr,n)}function Hf(e,n,t){const i=this.cache,r=n.length,a=zn(t,r);dt(i,a)||(e.uniform1iv(this.addr,a),ut(i,a));let f;this.type===e.SAMPLER_2D_SHADOW?f=kn(hr):f=pr;for(let u=0;u!==r;++u)t.setTexture2D(n[u]||f,a[u])}function Vf(e,n,t){const i=this.cache,r=n.length,a=zn(t,r);dt(i,a)||(e.uniform1iv(this.addr,a),ut(i,a));for(let f=0;f!==r;++f)t.setTexture3D(n[f]||gr,a[f])}function zf(e,n,t){const i=this.cache,r=n.length,a=zn(t,r);dt(i,a)||(e.uniform1iv(this.addr,a),ut(i,a));let f;this.type===e.SAMPLER_CUBE_SHADOW?f=kn(mr):f=vr;for(let u=0;u!==r;++u)t.setTextureCube(n[u]||f,a[u])}function kf(e,n,t){const i=this.cache,r=n.length,a=zn(t,r);dt(i,a)||(e.uniform1iv(this.addr,a),ut(i,a));for(let f=0;f!==r;++f)t.setTexture2DArray(n[f]||_r,a[f])}function Wf(e){switch(e){case 5126:return Rf;case 35664:return bf;case 35665:return Cf;case 35666:return wf;case 35674:return Pf;case 35675:return Lf;case 35676:return Df;case 5124:case 35670:return Uf;case 35667:case 35671:return yf;case 35668:case 35672:return Nf;case 35669:case 35673:return If;case 5125:return Ff;case 36294:return Of;case 36295:return Bf;case 36296:return Gf;case 35678:case 36198:case 36298:case 36306:case 35682:return Hf;case 35679:case 36299:case 36307:return Vf;case 35680:case 36300:case 36308:case 36293:return zf;case 36289:case 36303:case 36311:case 36292:return kf}}class Xf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Af(t.type)}}class qf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wf(t.type)}}class Yf{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const r=this.seq;for(let a=0,f=r.length;a!==f;++a){const u=r[a];u.setValue(n,t[u.id],i)}}}const ti=/(\w+)(\])?(\[|\.)?/g;function Ea(e,n){e.seq.push(n),e.map[n.id]=n}function Kf(e,n,t){const i=e.name,r=i.length;for(ti.lastIndex=0;;){const a=ti.exec(i),f=ti.lastIndex;let u=a[1];const R=a[2]==="]",x=a[3];if(R&&(u=u|0),x===void 0||x==="["&&f+2===r){Ea(t,x===void 0?new Xf(u,e,n):new qf(u,e,n));break}else{let C=t.map[u];C===void 0&&(C=new Yf(u),Ea(t,C)),t=C}}}class Fn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let f=0;f<i;++f){const u=n.getActiveUniform(t,f),R=n.getUniformLocation(t,u.name);Kf(u,R,this)}const r=[],a=[];for(const f of this.seq)f.type===n.SAMPLER_2D_SHADOW||f.type===n.SAMPLER_CUBE_SHADOW||f.type===n.SAMPLER_2D_ARRAY_SHADOW?r.push(f):a.push(f);r.length>0&&(this.seq=r.concat(a))}setValue(n,t,i,r){const a=this.map[t];a!==void 0&&a.setValue(n,i,r)}setOptional(n,t,i){const r=t[i];r!==void 0&&this.setValue(n,i,r)}static upload(n,t,i,r){for(let a=0,f=t.length;a!==f;++a){const u=t[a],R=i[u.id];R.needsUpdate!==!1&&u.setValue(n,R.value,r)}}static seqWithValue(n,t){const i=[];for(let r=0,a=n.length;r!==a;++r){const f=n[r];f.id in t&&i.push(f)}return i}}function Ma(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Zf=37297;let $f=0;function Qf(e,n){const t=e.split(`
`),i=[],r=Math.max(n-6,0),a=Math.min(n+6,t.length);for(let f=r;f<a;f++){const u=f+1;i.push(`${u===n?">":" "} ${u}: ${t[f]}`)}return i.join(`
`)}const Ta=new He;function Jf(e){nt._getMatrix(Ta,nt.workingColorSpace,e);const n=`mat3( ${Ta.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(e)){case Qa:return[n,"LinearTransferOETF"];case Qe:return[n,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Aa(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),a=(e.getShaderInfoLog(n)||"").trim();if(i&&a==="")return"";const f=/ERROR: 0:(\d+)/.exec(a);if(f){const u=parseInt(f[1]);return t.toUpperCase()+`

`+a+`

`+Qf(e.getShaderSource(n),u)}else return a}function jf(e,n){const t=Jf(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const ed={[ar]:"Linear",[ir]:"Reinhard",[nr]:"Cineon",[tr]:"ACESFilmic",[er]:"AgX",[ja]:"Neutral",[Ja]:"Custom"};function td(e,n){const t=ed[n];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Dn=new Ie;function nd(){nt.getLuminanceCoefficients(Dn);const e=Dn.x.toFixed(4),n=Dn.y.toFixed(4),t=Dn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function id(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_n).join(`
`)}function ad(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function rd(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=e.getActiveAttrib(n,r),f=a.name;let u=1;a.type===e.FLOAT_MAT2&&(u=2),a.type===e.FLOAT_MAT3&&(u=3),a.type===e.FLOAT_MAT4&&(u=4),t[f]={type:a.type,location:e.getAttribLocation(n,f),locationSize:u}}return t}function _n(e){return e!==""}function Ra(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function ba(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const od=/^[ \t]*#include +<([\w\d./]+)>/gm;function fi(e){return e.replace(od,sd)}function sd(e,n){const t=Ne[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return fi(t)}const ld=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ca(e){return e.replace(ld,cd)}function cd(e,n,t,i){let r="";for(let a=parseInt(n);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function wa(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}const fd={[yn]:"SHADOWMAP_TYPE_PCF",[mn]:"SHADOWMAP_TYPE_VSM"};function dd(e){return fd[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ud={[Tn]:"ENVMAP_MODE_REFRACTION"};function pd(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":ud[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const hd={[Ho]:"ENVMAP_BLENDING_MULTIPLY",[Go]:"ENVMAP_BLENDING_MIX",[Bo]:"ENVMAP_BLENDING_ADD"};function md(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":hd[e.combine]||"ENVMAP_BLENDING_NONE"}function _d(e,n,t,i){const r=e.getContext(),a=t.defines;let f=t.vertexShader,u=t.fragmentShader;const R=dd(t),x=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",M=pd(t),C=md(t),m=id(t),_=ad(a),h=r.createProgram();let b,d,l=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(_n).join(`
`),b.length>0&&(b+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(_n).join(`
`),d.length>0&&(d+=`
`)):(b=[wa(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+M:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+R:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_n).join(`
`),d=[wa(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+x:"",t.envMap?"#define "+M:"",t.envMap?"#define "+C:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+R:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ht?"#define TONE_MAPPING":"",t.toneMapping!==Ht?Ne.tonemapping_pars_fragment:"",t.toneMapping!==Ht?td("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,jf("linearToOutputTexel",t.outputColorSpace),nd(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_n).join(`
`)),f=fi(f),f=Ra(f,t),f=ba(f,t),u=fi(u),u=Ra(u,t),u=ba(u,t),f=Ca(f),u=Ca(u),t.isRawShaderMaterial!==!0&&(l=`#version 300 es
`,b=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,d=["#define varying in",t.glslVersion===fa?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const g=l+b+f,y=l+d+u,S=Ma(r,r.VERTEX_SHADER,g),P=Ma(r,r.FRAGMENT_SHADER,y);r.attachShader(h,S),r.attachShader(h,P),t.index0AttributeName!==void 0?r.bindAttribLocation(h,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(h,0,"position"),r.linkProgram(h);function T(L){if(e.debug.checkShaderErrors){const U=r.getProgramInfoLog(h)||"",N=r.getShaderInfoLog(S)||"",F=r.getShaderInfoLog(P)||"",A=U.trim(),V=N.trim(),H=F.trim();let q=!0,J=!0;if(r.getProgramParameter(h,r.LINK_STATUS)===!1)if(q=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,h,S,P);else{const X=Aa(r,S,"vertex"),Q=Aa(r,P,"fragment");je("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(h,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+A+`
`+X+`
`+Q)}else A!==""?Xe("WebGLProgram: Program Info Log:",A):(V===""||H==="")&&(J=!1);J&&(L.diagnostics={runnable:q,programLog:A,vertexShader:{log:V,prefix:b},fragmentShader:{log:H,prefix:d}})}r.deleteShader(S),r.deleteShader(P),s=new Fn(r,h),v=rd(r,h)}let s;this.getUniforms=function(){return s===void 0&&T(this),s};let v;this.getAttributes=function(){return v===void 0&&T(this),v};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=r.getProgramParameter(h,Zf)),G},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(h),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$f++,this.cacheKey=n,this.usedTimes=1,this.program=h,this.vertexShader=S,this.fragmentShader=P,this}let gd=0;class vd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const r=this._getShaderCacheForMaterial(n);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Sd(n),t.set(n,i)),i}}class Sd{constructor(n){this.id=gd++,this.code=n,this.usedTimes=0}}function xd(e){return e===on||e===li||e===ci}function Ed(e,n,t,i,r,a){const f=new Io,u=new vd,R=new Set,x=[],M=new Map,C=i.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(s){return R.add(s),s===0?"uv":`uv${s}`}function h(s,v,G,L,U,N){const F=L.fog,A=U.geometry,V=s.isMeshStandardMaterial||s.isMeshLambertMaterial||s.isMeshPhongMaterial?L.environment:null,H=s.isMeshStandardMaterial||s.isMeshLambertMaterial&&!s.envMap||s.isMeshPhongMaterial&&!s.envMap,q=n.get(s.envMap||V,H),J=m[s.type];let X=i.precision;s.precision!==null&&(X=i.getMaxPrecision(s.precision),X!==s.precision&&Xe("WebGLProgram.getParameters:",s.precision,"not supported, using",X,"instead."));const Q=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,j=Q!==void 0?Q.length:0;let ee=0;A.morphAttributes.position!==void 0&&(ee=1),A.morphAttributes.normal!==void 0&&(ee=2),A.morphAttributes.color!==void 0&&(ee=3);let Ae,k,te,fe;if(J){const _e=Ot[J];Ae=_e.vertexShader,k=_e.fragmentShader}else{Ae=s.vertexShader,k=s.fragmentShader;const _e=u.getVertexShaderStage(s),We=u.getFragmentShaderStage(s);u.update(s,_e,We),te=_e.id,fe=We.id}const ae=e.getRenderTarget(),re=e.state.buffers.depth.getReversed(),we=U.isInstancedMesh===!0,it=U.isBatchedMesh===!0,Te=!!s.map,Oe=!!s.matcap,Fe=!!q,De=Fe&&q.isPMREMTexture===!0,Je=!!s.aoMap,et=!!s.lightMap,ot=!!s.bumpMap&&s.wireframe===!1,Ke=!!s.normalMap,At=!!s.displacementMap,st=!!s.emissiveMap,pt=!!s.metalnessMap,Mt=!!s.roughnessMap,lt=s.anisotropy>0,D=s.clearcoat>0,Rt=s.diffuseRoughness>0,ke=s.dispersion>0,Ze=s.retroreflectivity>0,me=s.iridescence>0,at=s.sheen>0,be=s.transmission>0,Pe=lt&&!!s.anisotropyMap,p=D&&!!s.clearcoatMap,o=D&&!!s.clearcoatNormalMap,I=D&&!!s.clearcoatRoughnessMap,ne=Rt&&!!s.diffuseRoughnessMap,$=me&&!!s.iridescenceMap,oe=me&&!!s.iridescenceThicknessMap,ie=at&&!!s.sheenColorMap,Y=at&&!!s.sheenRoughnessMap,K=!!s.specularMap,se=!!s.specularColorMap,E=!!s.specularIntensityMap,Z=be&&!!s.transmissionMap,W=be&&!!s.thicknessMap,de=!!s.gradientMap,ce=!!s.alphaMap,ue=s.alphaTest>0,Re=!!s.alphaHash,ye=!!s.extensions;let le=Ht;s.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(le=e.toneMapping);const Ce=De?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Ue={shaderID:J,shaderType:s.type,shaderName:s.name,vertexShader:Ae,fragmentShader:k,defines:s.defines,customVertexShaderID:te,customFragmentShaderID:fe,isRawShaderMaterial:s.isRawShaderMaterial===!0,glslVersion:s.glslVersion,precision:X,batching:it,batchingColor:it&&U._colorsTexture!==null,instancing:we,instancingColor:we&&U.instanceColor!==null,instancingMorph:we&&U.morphTexture!==null,outputColorSpace:ae===null?e.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!s.alphaToCoverage,map:Te,matcap:Oe,envMap:Fe,envMapMode:Fe&&q.mapping,envMapPMREM:De,envMapMaxLod:De?Ce.length-1:null,envMapSize:De?Ce[0].width:null,aoMap:Je,lightMap:et,bumpMap:ot,normalMap:Ke,displacementMap:At,emissiveMap:st,normalMapObjectSpace:Ke&&s.normalMapType===Ro,normalMapTangentSpace:Ke&&s.normalMapType===Ui,packedNormalMap:Ke&&s.normalMapType===Ui&&xd(s.normalMap.format),metalnessMap:pt,roughnessMap:Mt,anisotropy:lt,anisotropyMap:Pe,clearcoat:D,clearcoatMap:p,clearcoatNormalMap:o,clearcoatRoughnessMap:I,diffuseRoughness:Rt,diffuseRoughnessMap:ne,dispersion:ke,retroreflection:Ze,iridescence:me,iridescenceMap:$,iridescenceThicknessMap:oe,sheen:at,sheenColorMap:ie,sheenRoughnessMap:Y,specularMap:K,specularColorMap:se,specularIntensityMap:E,transmission:be,transmissionMap:Z,thicknessMap:W,gradientMap:de,opaque:s.transparent===!1&&s.blending===In&&s.alphaToCoverage===!1,alphaMap:ce,alphaTest:ue,alphaHash:Re,combine:s.combine,mapUv:Te&&_(s.map.channel),aoMapUv:Je&&_(s.aoMap.channel),lightMapUv:et&&_(s.lightMap.channel),bumpMapUv:ot&&_(s.bumpMap.channel),normalMapUv:Ke&&_(s.normalMap.channel),displacementMapUv:At&&_(s.displacementMap.channel),emissiveMapUv:st&&_(s.emissiveMap.channel),metalnessMapUv:pt&&_(s.metalnessMap.channel),roughnessMapUv:Mt&&_(s.roughnessMap.channel),anisotropyMapUv:Pe&&_(s.anisotropyMap.channel),clearcoatMapUv:p&&_(s.clearcoatMap.channel),clearcoatNormalMapUv:o&&_(s.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&_(s.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&_(s.diffuseRoughnessMap.channel),iridescenceMapUv:$&&_(s.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&_(s.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&_(s.sheenColorMap.channel),sheenRoughnessMapUv:Y&&_(s.sheenRoughnessMap.channel),specularMapUv:K&&_(s.specularMap.channel),specularColorMapUv:se&&_(s.specularColorMap.channel),specularIntensityMapUv:E&&_(s.specularIntensityMap.channel),transmissionMapUv:Z&&_(s.transmissionMap.channel),thicknessMapUv:W&&_(s.thicknessMap.channel),alphaMapUv:ce&&_(s.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Ke||lt),vertexNormals:!!A.attributes.normal,vertexColors:s.vertexColors,vertexAlphas:s.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!A.attributes.uv&&(Te||ce),fog:!!F,useFog:s.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:s.wireframe===!1&&(s.flatShading===!0||A.attributes.normal===void 0&&Ke===!1&&(s.isMeshLambertMaterial||s.isMeshPhongMaterial||s.isMeshStandardMaterial||s.isMeshPhysicalMaterial)),sizeAttenuation:s.sizeAttenuation===!0,logarithmicDepthBuffer:C,reversedDepthBuffer:re,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ee,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:N.filter(_e=>_e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:s.dithering,shadowMapEnabled:e.shadowMap.enabled&&G.length>0,shadowMapType:e.shadowMap.type,toneMapping:le,decodeVideoTexture:Te&&s.map.isVideoTexture===!0&&nt.getTransfer(s.map.colorSpace)===Qe,decodeVideoTextureEmissive:st&&s.emissiveMap.isVideoTexture===!0&&nt.getTransfer(s.emissiveMap.colorSpace)===Qe,premultipliedAlpha:s.premultipliedAlpha,doubleSided:s.side===wt,flipSided:s.side===Lt,useDepthPacking:s.depthPacking>=0,depthPacking:s.depthPacking||0,index0AttributeName:s.index0AttributeName,extensionClipCullDistance:ye&&s.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&s.extensions.multiDraw===!0||it)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:s.customProgramCacheKey()};return Ue.vertexUv1s=R.has(1),Ue.vertexUv2s=R.has(2),Ue.vertexUv3s=R.has(3),R.clear(),Ue}function b(s){const v=[];if(s.shaderID?v.push(s.shaderID):(v.push(s.customVertexShaderID),v.push(s.customFragmentShaderID)),s.defines!==void 0)for(const G in s.defines)v.push(G),v.push(s.defines[G]);return s.isRawShaderMaterial===!1&&(d(v,s),l(v,s),v.push(e.outputColorSpace)),v.push(s.customProgramCacheKey),v.join()}function d(s,v){s.push(v.precision),s.push(v.outputColorSpace),s.push(v.envMapMode),s.push(v.envMapPMREM),s.push(v.envMapMaxLod),s.push(v.envMapSize),s.push(v.mapUv),s.push(v.alphaMapUv),s.push(v.lightMapUv),s.push(v.aoMapUv),s.push(v.bumpMapUv),s.push(v.normalMapUv),s.push(v.displacementMapUv),s.push(v.emissiveMapUv),s.push(v.metalnessMapUv),s.push(v.roughnessMapUv),s.push(v.anisotropyMapUv),s.push(v.clearcoatMapUv),s.push(v.clearcoatNormalMapUv),s.push(v.clearcoatRoughnessMapUv),s.push(v.diffuseRoughnessMapUv),s.push(v.iridescenceMapUv),s.push(v.iridescenceThicknessMapUv),s.push(v.sheenColorMapUv),s.push(v.sheenRoughnessMapUv),s.push(v.specularMapUv),s.push(v.specularColorMapUv),s.push(v.specularIntensityMapUv),s.push(v.transmissionMapUv),s.push(v.thicknessMapUv),s.push(v.combine),s.push(v.fogExp2),s.push(v.sizeAttenuation),s.push(v.morphTargetsCount),s.push(v.numSunLights),s.push(v.numDirLights),s.push(v.numPointLights),s.push(v.numSpotLights),s.push(v.numSpotLightMaps),s.push(v.numHemiLights),s.push(v.numRectAreaLights),s.push(v.numSunLightShadows),s.push(v.numDirLightShadows),s.push(v.numPointLightShadows),s.push(v.numSpotLightShadows),s.push(v.numSpotLightShadowsWithMaps),s.push(v.numLightProbes),s.push(v.numLightProbeGrids),s.push(v.shadowMapType),s.push(v.toneMapping),s.push(v.numClippingPlanes),s.push(v.numClipIntersection),s.push(v.depthPacking)}function l(s,v){f.disableAll(),v.instancing&&f.enable(0),v.instancingColor&&f.enable(1),v.instancingMorph&&f.enable(2),v.matcap&&f.enable(3),v.envMap&&f.enable(4),v.normalMapObjectSpace&&f.enable(5),v.normalMapTangentSpace&&f.enable(6),v.clearcoat&&f.enable(7),v.iridescence&&f.enable(8),v.alphaTest&&f.enable(9),v.vertexColors&&f.enable(10),v.vertexAlphas&&f.enable(11),v.vertexUv1s&&f.enable(12),v.vertexUv2s&&f.enable(13),v.vertexUv3s&&f.enable(14),v.vertexTangents&&f.enable(15),v.anisotropy&&f.enable(16),v.alphaHash&&f.enable(17),v.batching&&f.enable(18),v.dispersion&&f.enable(19),v.retroreflection&&f.enable(24),v.diffuseRoughness&&f.enable(25),v.batchingColor&&f.enable(20),v.gradientMap&&f.enable(21),v.packedNormalMap&&f.enable(22),v.vertexNormals&&f.enable(23),s.push(f.mask),f.disableAll(),v.fog&&f.enable(0),v.useFog&&f.enable(1),v.flatShading&&f.enable(2),v.logarithmicDepthBuffer&&f.enable(3),v.reversedDepthBuffer&&f.enable(4),v.skinning&&f.enable(5),v.morphTargets&&f.enable(6),v.morphNormals&&f.enable(7),v.morphColors&&f.enable(8),v.premultipliedAlpha&&f.enable(9),v.shadowMapEnabled&&f.enable(10),v.doubleSided&&f.enable(11),v.flipSided&&f.enable(12),v.useDepthPacking&&f.enable(13),v.dithering&&f.enable(14),v.transmission&&f.enable(15),v.sheen&&f.enable(16),v.opaque&&f.enable(17),v.pointsUvs&&f.enable(18),v.decodeVideoTexture&&f.enable(19),v.decodeVideoTextureEmissive&&f.enable(20),v.alphaToCoverage&&f.enable(21),v.numLightProbeGrids>0&&f.enable(22),v.hasPositionAttribute&&f.enable(23),s.push(f.mask)}function g(s){const v=m[s.type];let G;if(v){const L=Ot[v];G=Ao.clone(L.uniforms)}else G=s.uniforms;return G}function y(s,v){let G=M.get(v);return G!==void 0?++G.usedTimes:(G=new _d(e,v,s,r),x.push(G),M.set(v,G)),G}function S(s){if(--s.usedTimes===0){const v=x.indexOf(s);x[v]=x[x.length-1],x.pop(),M.delete(s.cacheKey),s.destroy()}}function P(s){u.remove(s)}function T(){u.dispose()}return{getParameters:h,getProgramCacheKey:b,getUniforms:g,acquireProgram:y,releaseProgram:S,releaseShaderCache:P,programs:x,dispose:T}}function Md(){let e=new WeakMap;function n(f){return e.has(f)}function t(f){let u=e.get(f);return u===void 0&&(u={},e.set(f,u)),u}function i(f){e.delete(f)}function r(f,u,R){e.get(f)[u]=R}function a(){e=new WeakMap}return{has:n,get:t,remove:i,update:r,dispose:a}}function Td(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function Pa(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function La(){const e=[];let n=0;const t=[],i=[],r=[];function a(){n=0,t.length=0,i.length=0,r.length=0}function f(m){let _=0;return m.isInstancedMesh&&(_+=2),m.isSkinnedMesh&&(_+=1),_}function u(m,_,h,b,d,l){let g=e[n];return g===void 0?(g={id:m.id,object:m,geometry:_,material:h,materialVariant:f(m),groupOrder:b,renderOrder:m.renderOrder,z:d,group:l},e[n]=g):(g.id=m.id,g.object=m,g.geometry=_,g.material=h,g.materialVariant=f(m),g.groupOrder=b,g.renderOrder=m.renderOrder,g.z=d,g.group=l),n++,g}function R(m,_,h,b,d,l,g){g.reversedDepth===!0&&(d=-d);const y=u(m,_,h,b,d,l);h.transmission>0?i.push(y):h.transparent===!0?r.push(y):t.push(y)}function x(m,_,h,b,d,l){const g=u(m,_,h,b,d,l);h.transmission>0?i.unshift(g):h.transparent===!0?r.unshift(g):t.unshift(g)}function M(m,_){t.length>1&&t.sort(m||Td),i.length>1&&i.sort(_||Pa),r.length>1&&r.sort(_||Pa)}function C(){for(let m=n,_=e.length;m<_;m++){const h=e[m];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:R,unshift:x,finish:C,sort:M}}function Ad(){let e=new WeakMap;function n(i,r){const a=e.get(i);let f;return a===void 0?(f=new La,e.set(i,[f])):r>=a.length?(f=new La,a.push(f)):f=a[r],f}function t(){e=new WeakMap}return{get:n,dispose:t}}function Rd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new Ie,color:new qe};break;case"SpotLight":t={position:new Ie,direction:new Ie,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Ie,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Ie,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new Ie,halfWidth:new Ie,halfHeight:new Ie};break}return e[n.id]=t,t}}}function bd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Cd=0;function wd(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Pd(e){const n=new Rd,t=bd(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let x=0;x<9;x++)i.probe.push(new Ie);const r=new Ie,a=new rn,f=new rn;function u(x){let M=0,C=0,m=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let _=0,h=0,b=0,d=0,l=0,g=0,y=0,S=0,P=0,T=0,s=0,v=0,G=0,L=0;x.sort(wd);for(let N=0,F=x.length;N<F;N++){const A=x[N],V=A.color,H=A.intensity,q=A.distance;let J=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===on?J=A.shadow.map.texture:J=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)M+=V.r*H,C+=V.g*H,m+=V.b*H;else if(A.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(A.sh.coefficients[X],H);L++}else if(A.isSunLight){const X=n.get(A);if(X.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const Q=A.shadow,j=t.get(A);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[h]=j,i.sunShadowMap[h]=J;const ee=Q.getViewportCount();for(let Ae=0;Ae<ee;Ae++)i.sunShadowMatrix[b+Ae]=Q.getMatrix(Ae),i.sunShadowCascade[b+Ae]=Q._cascadeData[Ae];b+=ee,h++}i.sun[_]=X,_++}else if(A.isDirectionalLight){const X=n.get(A);if(X.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const Q=A.shadow,j=t.get(A);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,i.directionalShadow[d]=j,i.directionalShadowMap[d]=J,i.directionalShadowMatrix[d]=A.shadow.matrix,P++}i.directional[d]=X,d++}else if(A.isSpotLight){const X=n.get(A);X.position.setFromMatrixPosition(A.matrixWorld),X.color.copy(V).multiplyScalar(H),X.distance=q,X.coneCos=Math.cos(A.angle),X.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),X.decay=A.decay,i.spot[g]=X;const Q=A.shadow;if(A.map&&(i.spotLightMap[v]=A.map,v++,Q.updateMatrices(A),A.castShadow&&G++),i.spotLightMatrix[g]=Q.matrix,A.castShadow){const j=t.get(A);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,i.spotShadow[g]=j,i.spotShadowMap[g]=J,s++}g++}else if(A.isRectAreaLight){const X=n.get(A);X.color.copy(V).multiplyScalar(H),X.halfWidth.set(A.width*.5,0,0),X.halfHeight.set(0,A.height*.5,0),i.rectArea[y]=X,y++}else if(A.isPointLight){const X=n.get(A);if(X.color.copy(A.color).multiplyScalar(A.intensity),X.distance=A.distance,X.decay=A.decay,A.castShadow){const Q=A.shadow,j=t.get(A);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,j.shadowCameraNear=Q.camera.near,j.shadowCameraFar=Q.camera.far,i.pointShadow[l]=j,i.pointShadowMap[l]=J,i.pointShadowMatrix[l]=A.shadow.matrix,T++}i.point[l]=X,l++}else if(A.isHemisphereLight){const X=n.get(A);X.skyColor.copy(A.color).multiplyScalar(H),X.groundColor.copy(A.groundColor).multiplyScalar(H),i.hemi[S]=X,S++}}y>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=M,i.ambient[1]=C,i.ambient[2]=m;const U=i.hash;(U.sunLength!==_||U.directionalLength!==d||U.pointLength!==l||U.spotLength!==g||U.rectAreaLength!==y||U.hemiLength!==S||U.numSunShadows!==h||U.numDirectionalShadows!==P||U.numPointShadows!==T||U.numSpotShadows!==s||U.numSpotMaps!==v||U.numLightProbes!==L)&&(i.sun.length=_,i.directional.length=d,i.spot.length=g,i.rectArea.length=y,i.point.length=l,i.hemi.length=S,i.sunShadow.length=h,i.sunShadowMap.length=h,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=s,i.spotShadowMap.length=s,i.spotLightMatrix.length=s+v-G,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=G,i.numLightProbes=L,U.sunLength=_,U.directionalLength=d,U.pointLength=l,U.spotLength=g,U.rectAreaLength=y,U.hemiLength=S,U.numSunShadows=h,U.numDirectionalShadows=P,U.numPointShadows=T,U.numSpotShadows=s,U.numSpotMaps=v,U.numLightProbes=L,i.version=Cd++)}function R(x,M){let C=0,m=0,_=0,h=0,b=0,d=0;const l=M.matrixWorldInverse;for(let g=0,y=x.length;g<y;g++){const S=x[g];if(S.isSunLight){const P=i.sun[C];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(l),C++}else if(S.isDirectionalLight){const P=i.directional[m];P.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(l),m++}else if(S.isSpotLight){const P=i.spot[h];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(l),P.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(l),h++}else if(S.isRectAreaLight){const P=i.rectArea[b];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(l),f.identity(),a.copy(S.matrixWorld),a.premultiply(l),f.extractRotation(a),P.halfWidth.set(S.width*.5,0,0),P.halfHeight.set(0,S.height*.5,0),P.halfWidth.applyMatrix4(f),P.halfHeight.applyMatrix4(f),b++}else if(S.isPointLight){const P=i.point[_];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(l),_++}else if(S.isHemisphereLight){const P=i.hemi[d];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(l),d++}}}return{setup:u,setupView:R,state:i}}function Da(e){const n=new Pd(e),t=[],i=[],r=[];function a(C){M.camera=C,t.length=0,i.length=0,r.length=0}function f(C){C.isLightProbeGrid?r.push(C):t.push(C)}function u(C){i.push(C)}function R(){n.setup(t),r.sort((C,m)=>C.priority-m.priority||C.id-m.id)}function x(C){n.setupView(t,C)}const M={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:M,setupLights:R,setupLightsView:x,pushLight:f,pushShadow:u}}function Ld(e){let n=new WeakMap;function t(r,a=0){const f=n.get(r);let u;return f===void 0?(u=new Da(e),n.set(r,[u])):a>=f.length?(u=new Da(e),f.push(u)):u=f[a],u}function i(){n=new WeakMap}return{get:t,dispose:i}}const Dd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ud=`uniform sampler2D shadow_pass;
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
}`,yd=[new Ie(1,0,0),new Ie(-1,0,0),new Ie(0,1,0),new Ie(0,-1,0),new Ie(0,0,1),new Ie(0,0,-1)],Nd=[new Ie(0,-1,0),new Ie(0,-1,0),new Ie(0,0,1),new Ie(0,0,-1),new Ie(0,-1,0),new Ie(0,-1,0)],Ua=new rn,pn=new Ie,ni=new Ie;function Id(e,n,t){let i=new Ia;const r=new gt,a=new gt,f=new Ct,u=new io,R=new ao,x={},M=t.maxTextureSize,C={[Sn]:Lt,[Lt]:Sn,[wt]:wt},m=new rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:Dd,fragmentShader:Ud}),_=m.clone();_.defines.HORIZONTAL_PASS=1;const h=new zt;h.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new Pt(h,m),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yn;let l=this.type;this.render=function(T,s,v){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||T.length===0)return;this.type===ro&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yn);const G=e.getRenderTarget(),L=e.getActiveCubeFace(),U=e.getActiveMipmapLevel(),N=e.state;N.setBlending(an),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const F=l!==this.type;F&&s.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(V=>V.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,V=T.length;A<V;A++){const H=T[A],q=H.shadow;if(q===void 0){Xe("WebGLShadowMap:",H,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);const J=q.getFrameExtents();r.multiply(J),a.copy(q.mapSize),(r.x>M||r.y>M)&&(r.x>M&&(a.x=Math.floor(M/J.x),r.x=a.x*J.x,q.mapSize.x=a.x),r.y>M&&(a.y=Math.floor(M/J.y),r.y=a.y*J.y,q.mapSize.y=a.y));const X=e.state.buffers.depth.getReversed();if(q.camera._reversedDepth=X,q.map===null||F===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===mn){if(H.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new It(r.x,r.y,{format:on,type:Bt,minFilter:Nt,magFilter:Nt,generateMipmaps:!1}),q.map.texture.name=H.name+".shadowMap",q.map.depthTexture=new xn(r.x,r.y,qt),q.map.depthTexture.name=H.name+".shadowMapDepth",q.map.depthTexture.format=En,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=jt,q.map.depthTexture.magFilter=jt}else H.isPointLight?(q.map=new pi(r.x),q.map.depthTexture=new Ga(r.x,tn)):(q.map=new It(r.x,r.y),q.map.depthTexture=new xn(r.x,r.y,tn)),q.map.depthTexture.name=H.name+".shadowMap",q.map.depthTexture.format=En,this.type===yn?(q.map.depthTexture.compareFunction=X?Fa:Oa,q.map.depthTexture.minFilter=Nt,q.map.depthTexture.magFilter=Nt):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=jt,q.map.depthTexture.magFilter=jt);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==r.x||q.map.height!==r.y)&&q.map.setSize(r.x,r.y);const Q=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();H.isPointLight!==!0&&q.updateMatrices(H,v);const j=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:v.layers;for(let ee=0;ee<Q;ee++){const Ae=q.getCamera(ee);if(H.isPointLight){const k=q.camera,te=q.matrix,fe=H.distance||k.far;fe!==k.far&&(k.far=fe,k.updateProjectionMatrix()),pn.setFromMatrixPosition(H.matrixWorld),k.position.copy(pn),ni.copy(k.position),ni.add(yd[ee]),k.up.copy(Nd[ee]),k.lookAt(ni),k.updateMatrixWorld(),te.makeTranslation(-pn.x,-pn.y,-pn.z),Ua.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Ua,k.coordinateSystem,k.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)e.setRenderTarget(q.map,ee),e.clear();else{ee===0&&(e.setRenderTarget(q.map),e.clear());const k=q.getViewport(ee);f.set(a.x*k.x,a.y*k.y,a.x*k.z,a.y*k.w),N.viewport(f)}i=q.getFrustum(ee),S(s,v,Ae,H,j,this.type)}q.isPointLightShadow!==!0&&this.type===mn&&g(q,v),q.needsUpdate=!1}l=this.type,d.needsUpdate=!1,e.setRenderTarget(G,L,U)};function g(T,s){const v=n.update(b);m.defines.VSM_SAMPLES!==T.blurSamples&&(m.defines.VSM_SAMPLES=T.blurSamples,_.defines.VSM_SAMPLES=T.blurSamples,m.needsUpdate=!0,_.needsUpdate=!0),T.mapPass===null?T.mapPass=new It(r.x,r.y,{format:on,type:Bt}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),m.uniforms.shadow_pass.value=T.map.depthTexture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(s,null,v,m,b,null),_.uniforms.shadow_pass.value=T.mapPass.texture,_.uniforms.resolution.value.set(T.map.width,T.map.height),_.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(s,null,v,_,b,null)}function y(T,s,v,G){let L=null;const U=v.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)L=U;else if(L=v.isPointLight===!0?R:u,e.localClippingEnabled&&s.clipShadows===!0&&Array.isArray(s.clippingPlanes)&&s.clippingPlanes.length!==0||s.displacementMap&&s.displacementScale!==0||s.alphaMap&&s.alphaTest>0||s.map&&s.alphaTest>0||s.alphaToCoverage===!0){const N=L.uuid,F=s.uuid;let A=x[N];A===void 0&&(A={},x[N]=A);let V=A[F];V===void 0&&(V=L.clone(),A[F]=V,s.addEventListener("dispose",P)),L=V}if(L.visible=s.visible,L.wireframe=s.wireframe,G===mn?L.side=s.shadowSide!==null?s.shadowSide:s.side:L.side=s.shadowSide!==null?s.shadowSide:C[s.side],L.alphaMap=s.alphaMap,L.alphaTest=s.alphaToCoverage===!0?.5:s.alphaTest,L.map=s.map,L.clipShadows=s.clipShadows,L.clippingPlanes=s.clippingPlanes,L.clipIntersection=s.clipIntersection,L.displacementMap=s.displacementMap,L.displacementScale=s.displacementScale,L.displacementBias=s.displacementBias,L.wireframeLinewidth=s.wireframeLinewidth,L.linewidth=s.linewidth,v.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const N=e.properties.get(L);N.light=v}return L}function S(T,s,v,G,L,U){if(T.visible===!1)return;if(T.layers.test(L)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&U===mn)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,T.matrixWorld);const A=n.update(T),V=T.material;if(Array.isArray(V)){const H=A.groups;for(let q=0,J=H.length;q<J;q++){const X=H[q],Q=V[X.materialIndex];if(Q&&Q.visible){const j=y(T,Q,G,U);T.onBeforeShadow(e,T,s,v,A,j,X),e.renderBufferDirect(v,null,A,j,T,X),T.onAfterShadow(e,T,s,v,A,j,X)}}}else if(V.visible){const H=y(T,V,G,U);T.onBeforeShadow(e,T,s,v,A,H,null),e.renderBufferDirect(v,null,A,H,T,null),T.onAfterShadow(e,T,s,v,A,H,null)}}const F=T.children;for(let A=0,V=F.length;A<V;A++)S(F[A],s,v,G,L,U)}function P(T){T.target.removeEventListener("dispose",P);for(const v in x){const G=x[v],L=T.target.uuid;L in G&&(G[L].dispose(),delete G[L])}}}function Fd(e,n){function t(){let E=!1;const Z=new Ct;let W=null;const de=new Ct(0,0,0,0);return{setMask:function(ce){W!==ce&&!E&&(e.colorMask(ce,ce,ce,ce),W=ce)},setLocked:function(ce){E=ce},setClear:function(ce,ue,Re,ye,le){le===!0&&(ce*=ye,ue*=ye,Re*=ye),Z.set(ce,ue,Re,ye),de.equals(Z)===!1&&(e.clearColor(ce,ue,Re,ye),de.copy(Z))},reset:function(){E=!1,W=null,de.set(-1,0,0,0)}}}function i(){let E=!1,Z=!1,W=null,de=null,ce=null;return{setReversed:function(ue){if(Z!==ue){const Re=n.get("EXT_clip_control");ue?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),Z=ue;const ye=ce;ce=null,this.setClear(ye)}},getReversed:function(){return Z},setTest:function(ue){ue?re(e.DEPTH_TEST):we(e.DEPTH_TEST)},setMask:function(ue){W!==ue&&!E&&(e.depthMask(ue),W=ue)},setFunc:function(ue){if(Z&&(ue=ko[ue]),de!==ue){switch(ue){case xo:e.depthFunc(e.NEVER);break;case So:e.depthFunc(e.ALWAYS);break;case vo:e.depthFunc(e.LESS);break;case wi:e.depthFunc(e.LEQUAL);break;case go:e.depthFunc(e.EQUAL);break;case _o:e.depthFunc(e.GEQUAL);break;case mo:e.depthFunc(e.GREATER);break;case ho:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}de=ue}},setLocked:function(ue){E=ue},setClear:function(ue){ce!==ue&&(ce=ue,Z&&(ue=1-ue),e.clearDepth(ue))},reset:function(){E=!1,W=null,de=null,ce=null,Z=!1}}}function r(){let E=!1,Z=null,W=null,de=null,ce=null,ue=null,Re=null,ye=null,le=null;return{setTest:function(Ce){E||(Ce?re(e.STENCIL_TEST):we(e.STENCIL_TEST))},setMask:function(Ce){Z!==Ce&&!E&&(e.stencilMask(Ce),Z=Ce)},setFunc:function(Ce,Ue,_e){(W!==Ce||de!==Ue||ce!==_e)&&(e.stencilFunc(Ce,Ue,_e),W=Ce,de=Ue,ce=_e)},setOp:function(Ce,Ue,_e){(ue!==Ce||Re!==Ue||ye!==_e)&&(e.stencilOp(Ce,Ue,_e),ue=Ce,Re=Ue,ye=_e)},setLocked:function(Ce){E=Ce},setClear:function(Ce){le!==Ce&&(e.clearStencil(Ce),le=Ce)},reset:function(){E=!1,Z=null,W=null,de=null,ce=null,ue=null,Re=null,ye=null,le=null}}}const a=new t,f=new i,u=new r;let R={};const x=new WeakMap;let M={},C={},m={},_=new WeakMap,h=[],b=null,d=!1,l=null,g=null,y=null,S=null,P=null,T=null,s=null,v=new qe(0,0,0),G=0,L=!1,U=null,N=null,F=null,A=null,V=null;const H=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,J=0;const X=e.getParameter(e.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),q=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),q=J>=2);let Q=null,j={};const ee=e.getParameter(e.SCISSOR_BOX),Ae=e.getParameter(e.VIEWPORT),k=new Ct().fromArray(ee),te=new Ct().fromArray(Ae);function fe(E,Z,W,de){const ce=new Uint8Array(4),ue=e.createTexture();e.bindTexture(E,ue),e.texParameteri(E,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(E,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Re=0;Re<W;Re++)E===e.TEXTURE_3D||E===e.TEXTURE_2D_ARRAY?e.texImage3D(Z,0,e.RGBA,1,1,de,0,e.RGBA,e.UNSIGNED_BYTE,ce):e.texImage2D(Z+Re,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ce);return ue}const ae={};ae[e.TEXTURE_2D]=fe(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=fe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=fe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=fe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),f.setClear(1),u.setClear(0),re(e.DEPTH_TEST),f.setFunc(wi),ot(!1),Ke(Pi),re(e.CULL_FACE),Je(an);function re(E){M[E]!==!0&&(e.enable(E),M[E]=!0)}function we(E){M[E]!==!1&&(e.disable(E),M[E]=!1)}function it(E,Z){return m[E]!==Z?(e.bindFramebuffer(E,Z),m[E]=Z,E===e.DRAW_FRAMEBUFFER&&(m[e.FRAMEBUFFER]=Z),E===e.FRAMEBUFFER&&(m[e.DRAW_FRAMEBUFFER]=Z),!0):!1}function Te(E,Z){let W=h,de=!1;if(E){W=_.get(Z),W===void 0&&(W=[],_.set(Z,W));const ce=E.textures;if(W.length!==ce.length||W[0]!==e.COLOR_ATTACHMENT0){for(let ue=0,Re=ce.length;ue<Re;ue++)W[ue]=e.COLOR_ATTACHMENT0+ue;W.length=ce.length,de=!0}}else W[0]!==e.BACK&&(W[0]=e.BACK,de=!0);de&&e.drawBuffers(W)}function Oe(E){return b!==E?(e.useProgram(E),b=E,!0):!1}const Fe={[un]:e.FUNC_ADD,[yr]:e.FUNC_SUBTRACT,[Ur]:e.FUNC_REVERSE_SUBTRACT};Fe[Wo]=e.MIN,Fe[Xo]=e.MAX;const De={[Kr]:e.ZERO,[Yr]:e.ONE,[qr]:e.SRC_COLOR,[Xr]:e.SRC_ALPHA,[Wr]:e.SRC_ALPHA_SATURATE,[kr]:e.DST_COLOR,[zr]:e.DST_ALPHA,[Vr]:e.ONE_MINUS_SRC_COLOR,[Hr]:e.ONE_MINUS_SRC_ALPHA,[Gr]:e.ONE_MINUS_DST_COLOR,[Br]:e.ONE_MINUS_DST_ALPHA,[Or]:e.CONSTANT_COLOR,[Fr]:e.ONE_MINUS_CONSTANT_COLOR,[Ir]:e.CONSTANT_ALPHA,[Nr]:e.ONE_MINUS_CONSTANT_ALPHA};function Je(E,Z,W,de,ce,ue,Re,ye,le,Ce){if(E===an){d===!0&&(we(e.BLEND),d=!1);return}if(d===!1&&(re(e.BLEND),d=!0),E!==To){if(E!==l||Ce!==L){if((g!==un||P!==un)&&(e.blendEquation(e.FUNC_ADD),g=un,P=un),Ce)switch(E){case In:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Vt:e.blendFunc(e.ONE,e.ONE);break;case Di:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Li:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:je("WebGLState: Invalid blending: ",E);break}else switch(E){case In:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Vt:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Di:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Li:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",E);break}y=null,S=null,T=null,s=null,v.set(0,0,0),G=0,l=E,L=Ce}return}ce=ce||Z,ue=ue||W,Re=Re||de,(Z!==g||ce!==P)&&(e.blendEquationSeparate(Fe[Z],Fe[ce]),g=Z,P=ce),(W!==y||de!==S||ue!==T||Re!==s)&&(e.blendFuncSeparate(De[W],De[de],De[ue],De[Re]),y=W,S=de,T=ue,s=Re),(ye.equals(v)===!1||le!==G)&&(e.blendColor(ye.r,ye.g,ye.b,le),v.copy(ye),G=le),l=E,L=!1}function et(E,Z){E.side===wt?we(e.CULL_FACE):re(e.CULL_FACE);let W=E.side===Lt;Z&&(W=!W),ot(W),E.blending===In&&E.transparent===!1?Je(an):Je(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),f.setFunc(E.depthFunc),f.setTest(E.depthTest),f.setMask(E.depthWrite),a.setMask(E.colorWrite);const de=E.stencilWrite;u.setTest(de),de&&(u.setMask(E.stencilWriteMask),u.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),u.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),st(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?re(e.SAMPLE_ALPHA_TO_COVERAGE):we(e.SAMPLE_ALPHA_TO_COVERAGE)}function ot(E){U!==E&&(E?e.frontFace(e.CW):e.frontFace(e.CCW),U=E)}function Ke(E){E!==Eo?(re(e.CULL_FACE),E!==N&&(E===Pi?e.cullFace(e.BACK):E===Mo?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):we(e.CULL_FACE),N=E}function At(E){E!==F&&(q&&e.lineWidth(E),F=E)}function st(E,Z,W){E?(re(e.POLYGON_OFFSET_FILL),(A!==Z||V!==W)&&(A=Z,V=W,f.getReversed()&&(Z=-Z,W=-W),e.polygonOffset(Z,W))):we(e.POLYGON_OFFSET_FILL)}function pt(E){E?re(e.SCISSOR_TEST):we(e.SCISSOR_TEST)}function Mt(E){E===void 0&&(E=e.TEXTURE0+H-1),Q!==E&&(e.activeTexture(E),Q=E)}function lt(E,Z,W){W===void 0&&(Q===null?W=e.TEXTURE0+H-1:W=Q);let de=j[W];de===void 0&&(de={type:void 0,texture:void 0},j[W]=de),(de.type!==E||de.texture!==Z)&&(Q!==W&&(e.activeTexture(W),Q=W),e.bindTexture(E,Z||ae[E]),de.type=E,de.texture=Z)}function D(){const E=j[Q];E!==void 0&&E.type!==void 0&&(e.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function Rt(){try{e.compressedTexImage2D(...arguments)}catch(E){je("WebGLState:",E)}}function ke(){try{e.compressedTexImage3D(...arguments)}catch(E){je("WebGLState:",E)}}function Ze(){try{e.texSubImage2D(...arguments)}catch(E){je("WebGLState:",E)}}function me(){try{e.texSubImage3D(...arguments)}catch(E){je("WebGLState:",E)}}function at(){try{e.compressedTexSubImage2D(...arguments)}catch(E){je("WebGLState:",E)}}function be(){try{e.compressedTexSubImage3D(...arguments)}catch(E){je("WebGLState:",E)}}function Pe(){try{e.texStorage2D(...arguments)}catch(E){je("WebGLState:",E)}}function p(){try{e.texStorage3D(...arguments)}catch(E){je("WebGLState:",E)}}function o(){try{e.texImage2D(...arguments)}catch(E){je("WebGLState:",E)}}function I(){try{e.texImage3D(...arguments)}catch(E){je("WebGLState:",E)}}function ne(E){return C[E]!==void 0?C[E]:e.getParameter(E)}function $(E,Z){C[E]!==Z&&(e.pixelStorei(E,Z),C[E]=Z)}function oe(E){k.equals(E)===!1&&(e.scissor(E.x,E.y,E.z,E.w),k.copy(E))}function ie(E){te.equals(E)===!1&&(e.viewport(E.x,E.y,E.z,E.w),te.copy(E))}function Y(E,Z){let W=x.get(Z);W===void 0&&(W=new WeakMap,x.set(Z,W));let de=W.get(E);de===void 0&&(de=e.getUniformBlockIndex(Z,E.name),e.uniformBlockBinding(Z,de,de),W.set(E,de))}function K(E,Z,W){const ce=x.get(Z).get(E);R[ce]!==W&&(e.bindBufferBase(e.UNIFORM_BUFFER,ce,W),R[ce]=W)}function se(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),f.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),M={},C={},Q=null,j={},m={},R={},_=new WeakMap,h=[],b=null,d=!1,l=null,g=null,y=null,S=null,P=null,T=null,s=null,v=new qe(0,0,0),G=0,L=!1,U=null,N=null,F=null,A=null,V=null,k.set(0,0,e.canvas.width,e.canvas.height),te.set(0,0,e.canvas.width,e.canvas.height),a.reset(),f.reset(),u.reset()}return{buffers:{color:a,depth:f,stencil:u},enable:re,disable:we,bindFramebuffer:it,drawBuffers:Te,useProgram:Oe,setBlending:Je,setMaterial:et,setFlipSided:ot,setCullFace:Ke,setLineWidth:At,setPolygonOffset:st,setScissorTest:pt,activeTexture:Mt,bindTexture:lt,unbindTexture:D,compressedTexImage2D:Rt,compressedTexImage3D:ke,texImage2D:o,texImage3D:I,pixelStorei:$,getParameter:ne,updateUBOMapping:Y,uniformBlockBinding:K,texStorage2D:Pe,texStorage3D:p,texSubImage2D:Ze,texSubImage3D:me,compressedTexSubImage2D:at,compressedTexSubImage3D:be,scissor:oe,viewport:ie,reset:se}}function Od(e,n,t,i,r,a,f){const u=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,R=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),x=new gt,M=new WeakMap,C=new Set;let m;const _=new WeakMap,h=new Set,b=new FinalizationRegistry(p=>h.delete(p));let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function l(p,o){return d?new OffscreenCanvas(p,o):Oo("canvas")}function g(p,o,I){let ne=1;const $=Pe(p);if(($.width>I||$.height>I)&&(ne=I/Math.max($.width,$.height)),ne<1)if(typeof HTMLImageElement<"u"&&p instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&p instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&p instanceof ImageBitmap||typeof VideoFrame<"u"&&p instanceof VideoFrame){const oe=Math.floor(ne*$.width),ie=Math.floor(ne*$.height);m===void 0&&(m=l(oe,ie));const Y=o?l(oe,ie):m;return Y.width=oe,Y.height=ie,Y.getContext("2d").drawImage(p,0,0,oe,ie),Xe("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+oe+"x"+ie+")."),Y}else return"data"in p&&Xe("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),p;return p}function y(p){return p.generateMipmaps}function S(p){e.generateMipmap(p)}function P(p){return p.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:p.isWebGL3DRenderTarget?e.TEXTURE_3D:p.isWebGLArrayRenderTarget||p.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(p,o,I,ne,$,oe=!1){if(p!==null){if(e[p]!==void 0)return e[p];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+p+"'")}let ie;ne&&(ie=n.get("EXT_texture_norm16"),ie||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=o;if(o===e.RED&&(I===e.FLOAT&&(Y=e.R32F),I===e.HALF_FLOAT&&(Y=e.R16F),I===e.UNSIGNED_BYTE&&(Y=e.R8),I===e.UNSIGNED_SHORT&&ie&&(Y=ie.R16_EXT),I===e.SHORT&&ie&&(Y=ie.R16_SNORM_EXT)),o===e.RED_INTEGER&&(I===e.UNSIGNED_BYTE&&(Y=e.R8UI),I===e.UNSIGNED_SHORT&&(Y=e.R16UI),I===e.UNSIGNED_INT&&(Y=e.R32UI),I===e.BYTE&&(Y=e.R8I),I===e.SHORT&&(Y=e.R16I),I===e.INT&&(Y=e.R32I)),o===e.RG&&(I===e.FLOAT&&(Y=e.RG32F),I===e.HALF_FLOAT&&(Y=e.RG16F),I===e.UNSIGNED_BYTE&&(Y=e.RG8),I===e.UNSIGNED_SHORT&&ie&&(Y=ie.RG16_EXT),I===e.SHORT&&ie&&(Y=ie.RG16_SNORM_EXT)),o===e.RG_INTEGER&&(I===e.UNSIGNED_BYTE&&(Y=e.RG8UI),I===e.UNSIGNED_SHORT&&(Y=e.RG16UI),I===e.UNSIGNED_INT&&(Y=e.RG32UI),I===e.BYTE&&(Y=e.RG8I),I===e.SHORT&&(Y=e.RG16I),I===e.INT&&(Y=e.RG32I)),o===e.RGB_INTEGER&&(I===e.UNSIGNED_BYTE&&(Y=e.RGB8UI),I===e.UNSIGNED_SHORT&&(Y=e.RGB16UI),I===e.UNSIGNED_INT&&(Y=e.RGB32UI),I===e.BYTE&&(Y=e.RGB8I),I===e.SHORT&&(Y=e.RGB16I),I===e.INT&&(Y=e.RGB32I)),o===e.RGBA_INTEGER&&(I===e.UNSIGNED_BYTE&&(Y=e.RGBA8UI),I===e.UNSIGNED_SHORT&&(Y=e.RGBA16UI),I===e.UNSIGNED_INT&&(Y=e.RGBA32UI),I===e.BYTE&&(Y=e.RGBA8I),I===e.SHORT&&(Y=e.RGBA16I),I===e.INT&&(Y=e.RGBA32I)),o===e.RGB&&(I===e.UNSIGNED_SHORT&&ie&&(Y=ie.RGB16_EXT),I===e.SHORT&&ie&&(Y=ie.RGB16_SNORM_EXT),I===e.UNSIGNED_INT_5_9_9_9_REV&&(Y=e.RGB9_E5),I===e.UNSIGNED_INT_10F_11F_11F_REV&&(Y=e.R11F_G11F_B10F)),o===e.RGBA){const K=oe?Qa:nt.getTransfer($);I===e.FLOAT&&(Y=e.RGBA32F),I===e.HALF_FLOAT&&(Y=e.RGBA16F),I===e.UNSIGNED_BYTE&&(Y=K===Qe?e.SRGB8_ALPHA8:e.RGBA8),I===e.UNSIGNED_SHORT&&ie&&(Y=ie.RGBA16_EXT),I===e.SHORT&&ie&&(Y=ie.RGBA16_SNORM_EXT),I===e.UNSIGNED_SHORT_4_4_4_4&&(Y=e.RGBA4),I===e.UNSIGNED_SHORT_5_5_5_1&&(Y=e.RGB5_A1)}return(Y===e.R16F||Y===e.R32F||Y===e.RG16F||Y===e.RG32F||Y===e.RGBA16F||Y===e.RGBA32F)&&n.get("EXT_color_buffer_float"),Y}function s(p,o){let I;return p?o===null||o===tn||o===sn?I=e.DEPTH24_STENCIL8:o===qt?I=e.DEPTH32F_STENCIL8:o===Bn&&(I=e.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):o===null||o===tn||o===sn?I=e.DEPTH_COMPONENT24:o===qt?I=e.DEPTH_COMPONENT32F:o===Bn&&(I=e.DEPTH_COMPONENT16),I}function v(p,o){return y(p)===!0||p.isFramebufferTexture&&p.minFilter!==jt&&p.minFilter!==Nt?Math.log2(Math.max(o.width,o.height))+1:p.mipmaps.length>0?p.mipmaps.length:p.isCompressedTexture&&Array.isArray(p.image)?o.mipmaps.length:1}function G(p){const o=new WeakRef(p);i.get(p).__ref=o,h.add(o),b.register(p,o,o)}function L(p){const o=i.get(p).__ref;o!==void 0&&(h.delete(o),b.unregister(o))}function U(p){F(p.target)}function N(p){A(p.target)}function F(p){p.removeEventListener("dispose",U),L(p),H(p),p.isVideoTexture&&M.delete(p),p.isHTMLTexture&&C.delete(p)}function A(p){p.removeEventListener("dispose",N),L(p),J(p)}function V(){for(const p of h){const o=p.deref();o!==void 0&&(o.isRenderTarget===!0?A(o):F(o))}h.clear(),C.clear()}function H(p){const o=i.get(p);if(o.__webglInit===void 0)return;const I=p.source,ne=_.get(I);if(ne){const $=ne[o.__cacheKey];$.usedTimes--,$.usedTimes===0&&q(p),Object.keys(ne).length===0&&_.delete(I)}i.remove(p)}function q(p){const o=i.get(p);e.deleteTexture(o.__webglTexture);const I=p.source,ne=_.get(I);delete ne[o.__cacheKey],f.memory.textures--}function J(p){const o=i.get(p);o.__depthDisposeCallback&&o.__depthDisposeCallback();const I=p.depthTexture;if(I&&I.renderTarget===p&&F(I),p.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(o.__webglFramebuffer[$]))for(let oe=0;oe<o.__webglFramebuffer[$].length;oe++)e.deleteFramebuffer(o.__webglFramebuffer[$][oe]);else e.deleteFramebuffer(o.__webglFramebuffer[$]);o.__webglDepthbuffer&&e.deleteRenderbuffer(o.__webglDepthbuffer[$])}else{if(Array.isArray(o.__webglFramebuffer))for(let $=0;$<o.__webglFramebuffer.length;$++)e.deleteFramebuffer(o.__webglFramebuffer[$]);else e.deleteFramebuffer(o.__webglFramebuffer);if(o.__webglDepthbuffer&&e.deleteRenderbuffer(o.__webglDepthbuffer),o.__webglMultisampledFramebuffer&&e.deleteFramebuffer(o.__webglMultisampledFramebuffer),o.__webglColorRenderbuffer)for(let $=0;$<o.__webglColorRenderbuffer.length;$++)o.__webglColorRenderbuffer[$]&&e.deleteRenderbuffer(o.__webglColorRenderbuffer[$]);o.__webglDepthRenderbuffer&&e.deleteRenderbuffer(o.__webglDepthRenderbuffer)}const ne=p.textures;for(let $=0,oe=ne.length;$<oe;$++){const ie=i.get(ne[$]);ie.__webglTexture&&(e.deleteTexture(ie.__webglTexture),f.memory.textures--),i.remove(ne[$])}i.remove(p)}let X=0;function Q(){X=0}function j(){return X}function ee(p){X=p}function Ae(){const p=X;return p>=r.maxTextures&&Xe("WebGLTextures: Trying to use "+(p+1)+" texture units while this GPU supports only "+r.maxTextures),X+=1,p}function k(p){const o=[];return o.push(p.wrapS),o.push(p.wrapT),o.push(p.wrapR||0),o.push(p.magFilter),o.push(p.minFilter),o.push(p.anisotropy),o.push(p.internalFormat),o.push(p.format),o.push(p.type),o.push(p.generateMipmaps),o.push(p.mipmapsAutoUpdate),o.push(p.premultiplyAlpha),o.push(p.flipY),o.push(p.unpackAlignment),o.push(p.colorSpace),o.join()}function te(p,o){const I=i.get(p);if(p.isVideoTexture&&at(p),p.isRenderTargetTexture===!1&&p.isExternalTexture!==!0&&p.version>0&&I.__version!==p.version){const ne=p.image;if(ne===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{et(I,p,o);return}}else p.isExternalTexture&&(I.__webglTexture=p.sourceTexture?p.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,I.__webglTexture,e.TEXTURE0+o)}function fe(p,o){const I=i.get(p);if(p.isRenderTargetTexture===!1&&p.version>0&&I.__version!==p.version){et(I,p,o);return}else p.isExternalTexture&&(I.__webglTexture=p.sourceTexture?p.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,I.__webglTexture,e.TEXTURE0+o)}function ae(p,o){const I=i.get(p);if(p.isRenderTargetTexture===!1&&p.version>0&&I.__version!==p.version){et(I,p,o);return}t.bindTexture(e.TEXTURE_3D,I.__webglTexture,e.TEXTURE0+o)}function re(p,o){const I=i.get(p);if(p.version>0&&I.__version!==p.version){ot(I,p,o);return}t.bindTexture(e.TEXTURE_CUBE_MAP,I.__webglTexture,e.TEXTURE0+o)}const we={[$r]:e.REPEAT,[ri]:e.CLAMP_TO_EDGE,[Zr]:e.MIRRORED_REPEAT},it={[jt]:e.NEAREST,[Qr]:e.NEAREST_MIPMAP_NEAREST,[Pn]:e.NEAREST_MIPMAP_LINEAR,[Nt]:e.LINEAR,[qn]:e.LINEAR_MIPMAP_NEAREST,[Xt]:e.LINEAR_MIPMAP_LINEAR},Te={[no]:e.NEVER,[Ba]:e.ALWAYS,[to]:e.LESS,[Oa]:e.LEQUAL,[eo]:e.EQUAL,[Fa]:e.GEQUAL,[jr]:e.GREATER,[Jr]:e.NOTEQUAL};function Oe(p,o){if(o.type===qt&&n.has("OES_texture_float_linear")===!1&&(o.magFilter===Nt||o.magFilter===qn||o.magFilter===Pn||o.magFilter===Xt||o.minFilter===Nt||o.minFilter===qn||o.minFilter===Pn||o.minFilter===Xt)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(p,e.TEXTURE_WRAP_S,we[o.wrapS]),e.texParameteri(p,e.TEXTURE_WRAP_T,we[o.wrapT]),(p===e.TEXTURE_3D||p===e.TEXTURE_2D_ARRAY)&&e.texParameteri(p,e.TEXTURE_WRAP_R,we[o.wrapR]),e.texParameteri(p,e.TEXTURE_MAG_FILTER,it[o.magFilter]),e.texParameteri(p,e.TEXTURE_MIN_FILTER,it[o.minFilter]),o.compareFunction&&(e.texParameteri(p,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(p,e.TEXTURE_COMPARE_FUNC,Te[o.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(o.magFilter===jt||o.minFilter!==Pn&&o.minFilter!==Xt||o.type===qt&&n.has("OES_texture_float_linear")===!1)return;if(o.anisotropy>1||i.get(o).__currentAnisotropy){const I=n.get("EXT_texture_filter_anisotropic");e.texParameterf(p,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,r.getMaxAnisotropy())),i.get(o).__currentAnisotropy=o.anisotropy}}}function Fe(p,o){let I=!1;p.__webglInit===void 0&&(p.__webglInit=!0,o.addEventListener("dispose",U),G(o));const ne=o.source;let $=_.get(ne);$===void 0&&($={},_.set(ne,$));const oe=k(o);if(oe!==p.__cacheKey){$[oe]===void 0&&($[oe]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,I=!0),$[oe].usedTimes++;const ie=$[p.__cacheKey];ie!==void 0&&($[p.__cacheKey].usedTimes--,ie.usedTimes===0&&q(o)),p.__cacheKey=oe,p.__webglTexture=$[oe].texture}return I}function De(p,o,I){return Math.floor(Math.floor(p/I)/o)}function Je(p,o,I,ne){const oe=p.updateRanges;if(oe.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,o.width,o.height,I,ne,o.data);else{oe.sort((E,Z)=>E.start-Z.start);let ie=0;for(let E=1;E<oe.length;E++){const Z=oe[ie],W=oe[E],de=Z.start+Z.count,ce=De(W.start,o.width,4),ue=De(Z.start,o.width,4);W.start<=de+1&&ce===ue&&De(W.start+W.count-1,o.width,4)===ce?Z.count=Math.max(Z.count,W.start+W.count-Z.start):(++ie,oe[ie]=W)}oe.length=ie+1;const Y=t.getParameter(e.UNPACK_ROW_LENGTH),K=t.getParameter(e.UNPACK_SKIP_PIXELS),se=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,o.width);for(let E=0,Z=oe.length;E<Z;E++){const W=oe[E],de=Math.floor(W.start/4),ce=Math.ceil(W.count/4),ue=de%o.width,Re=Math.floor(de/o.width),ye=ce,le=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(e.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(e.TEXTURE_2D,0,ue,Re,ye,le,I,ne,o.data)}p.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,Y),t.pixelStorei(e.UNPACK_SKIP_PIXELS,K),t.pixelStorei(e.UNPACK_SKIP_ROWS,se)}}function et(p,o,I){let ne=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(ne=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(ne=e.TEXTURE_3D);const $=Fe(p,o),oe=o.source;t.bindTexture(ne,p.__webglTexture,e.TEXTURE0+I);const ie=i.get(oe);if(oe.version!==ie.__version||$===!0){if(t.activeTexture(e.TEXTURE0+I),(typeof ImageBitmap<"u"&&o.image instanceof ImageBitmap)===!1){const le=nt.getPrimaries(nt.workingColorSpace),Ce=o.colorSpace===nn?null:nt.getPrimaries(o.colorSpace),Ue=o.colorSpace===nn||le===Ce?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let K=g(o.image,!1,r.maxTextureSize);K=be(o,K);const se=a.convert(o.format,o.colorSpace),E=a.convert(o.type);let Z=T(o.internalFormat,se,E,o.normalized,o.colorSpace,o.isVideoTexture);Oe(ne,o);let W;const de=o.mipmaps,ce=o.isVideoTexture!==!0,ue=ie.__version===void 0||$===!0,Re=oe.dataReady,ye=v(o,K);if(o.isDepthTexture)Z=s(o.format===en,o.type),ue&&(ce?t.texStorage2D(e.TEXTURE_2D,1,Z,K.width,K.height):t.texImage2D(e.TEXTURE_2D,0,Z,K.width,K.height,0,se,E,null));else if(o.isDataTexture)if(de.length>0){ce&&ue&&t.texStorage2D(e.TEXTURE_2D,ye,Z,de[0].width,de[0].height);for(let le=0,Ce=de.length;le<Ce;le++)W=de[le],ce?Re&&t.texSubImage2D(e.TEXTURE_2D,le,0,0,W.width,W.height,se,E,W.data):t.texImage2D(e.TEXTURE_2D,le,Z,W.width,W.height,0,se,E,W.data);o.generateMipmaps=!1}else ce?(ue&&t.texStorage2D(e.TEXTURE_2D,ye,Z,K.width,K.height),Re&&Je(o,K,se,E)):t.texImage2D(e.TEXTURE_2D,0,Z,K.width,K.height,0,se,E,K.data);else if(o.isCompressedTexture)if(o.isCompressedArrayTexture){ce&&ue&&t.texStorage3D(e.TEXTURE_2D_ARRAY,ye,Z,de[0].width,de[0].height,K.depth);for(let le=0,Ce=de.length;le<Ce;le++)if(W=de[le],o.format!==Yt)if(se!==null)if(ce){if(Re)if(o.layerUpdates.size>0){const Ue=ca(W.width,W.height,o.format,o.type);for(const _e of o.layerUpdates){const We=W.data.subarray(_e*Ue/W.data.BYTES_PER_ELEMENT,(_e+1)*Ue/W.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,le,0,0,_e,W.width,W.height,1,se,We)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,le,0,0,0,W.width,W.height,K.depth,se,W.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,le,Z,W.width,W.height,K.depth,0,W.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Re&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,le,0,0,0,W.width,W.height,K.depth,se,E,W.data):t.texImage3D(e.TEXTURE_2D_ARRAY,le,Z,W.width,W.height,K.depth,0,se,E,W.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{ce&&ue&&t.texStorage2D(e.TEXTURE_2D,ye,Z,de[0].width,de[0].height);for(let le=0,Ce=de.length;le<Ce;le++)W=de[le],o.format!==Yt?se!==null?ce?Re&&t.compressedTexSubImage2D(e.TEXTURE_2D,le,0,0,W.width,W.height,se,W.data):t.compressedTexImage2D(e.TEXTURE_2D,le,Z,W.width,W.height,0,W.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Re&&t.texSubImage2D(e.TEXTURE_2D,le,0,0,W.width,W.height,se,E,W.data):t.texImage2D(e.TEXTURE_2D,le,Z,W.width,W.height,0,se,E,W.data)}else if(o.isDataArrayTexture)if(ce){if(ue&&t.texStorage3D(e.TEXTURE_2D_ARRAY,ye,Z,K.width,K.height,K.depth),Re)if(o.layerUpdates.size>0){const le=ca(K.width,K.height,o.format,o.type);for(const Ce of o.layerUpdates){const Ue=K.data.subarray(Ce*le/K.data.BYTES_PER_ELEMENT,(Ce+1)*le/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ce,K.width,K.height,1,se,E,Ue)}o.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,se,E,K.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,Z,K.width,K.height,K.depth,0,se,E,K.data);else if(o.isData3DTexture)ce?(ue&&t.texStorage3D(e.TEXTURE_3D,ye,Z,K.width,K.height,K.depth),Re&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,se,E,K.data)):t.texImage3D(e.TEXTURE_3D,0,Z,K.width,K.height,K.depth,0,se,E,K.data);else if(o.isFramebufferTexture){if(ue)if(ce)t.texStorage2D(e.TEXTURE_2D,ye,Z,K.width,K.height);else{let le=K.width,Ce=K.height;for(let Ue=0;Ue<ye;Ue++)t.texImage2D(e.TEXTURE_2D,Ue,Z,le,Ce,0,se,E,null),le>>=1,Ce>>=1}}else if(o.isHTMLTexture){if("texElementImage2D"in e){const le=e.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),K.parentNode!==le){le.appendChild(K),C.add(o),le.onpaint=Ce=>{const Ue=Ce.changedElements;for(const _e of C)Ue.includes(_e.image)&&(_e.needsUpdate=!0)},le.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,K);else{const Ue=e.RGBA,_e=e.RGBA,We=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Ue,_e,We,K)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(de.length>0){if(ce&&ue){const le=Pe(de[0]);t.texStorage2D(e.TEXTURE_2D,ye,Z,le.width,le.height)}for(let le=0,Ce=de.length;le<Ce;le++)W=de[le],ce?Re&&t.texSubImage2D(e.TEXTURE_2D,le,0,0,se,E,W):t.texImage2D(e.TEXTURE_2D,le,Z,se,E,W);o.generateMipmaps=!1}else if(ce){if(ue){const le=Pe(K);t.texStorage2D(e.TEXTURE_2D,ye,Z,le.width,le.height)}Re&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,se,E,K)}else t.texImage2D(e.TEXTURE_2D,0,Z,se,E,K);y(o)&&o.mipmapsAutoUpdate===!0&&S(ne),ie.__version=oe.version,o.onUpdate&&o.onUpdate(o)}p.__version=o.version}function ot(p,o,I){if(o.image.length!==6)return;const ne=Fe(p,o),$=o.source;t.bindTexture(e.TEXTURE_CUBE_MAP,p.__webglTexture,e.TEXTURE0+I);const oe=i.get($);if($.version!==oe.__version||ne===!0){t.activeTexture(e.TEXTURE0+I);const ie=nt.getPrimaries(nt.workingColorSpace),Y=o.colorSpace===nn?null:nt.getPrimaries(o.colorSpace),K=o.colorSpace===nn||ie===Y?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const se=o.isCompressedTexture||o.image[0].isCompressedTexture,E=o.image[0]&&o.image[0].isDataTexture,Z=[];for(let _e=0;_e<6;_e++)!se&&!E?Z[_e]=g(o.image[_e],!0,r.maxCubemapSize):Z[_e]=E?o.image[_e].image:o.image[_e],Z[_e]=be(o,Z[_e]);const W=Z[0],de=a.convert(o.format,o.colorSpace),ce=a.convert(o.type);let ue=T(o.internalFormat,de,ce,o.normalized,o.colorSpace);const Re=o.isVideoTexture!==!0,ye=oe.__version===void 0||ne===!0,le=$.dataReady;let Ce=v(o,W);Oe(e.TEXTURE_CUBE_MAP,o);let Ue;if(o.isDepthTexture){if(ue=s(o.format===en,o.type),ye)if(Re)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,ue,W.width,W.height);else for(let _e=0;_e<6;_e++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ue,W.width,W.height,0,de,ce,null)}else if(se){Re&&ye&&t.texStorage2D(e.TEXTURE_CUBE_MAP,Ce,ue,W.width,W.height);for(let _e=0;_e<6;_e++){Ue=Z[_e].mipmaps;for(let We=0;We<Ue.length;We++){const ht=Ue[We];o.format!==Yt?de!==null?Re?le&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,We,0,0,ht.width,ht.height,de,ht.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,We,ue,ht.width,ht.height,0,ht.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?le&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,We,0,0,ht.width,ht.height,de,ce,ht.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,We,ue,ht.width,ht.height,0,de,ce,ht.data)}}}else{if(Ue=o.mipmaps,Re&&ye){Ue.length>0&&Ce++;const _e=Pe(Z[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,Ce,ue,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(E){Re?le&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Z[_e].width,Z[_e].height,de,ce,Z[_e].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ue,Z[_e].width,Z[_e].height,0,de,ce,Z[_e].data);for(let We=0;We<Ue.length;We++){const kt=Ue[We].image[_e].image;Re?le&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,We+1,0,0,kt.width,kt.height,de,ce,kt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,We+1,ue,kt.width,kt.height,0,de,ce,kt.data)}}else{Re?le&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,de,ce,Z[_e]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ue,de,ce,Z[_e]);for(let We=0;We<Ue.length;We++){const ht=Ue[We];Re?le&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,We+1,0,0,de,ce,ht.image[_e]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,We+1,ue,de,ce,ht.image[_e])}}}y(o)&&o.mipmapsAutoUpdate===!0&&S(e.TEXTURE_CUBE_MAP),oe.__version=$.version,o.onUpdate&&o.onUpdate(o)}p.__version=o.version}function Ke(p,o,I,ne,$,oe){const ie=a.convert(I.format,I.colorSpace),Y=a.convert(I.type),K=T(I.internalFormat,ie,Y,I.normalized,I.colorSpace),se=i.get(o),E=i.get(I);if(E.__renderTarget=o,!se.__hasExternalTextures){const Z=Math.max(1,o.width>>oe),W=Math.max(1,o.height>>oe);$===e.TEXTURE_3D||$===e.TEXTURE_2D_ARRAY?t.texImage3D($,oe,K,Z,W,o.depth,0,ie,Y,null):t.texImage2D($,oe,K,Z,W,0,ie,Y,null)}t.bindFramebuffer(e.FRAMEBUFFER,p),me(o)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ne,$,E.__webglTexture,0,Ze(o)):($===e.TEXTURE_2D||$>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ne,$,E.__webglTexture,oe),t.bindFramebuffer(e.FRAMEBUFFER,null)}function At(p,o,I){if(e.bindRenderbuffer(e.RENDERBUFFER,p),o.depthBuffer){const ne=o.depthTexture,$=ne&&ne.isDepthTexture?ne.type:null,oe=s(o.stencilBuffer,$),ie=o.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;me(o)?u.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ze(o),oe,o.width,o.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ze(o),oe,o.width,o.height):e.renderbufferStorage(e.RENDERBUFFER,oe,o.width,o.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,p)}else{const ne=o.textures;for(let $=0;$<ne.length;$++){const oe=ne[$],ie=a.convert(oe.format,oe.colorSpace),Y=a.convert(oe.type),K=T(oe.internalFormat,ie,Y,oe.normalized,oe.colorSpace);me(o)?u.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ze(o),K,o.width,o.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ze(o),K,o.width,o.height):e.renderbufferStorage(e.RENDERBUFFER,K,o.width,o.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function st(p,o,I){const ne=o.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,p),!(o.depthTexture&&o.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const $=i.get(o.depthTexture);$.__renderTarget=o;const oe=ne?o.depthTexture.image[0]:o.depthTexture.image;(!$.__webglTexture||oe.width!==o.width||oe.height!==o.height)&&(oe.width=o.width,oe.height=o.height,o.depthTexture.needsUpdate=!0),ne?re(o.depthTexture,0):te(o.depthTexture,0);const ie=$.__webglTexture,Y=Ze(o),K=ne?e.TEXTURE_CUBE_MAP_POSITIVE_X+I:e.TEXTURE_2D,se=o.depthTexture.format===en?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(o.depthTexture.format===En)me(o)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,se,K,ie,0,Y):e.framebufferTexture2D(e.FRAMEBUFFER,se,K,ie,0);else if(o.depthTexture.format===en)me(o)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,se,K,ie,0,Y):e.framebufferTexture2D(e.FRAMEBUFFER,se,K,ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(p){const o=i.get(p),I=p.isWebGLCubeRenderTarget===!0;if(o.__boundDepthTexture!==p.depthTexture){const ne=p.depthTexture;if(o.__depthDisposeCallback&&o.__depthDisposeCallback(),ne){const $=()=>{delete o.__boundDepthTexture,delete o.__depthDisposeCallback,ne.removeEventListener("dispose",$)};ne.addEventListener("dispose",$),o.__depthDisposeCallback=$}o.__boundDepthTexture=ne}if(p.depthTexture&&!o.__autoAllocateDepthBuffer)if(I)for(let ne=0;ne<6;ne++)st(o.__webglFramebuffer[ne],p,ne);else p.texture.mipmaps.length>0?st(o.__webglFramebuffer[0],p,0):st(o.__webglFramebuffer,p,0);else if(I){o.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(e.FRAMEBUFFER,o.__webglFramebuffer[ne]),o.__webglDepthbuffer[ne]===void 0)o.__webglDepthbuffer[ne]=e.createRenderbuffer(),At(o.__webglDepthbuffer[ne],p,!1);else{const $=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,oe=o.__webglDepthbuffer[ne];e.bindRenderbuffer(e.RENDERBUFFER,oe),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,oe)}}else if(p.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,o.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,o.__webglFramebuffer),o.__webglDepthbuffer===void 0)o.__webglDepthbuffer=e.createRenderbuffer(),At(o.__webglDepthbuffer,p,!1);else{const $=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,oe=o.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,oe),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,oe)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Mt(p,o,I){const ne=i.get(p);o!==void 0&&Ke(ne.__webglFramebuffer,p,p.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),I!==void 0&&pt(p)}function lt(p){const o=p.texture,I=i.get(p),ne=i.get(o);p.addEventListener("dispose",N),G(p);const $=p.textures,oe=p.isWebGLCubeRenderTarget===!0,ie=$.length>1;if(ie||(ne.__webglTexture===void 0&&(ne.__webglTexture=e.createTexture()),ne.__version=o.version,f.memory.textures++),oe){I.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(o.mipmaps.length>0){I.__webglFramebuffer[Y]=[];for(let K=0;K<o.mipmaps.length;K++)I.__webglFramebuffer[Y][K]=e.createFramebuffer()}else I.__webglFramebuffer[Y]=e.createFramebuffer()}else{if(o.mipmaps.length>0){I.__webglFramebuffer=[];for(let Y=0;Y<o.mipmaps.length;Y++)I.__webglFramebuffer[Y]=e.createFramebuffer()}else I.__webglFramebuffer=e.createFramebuffer();if(ie)for(let Y=0,K=$.length;Y<K;Y++){const se=i.get($[Y]);se.__webglTexture===void 0&&(se.__webglTexture=e.createTexture(),f.memory.textures++)}if(p.samples>0&&me(p)===!1){I.__webglMultisampledFramebuffer=e.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let Y=0;Y<$.length;Y++){const K=$[Y];I.__webglColorRenderbuffer[Y]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,I.__webglColorRenderbuffer[Y]);const se=a.convert(K.format,K.colorSpace),E=a.convert(K.type),Z=T(K.internalFormat,se,E,K.normalized,K.colorSpace,p.isXRRenderTarget===!0),W=Ze(p);e.renderbufferStorageMultisample(e.RENDERBUFFER,W,Z,p.width,p.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Y,e.RENDERBUFFER,I.__webglColorRenderbuffer[Y])}e.bindRenderbuffer(e.RENDERBUFFER,null),p.depthBuffer&&(I.__webglDepthRenderbuffer=e.createRenderbuffer(),At(I.__webglDepthRenderbuffer,p,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(oe){t.bindTexture(e.TEXTURE_CUBE_MAP,ne.__webglTexture),Oe(e.TEXTURE_CUBE_MAP,o);for(let Y=0;Y<6;Y++)if(o.mipmaps.length>0)for(let K=0;K<o.mipmaps.length;K++)Ke(I.__webglFramebuffer[Y][K],p,o,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,K);else Ke(I.__webglFramebuffer[Y],p,o,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);y(o)?S(e.TEXTURE_CUBE_MAP):o.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,o.mipmaps.length-1),t.unbindTexture()}else if(ie){for(let Y=0,K=$.length;Y<K;Y++){const se=$[Y],E=i.get(se);let Z=e.TEXTURE_2D;(p.isWebGL3DRenderTarget||p.isWebGLArrayRenderTarget)&&(Z=p.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(Z,E.__webglTexture),Oe(Z,se),Ke(I.__webglFramebuffer,p,se,e.COLOR_ATTACHMENT0+Y,Z,0),y(se)&&S(Z)}t.unbindTexture()}else{let Y=e.TEXTURE_2D;if((p.isWebGL3DRenderTarget||p.isWebGLArrayRenderTarget)&&(Y=p.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(Y,ne.__webglTexture),Oe(Y,o),o.mipmaps.length>0)for(let K=0;K<o.mipmaps.length;K++)Ke(I.__webglFramebuffer[K],p,o,e.COLOR_ATTACHMENT0,Y,K);else Ke(I.__webglFramebuffer,p,o,e.COLOR_ATTACHMENT0,Y,0);y(o)?S(Y):o.mipmaps.length>0&&e.texParameteri(Y,e.TEXTURE_MAX_LEVEL,o.mipmaps.length-1),t.unbindTexture()}p.depthBuffer&&pt(p)}function D(p){const o=p.textures;for(let I=0,ne=o.length;I<ne;I++){const $=o[I];if(y($)&&$.mipmapsAutoUpdate===!0){const oe=P(p),ie=i.get($).__webglTexture;t.bindTexture(oe,ie),S(oe),t.unbindTexture()}}}const Rt=[];function ke(p){if(p.samples>0){if(me(p)===!1){const o=p.textures,I=p.width,ne=p.height;let $=e.COLOR_BUFFER_BIT;const oe=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ie=i.get(p),Y=o.length>1;if(Y)for(let se=0;se<o.length;se++)t.bindFramebuffer(e.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+se,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,ie.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+se,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),p.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ie.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let se=0;se<o.length;se++){if(p.resolveDepthBuffer&&(p.depthBuffer&&($|=e.DEPTH_BUFFER_BIT),p.stencilBuffer&&p.resolveStencilBuffer&&($|=e.STENCIL_BUFFER_BIT)),Y){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ie.__webglColorRenderbuffer[se]);const E=i.get(o[se]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,E,0)}e.blitFramebuffer(0,0,I,ne,0,0,I,ne,$,e.NEAREST),R===!0&&(Rt.length=0,Rt.push(e.COLOR_ATTACHMENT0+se),p.depthBuffer&&p.storeMultisampledDepthBuffer===!1&&Rt.push(oe),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Rt))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Y)for(let se=0;se<o.length;se++){t.bindFramebuffer(e.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+se,e.RENDERBUFFER,ie.__webglColorRenderbuffer[se]);const E=i.get(o[se]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,ie.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+se,e.TEXTURE_2D,E,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(p.depthBuffer&&p.storeMultisampledDepthBuffer===!1&&R){const o=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[o])}}}function Ze(p){return Math.min(r.maxSamples,p.samples)}function me(p){const o=i.get(p);return p.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&o.__useRenderToTexture!==!1}function at(p){const o=f.render.frame;M.get(p)!==o&&(M.set(p,o),p.update())}function be(p,o){const I=p.colorSpace,ne=p.format,$=p.type;return p.isCompressedTexture===!0||p.isVideoTexture===!0||I!==rr&&I!==nn&&(nt.getTransfer(I)===Qe?(ne!==Yt||$!==yt)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",I)),o}function Pe(p){return typeof HTMLImageElement<"u"&&p instanceof HTMLImageElement?(x.width=p.naturalWidth||p.width,x.height=p.naturalHeight||p.height):typeof VideoFrame<"u"&&p instanceof VideoFrame?(x.width=p.displayWidth,x.height=p.displayHeight):(x.width=p.width,x.height=p.height),x}this.allocateTextureUnit=Ae,this.resetTextureUnits=Q,this.getTextureUnits=j,this.setTextureUnits=ee,this.setTexture2D=te,this.setTexture2DArray=fe,this.setTexture3D=ae,this.setTextureCube=re,this.rebindTextures=Mt,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Ke,this.useMultisampledRTT=me,this.dispose=V}function Bd(e,n){function t(i,r=nn){let a;const f=nt.getTransfer(r);if(i===yt)return e.UNSIGNED_BYTE;if(i===Wa)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Xa)return e.UNSIGNED_SHORT_5_5_5_1;if(i===bo)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Co)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===wo)return e.BYTE;if(i===Po)return e.SHORT;if(i===Bn)return e.UNSIGNED_SHORT;if(i===Za)return e.INT;if(i===tn)return e.UNSIGNED_INT;if(i===qt)return e.FLOAT;if(i===Bt)return e.HALF_FLOAT;if(i===Lo)return e.ALPHA;if(i===Do)return e.RGB;if(i===Yt)return e.RGBA;if(i===En)return e.DEPTH_COMPONENT;if(i===en)return e.DEPTH_STENCIL;if(i===Uo)return e.RED;if(i===ka)return e.RED_INTEGER;if(i===on)return e.RG;if(i===za)return e.RG_INTEGER;if(i===Va)return e.RGBA_INTEGER;if(i===Kn||i===Zn||i===$n||i===Qn)if(f===Qe)if(a=n.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Kn)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$n)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=n.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Kn)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zn)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$n)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qn)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yi||i===Ni||i===Ii||i===Fi)if(a=n.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===yi)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ni)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ii)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fi)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Oi||i===Bi||i===Gi||i===Hi||i===Vi||i===li||i===zi)if(a=n.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Oi||i===Bi)return f===Qe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Gi)return f===Qe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Hi)return a.COMPRESSED_R11_EAC;if(i===Vi)return a.COMPRESSED_SIGNED_R11_EAC;if(i===li)return a.COMPRESSED_RG11_EAC;if(i===zi)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ki||i===Wi||i===Xi||i===qi||i===Yi||i===Ki||i===Zi||i===$i||i===Qi||i===Ji||i===ji||i===ea||i===ta||i===na)if(a=n.get("WEBGL_compressed_texture_astc"),a!==null){if(i===ki)return f===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wi)return f===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xi)return f===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qi)return f===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yi)return f===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ki)return f===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zi)return f===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$i)return f===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qi)return f===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ji)return f===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ji)return f===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ea)return f===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ta)return f===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===na)return f===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ia||i===aa||i===ra)if(a=n.get("EXT_texture_compression_bptc"),a!==null){if(i===ia)return f===Qe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===aa)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ra)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===oa||i===sa||i===ci||i===la)if(a=n.get("EXT_texture_compression_rgtc"),a!==null){if(i===oa)return a.COMPRESSED_RED_RGTC1_EXT;if(i===sa)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ci)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===la)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===sn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Gd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hd=`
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

}`;class Vd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Ka(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new rt({vertexShader:Gd,fragmentShader:Hd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new cn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zd extends so{constructor(n,t){super();const i=this;let r=null,a=1,f=null,u="local-floor",R=1,x=null,M=null,C=null,m=null,_=null,h=null;const b=typeof XRWebGLBinding<"u",d=new Vd,l={},g=t.getContextAttributes();let y=null,S=null;const P=[],T=[],s=new gt;let v=null,G=null;const L=new Nn;L.viewport=new Ct;const U=new Nn;U.viewport=new Ct;const N=[L,U],F=new lo;let A=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let te=P[k];return te===void 0&&(te=new Yn,P[k]=te),te.getTargetRaySpace()},this.getControllerGrip=function(k){let te=P[k];return te===void 0&&(te=new Yn,P[k]=te),te.getGripSpace()},this.getHand=function(k){let te=P[k];return te===void 0&&(te=new Yn,P[k]=te),te.getHandSpace()};function H(k){const te=T.indexOf(k.inputSource);if(te===-1)return;const fe=P[te];fe!==void 0&&(fe.update(k.inputSource,k.frame,x||f),fe.dispatchEvent({type:k.type,data:k.inputSource}))}function q(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",J);for(let k=0;k<P.length;k++){const te=T[k];te!==null&&(T[k]=null,P[k].disconnect(te))}A=null,V=null,d.reset();for(const k in l)delete l[k];if(n.setRenderTarget(y),_=null,m=null,C=null,r=null,S=null,Ae.stop(),i.isPresenting=!1,n.setPixelRatio(v),n.setSize(s.width,s.height,!1),G!==null){const k=G.camera;k.fov=G.fov,k.zoom=G.zoom,k.updateProjectionMatrix(),G=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){a=k,i.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){u=k,i.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return x||f},this.setReferenceSpace=function(k){x=k},this.getBaseLayer=function(){return m!==null?m:_},this.getBinding=function(){return C===null&&b&&(C=new XRWebGLBinding(r,t)),C},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(k){if(r=k,r!==null){if(y=n.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",q),r.addEventListener("inputsourceschange",J),g.xrCompatible!==!0&&await t.makeXRCompatible(),v=n.getPixelRatio(),n.getSize(s),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,ae=null,re=null;g.depth&&(re=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=g.stencil?en:En,ae=g.stencil?sn:tn);const we={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:a};C=this.getBinding(),m=C.createProjectionLayer(we),r.updateRenderState({layers:[m]}),n.setPixelRatio(1),n.setSize(m.textureWidth,m.textureHeight,!1),S=new It(m.textureWidth,m.textureHeight,{format:Yt,type:yt,depthTexture:new xn(m.textureWidth,m.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:g.stencil,colorSpace:n.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{const fe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};_=new XRWebGLLayer(r,t,fe),r.updateRenderState({baseLayer:_}),n.setPixelRatio(1),n.setSize(_.framebufferWidth,_.framebufferHeight,!1),S=new It(_.framebufferWidth,_.framebufferHeight,{format:Yt,type:yt,colorSpace:n.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(R),x=null,f=await r.requestReferenceSpace(u),Ae.setContext(r),Ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function J(k){for(let te=0;te<k.removed.length;te++){const fe=k.removed[te],ae=T.indexOf(fe);ae>=0&&(T[ae]=null,P[ae].disconnect(fe))}for(let te=0;te<k.added.length;te++){const fe=k.added[te];let ae=T.indexOf(fe);if(ae===-1){for(let we=0;we<P.length;we++)if(we>=T.length){T.push(fe),ae=we;break}else if(T[we]===null){T[we]=fe,ae=we;break}if(ae===-1)break}const re=P[ae];re&&re.connect(fe)}}function X(k,te){te===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(te.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(r===null)return;let te=k.near,fe=k.far;d.texture!==null&&(d.depthNear>0&&(te=d.depthNear),d.depthFar>0&&(fe=d.depthFar)),F.near=U.near=L.near=te,F.far=U.far=L.far=fe,(A!==F.near||V!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),A=F.near,V=F.far),F.layers.mask=k.layers.mask|6,L.layers.mask=F.layers.mask&-5,U.layers.mask=F.layers.mask&-3;const ae=k.parent,re=F.cameras;X(F,ae);for(let we=0;we<re.length;we++)X(re[we],ae);F.projectionMatrix.copy(L.projectionMatrix),F.projectionMatrixInverse.copy(L.projectionMatrixInverse),G===null&&k.isPerspectiveCamera&&(G={camera:k,fov:k.fov,zoom:k.zoom}),Q(k,F,ae)};function Q(k,te,fe){fe===null?k.matrix.copy(te.matrixWorld):(k.matrix.copy(fe.matrixWorld),k.matrix.invert(),k.matrix.multiply(te.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(te.projectionMatrix),k.projectionMatrixInverse.copy(te.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=co*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(m===null&&_===null))return R},this.setFoveation=function(k){R=k,m!==null&&(m.fixedFoveation=k),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=k)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(F)},this.getCameraTexture=function(k){return l[k]};let j=null;function ee(k,te){if(M=te.getViewerPose(x||f),h=te,M!==null){const fe=M.views;_!==null&&(n.setRenderTargetFramebuffer(S,_.framebuffer),n.setRenderTarget(S));let ae=!1;fe.length!==F.cameras.length&&(F.cameras.length=0,ae=!0);for(let Te=0;Te<fe.length;Te++){const Oe=fe[Te];let Fe=null;if(_!==null)Fe=_.getViewport(Oe);else{const Je=C.getViewSubImage(m,Oe);Fe=Je.viewport,Te===0&&(n.setRenderTargetTextures(S,Je.colorTexture,Je.depthStencilTexture),n.setRenderTarget(S))}let De=N[Te];De===void 0&&(De=new Nn,De.layers.enable(Te),De.viewport=new Ct,N[Te]=De),De.matrix.fromArray(Oe.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(Oe.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),Te===0&&(F.matrix.copy(De.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),ae===!0&&F.cameras.push(De)}const re=r.enabledFeatures;if(re&&re.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){C=i.getBinding();const Te=C.getDepthInformation(fe[0]);Te&&Te.isValid&&Te.texture&&d.init(Te,r.renderState)}if(re&&re.includes("camera-access")&&b){n.state.unbindTexture(),C=i.getBinding();for(let Te=0;Te<fe.length;Te++){const Oe=fe[Te].camera;if(Oe){let Fe=l[Oe];Fe||(Fe=new Ka,l[Oe]=Fe);const De=C.getCameraImage(Oe);Fe.sourceTexture=De}}}}for(let fe=0;fe<P.length;fe++){const ae=T[fe],re=P[fe];ae!==null&&re!==void 0&&re.update(ae,te,x||f)}j&&j(k,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),h=null}const Ae=new cr;Ae.setAnimationLoop(ee),this.setAnimationLoop=function(k){j=k},this.dispose=function(){}}}const kd=new rn,Sr=new He;Sr.set(-1,0,0,0,1,0,0,0,1);function Wd(e,n){function t(d,l){d.matrixAutoUpdate===!0&&d.updateMatrix(),l.value.copy(d.matrix)}function i(d,l){l.color.getRGB(d.fogColor.value,qa(e)),l.isFog?(d.fogNear.value=l.near,d.fogFar.value=l.far):l.isFogExp2&&(d.fogDensity.value=l.density)}function r(d,l,g,y,S){l.isNodeMaterial?l.uniformsNeedUpdate=!1:l.isMeshBasicMaterial?a(d,l):l.isMeshLambertMaterial?(a(d,l),l.envMap&&(d.envMapIntensity.value=l.envMapIntensity)):l.isMeshToonMaterial?(a(d,l),C(d,l)):l.isMeshPhongMaterial?(a(d,l),M(d,l),l.envMap&&(d.envMapIntensity.value=l.envMapIntensity)):l.isMeshStandardMaterial?(a(d,l),m(d,l),l.isMeshPhysicalMaterial&&_(d,l,S)):l.isMeshMatcapMaterial?(a(d,l),h(d,l)):l.isMeshDepthMaterial?a(d,l):l.isMeshDistanceMaterial?(a(d,l),b(d,l)):l.isMeshNormalMaterial?a(d,l):l.isLineBasicMaterial?(f(d,l),l.isLineDashedMaterial&&u(d,l)):l.isPointsMaterial?R(d,l,g,y):l.isSpriteMaterial?x(d,l):l.isShadowMaterial?(d.color.value.copy(l.color),d.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function a(d,l){d.opacity.value=l.opacity,l.color&&d.diffuse.value.copy(l.color),l.emissive&&d.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(d.map.value=l.map,t(l.map,d.mapTransform)),l.alphaMap&&(d.alphaMap.value=l.alphaMap,t(l.alphaMap,d.alphaMapTransform)),l.bumpMap&&(d.bumpMap.value=l.bumpMap,t(l.bumpMap,d.bumpMapTransform),d.bumpScale.value=l.bumpScale,l.side===Lt&&(d.bumpScale.value*=-1)),l.normalMap&&(d.normalMap.value=l.normalMap,t(l.normalMap,d.normalMapTransform),d.normalScale.value.copy(l.normalScale),l.side===Lt&&d.normalScale.value.negate()),l.displacementMap&&(d.displacementMap.value=l.displacementMap,t(l.displacementMap,d.displacementMapTransform),d.displacementScale.value=l.displacementScale,d.displacementBias.value=l.displacementBias),l.emissiveMap&&(d.emissiveMap.value=l.emissiveMap,t(l.emissiveMap,d.emissiveMapTransform)),l.specularMap&&(d.specularMap.value=l.specularMap,t(l.specularMap,d.specularMapTransform)),l.alphaTest>0&&(d.alphaTest.value=l.alphaTest);const g=n.get(l),y=g.envMap,S=g.envMapRotation;y&&(d.envMap.value=y,d.envMapRotation.value.setFromMatrix4(kd.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Sr),d.reflectivity.value=l.reflectivity,d.ior.value=l.ior,d.refractionRatio.value=l.refractionRatio),l.lightMap&&(d.lightMap.value=l.lightMap,d.lightMapIntensity.value=l.lightMapIntensity,t(l.lightMap,d.lightMapTransform)),l.aoMap&&(d.aoMap.value=l.aoMap,d.aoMapIntensity.value=l.aoMapIntensity,t(l.aoMap,d.aoMapTransform))}function f(d,l){d.diffuse.value.copy(l.color),d.opacity.value=l.opacity,l.map&&(d.map.value=l.map,t(l.map,d.mapTransform))}function u(d,l){d.dashSize.value=l.dashSize,d.totalSize.value=l.dashSize+l.gapSize,d.scale.value=l.scale}function R(d,l,g,y){d.diffuse.value.copy(l.color),d.opacity.value=l.opacity,d.size.value=l.size*g,d.scale.value=y*.5,l.map&&(d.map.value=l.map,t(l.map,d.uvTransform)),l.alphaMap&&(d.alphaMap.value=l.alphaMap,t(l.alphaMap,d.alphaMapTransform)),l.alphaTest>0&&(d.alphaTest.value=l.alphaTest)}function x(d,l){d.diffuse.value.copy(l.color),d.opacity.value=l.opacity,d.rotation.value=l.rotation,l.map&&(d.map.value=l.map,t(l.map,d.mapTransform)),l.alphaMap&&(d.alphaMap.value=l.alphaMap,t(l.alphaMap,d.alphaMapTransform)),l.alphaTest>0&&(d.alphaTest.value=l.alphaTest)}function M(d,l){d.specular.value.copy(l.specular),d.shininess.value=Math.max(l.shininess,1e-4)}function C(d,l){l.gradientMap&&(d.gradientMap.value=l.gradientMap)}function m(d,l){d.metalness.value=l.metalness,l.metalnessMap&&(d.metalnessMap.value=l.metalnessMap,t(l.metalnessMap,d.metalnessMapTransform)),d.roughness.value=l.roughness,l.roughnessMap&&(d.roughnessMap.value=l.roughnessMap,t(l.roughnessMap,d.roughnessMapTransform)),l.envMap&&(d.envMapIntensity.value=l.envMapIntensity)}function _(d,l,g){d.ior.value=l.ior,l.diffuseRoughness>0&&(d.diffuseRoughness.value=l.diffuseRoughness,l.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=l.diffuseRoughnessMap,t(l.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),l.sheen>0&&(d.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),d.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(d.sheenColorMap.value=l.sheenColorMap,t(l.sheenColorMap,d.sheenColorMapTransform)),l.sheenRoughnessMap&&(d.sheenRoughnessMap.value=l.sheenRoughnessMap,t(l.sheenRoughnessMap,d.sheenRoughnessMapTransform))),l.clearcoat>0&&(d.clearcoat.value=l.clearcoat,d.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(d.clearcoatMap.value=l.clearcoatMap,t(l.clearcoatMap,d.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,t(l.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(d.clearcoatNormalMap.value=l.clearcoatNormalMap,t(l.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===Lt&&d.clearcoatNormalScale.value.negate())),l.dispersion>0&&(d.dispersion.value=l.dispersion),l.retroreflectivity>0&&(d.retroreflectivity.value=l.retroreflectivity),l.iridescence>0&&(d.iridescence.value=l.iridescence,d.iridescenceIOR.value=l.iridescenceIOR,d.iridescenceThicknessMinimum.value=l.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=l.iridescenceThicknessMaximum,l.iridescenceMap&&(d.iridescenceMap.value=l.iridescenceMap,t(l.iridescenceMap,d.iridescenceMapTransform)),l.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=l.iridescenceThicknessMap,t(l.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),l.transmission>0&&(d.transmission.value=l.transmission,d.transmissionSamplerMap.value=g.texture,d.transmissionSamplerSize.value.set(g.width,g.height),l.transmissionMap&&(d.transmissionMap.value=l.transmissionMap,t(l.transmissionMap,d.transmissionMapTransform)),d.thickness.value=l.thickness,l.thicknessMap&&(d.thicknessMap.value=l.thicknessMap,t(l.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=l.attenuationDistance,d.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(d.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(d.anisotropyMap.value=l.anisotropyMap,t(l.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=l.specularIntensity,d.specularColor.value.copy(l.specularColor),l.specularColorMap&&(d.specularColorMap.value=l.specularColorMap,t(l.specularColorMap,d.specularColorMapTransform)),l.specularIntensityMap&&(d.specularIntensityMap.value=l.specularIntensityMap,t(l.specularIntensityMap,d.specularIntensityMapTransform))}function h(d,l){l.matcap&&(d.matcap.value=l.matcap)}function b(d,l){const g=n.get(l).light;d.referencePosition.value.setFromMatrixPosition(g.matrixWorld),d.nearDistance.value=g.shadow.camera.near,d.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Xd(e,n,t,i){let r={},a={};function f(g,y){const S=y.program;i.uniformBlockBinding(g,S,r[g.id])}function u(g,y){let S=r[g.id];S===void 0&&(h(g),S=R(g),r[g.id]=S,g.addEventListener("dispose",d));const P=y.program;i.updateUBOMapping(g,P);const T=n.render.frame;a[g.id]!==T&&(x(g),a[g.id]=T)}function R(g){const y=e.createBuffer(),S=g.__size,P=g.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,S,P),e.bindBuffer(e.UNIFORM_BUFFER,null),y}function x(g){const y=r[g.id],S=g.uniforms,P=g.__cache;e.bindBuffer(e.UNIFORM_BUFFER,y);for(let T=0,s=S.length;T<s;T++){const v=S[T];if(Array.isArray(v))for(let G=0,L=v.length;G<L;G++)M(v[G],T,G,P);else M(v,T,0,P)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function M(g,y,S,P){if(m(g,y,S,P)===!0){const T=g.__offset,s=g.value;if(Array.isArray(s)){let v=0;for(let G=0;G<s.length;G++){const L=s[G],U=b(L,!0);C(L,g.__data,v),v+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else C(s,g.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,T,g.__data)}}function C(g,y,S){typeof g=="number"||typeof g=="boolean"?y[S]=g:g.isMatrix3?(y[S]=g.elements[0],y[S+1]=g.elements[1],y[S+2]=g.elements[2],y[S+3]=0,y[S+4]=g.elements[3],y[S+5]=g.elements[4],y[S+6]=g.elements[5],y[S+7]=0,y[S+8]=g.elements[6],y[S+9]=g.elements[7],y[S+10]=g.elements[8],y[S+11]=0):ArrayBuffer.isView(g)?y.set(g.subarray(0,y.length-S),S):g.toArray(y,S)}function m(g,y,S,P){const T=g.value,s=y+"_"+S;if(Array.isArray(T)){P[s]===void 0&&(P[s]=[]);const v=P[s];let G=!1;for(let L=0;L<T.length;L++)_(T[L],v,L)===!0&&(G=!0);return G}return _(T,P,s)}function _(g,y,S){if(y[S]===void 0)return typeof g=="number"||typeof g=="boolean"?y[S]=g:ArrayBuffer.isView(g)?y[S]=g.slice():y[S]=g.clone(),!0;{const P=y[S];if(typeof g=="number"||typeof g=="boolean"){if(P!==g)return y[S]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(P.equals(g)===!1)return P.copy(g),!0}}return!1}function h(g){const y=g.uniforms;let S=0;const P=16;for(let s=0,v=y.length;s<v;s++){const G=Array.isArray(y[s])?y[s]:[y[s]];for(let L=0,U=G.length;L<U;L++){const N=G[L],F=Array.isArray(N.value)?N.value:[N.value],A=Array.isArray(y[s])||Array.isArray(N.value);let V=S;for(let q=0,J=F.length;q<J;q++){const X=F[q],Q=b(X,A),j=S%P,ee=j%Q.boundary,Ae=j+ee;S+=ee,Ae!==0&&P-Ae<Q.storage&&(S+=P-Ae),q===0&&(V=S),S+=Q.storage}const H=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new H((S-V)/Float32Array.BYTES_PER_ELEMENT),N.__offset=V}}const T=S%P;return T>0&&(S+=P-T),g.__size=S,g.__cache={},this}function b(g,y){const S={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(S.boundary=4,S.storage=4):g.isVector2?(S.boundary=8,S.storage=8):g.isVector3||g.isColor?(S.boundary=16,S.storage=12):g.isVector4?(S.boundary=16,S.storage=16):g.isMatrix3?(S.boundary=16,S.storage=48):g.isMatrix4?(S.boundary=16,S.storage=64):g.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(S.boundary=16,S.storage=g.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",g),y===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function d(g){const y=g.target;y.removeEventListener("dispose",d),e.deleteBuffer(r[y.id]),delete r[y.id],delete a[y.id]}function l(){for(const g in r)e.deleteBuffer(r[g]);r={},a={}}return{bind:f,update:u,dispose:l}}const qd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ft=null;function Yd(){return Ft===null&&(Ft=new fo(qd,16,16,on,Bt),Ft.name="DFG_LUT",Ft.minFilter=Nt,Ft.magFilter=Nt,Ft.wrapS=ri,Ft.wrapT=ri,Ft.generateMipmaps=!1,Ft.needsUpdate=!0),Ft}class Kd{constructor(n={}){const{canvas:t=wr(),context:i=null,depth:r=!0,stencil:a=!1,alpha:f=!1,antialias:u=!1,premultipliedAlpha:R=!0,preserveDrawingBuffer:x=!1,powerPreference:M="default",failIfMajorPerformanceCaveat:C=!1,reversedDepthBuffer:m=!1,outputBufferType:_=yt}=n;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=f;const b=_,d=new Set([Va,za,ka]),l=new Set([yt,tn,Bn,sn,Wa,Xa]),g=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let P=null,T=null;const s=[],v=[];let G=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ht,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let U=!1,N=null,F=null,A=null,V=null;this._outputColorSpace=di;let H=0,q=0,J=null,X=-1,Q=null;const j=new Ct,ee=new Ct;let Ae=null;const k=new qe(0);let te=0,fe=t.width,ae=t.height,re=1,we=null,it=null;const Te=new Ct(0,0,fe,ae),Oe=new Ct(0,0,fe,ae);let Fe=!1;const De=new Ia,Je=new Lr;let et=!1,ot=!1;const Ke=new rn,At=new Ie,st=new Ct,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Mt=!1;function lt(){return J===null?re:1}let D=i;function Rt(c,w){return t.getContext(c,w)}let ke,Ze,me,at,be,Pe,p,o,I,ne,$,oe,ie,Y,K,se,E,Z,W,de,ce,ue,Re;try{const c={alpha:!0,depth:r,stencil:a,antialias:u,premultipliedAlpha:R,preserveDrawingBuffer:x,powerPreference:M,failIfMajorPerformanceCaveat:C};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Pr}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",_e,!1),D===null){const w="webgl2";if(D=Rt(w,c),D===null)throw Rt(w)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ye()}catch(c){throw t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),je("WebGLRenderer: "+c.message),c}function ye(){ke=new $c(D),ke.init(),ce=new Bd(D,ke),Ze=new Gc(D,ke,n,ce),me=new Fd(D,ke),Ze.reversedDepthBuffer&&m&&me.buffers.depth.setReversed(!0),F=D.createFramebuffer(),A=D.createFramebuffer(),V=D.createFramebuffer(),at=new jc(D),be=new Md,Pe=new Od(D,ke,me,be,Ze,ce,at),p=new Zc(L),o=new ts(D),ue=new Oc(D,o),I=new Qc(D,o,at,ue),ne=new tf(D,I,o,ue,at),Z=new ef(D,Ze,Pe),K=new Hc(be),$=new Ed(L,p,ke,Ze,ue,K),oe=new Wd(L,be),ie=new Ad,Y=new Ld(ke),E=new Fc(L,p,me,ne,h,R),se=new Id(L,ne,Ze),Re=new Xd(D,at,Ze,me),W=new Bc(D,ke,at),de=new Jc(D,ke,at),at.programs=$.programs,L.capabilities=Ze,L.extensions=ke,L.properties=be,L.renderLists=ie,L.shadowMap=se,L.state=me,L.info=at}b!==yt&&(G=new af(b,t.width,t.height,u,r,a));const le=new zd(L,D);this.xr=le,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const c=ke.get("WEBGL_lose_context");c&&c.loseContext()},this.forceContextRestore=function(){const c=ke.get("WEBGL_lose_context");c&&c.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(c){c!==void 0&&(re=c,this.setSize(fe,ae,!1))},this.getSize=function(c){return c.set(fe,ae)},this.setSize=function(c,w,z=!0){if(le.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=c,ae=w,t.width=Math.floor(c*re),t.height=Math.floor(w*re),z===!0&&(t.style.width=c+"px",t.style.height=w+"px"),G!==null&&G.setSize(t.width,t.height),this.setViewport(0,0,c,w)},this.getDrawingBufferSize=function(c){return c.set(fe*re,ae*re).floor()},this.setDrawingBufferSize=function(c,w,z){fe=c,ae=w,re=z,t.width=Math.floor(c*z),t.height=Math.floor(w*z),this.setViewport(0,0,c,w)},this.setEffects=function(c){if(b===yt){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(c){for(let w=0;w<c.length;w++)if(c[w].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(c||[])},this.getCurrentViewport=function(c){return c.copy(j)},this.getViewport=function(c){return c.copy(Te)},this.setViewport=function(c,w,z,O){c.isVector4?Te.set(c.x,c.y,c.z,c.w):Te.set(c,w,z,O),me.viewport(j.copy(Te).multiplyScalar(lt()).round())},this.getScissor=function(c){return c.copy(Oe)},this.setScissor=function(c,w,z,O){c.isVector4?Oe.set(c.x,c.y,c.z,c.w):Oe.set(c,w,z,O),me.scissor(ee.copy(Oe).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(c){me.setScissorTest(Fe=c)},this.setOpaqueSort=function(c){we=c},this.setTransparentSort=function(c){it=c},this.getClearColor=function(c){return c.copy(E.getClearColor())},this.setClearColor=function(){E.setClearColor(...arguments)},this.getClearAlpha=function(){return E.getClearAlpha()},this.setClearAlpha=function(){E.setClearAlpha(...arguments)},this.clear=function(c=!0,w=!0,z=!0){let O=0;if(c){let B=!1;if(J!==null){const he=J.texture.format;B=d.has(he)}if(B){const he=J.texture.type,Se=l.has(he),pe=E.getClearColor(),ve=E.getClearAlpha(),Me=pe.r,Le=pe.g,Be=pe.b;Se?(g[0]=Me,g[1]=Le,g[2]=Be,g[3]=ve,D.clearBufferuiv(D.COLOR,0,g)):(y[0]=Me,y[1]=Le,y[2]=Be,y[3]=ve,D.clearBufferiv(D.COLOR,0,y))}else O|=D.COLOR_BUFFER_BIT}w&&(O|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),z&&(O|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&D.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(c){c.setRenderer(this),N=c},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),E.dispose(),ie.dispose(),Y.dispose(),Pe.dispose(),be.dispose(),p.dispose(),ne.dispose(),I.dispose(),ue.dispose(),Re.dispose(),$.dispose(),le.dispose(),le.removeEventListener("sessionstart",_i),le.removeEventListener("sessionend",gi),Zt.stop()};function Ce(c){c.preventDefault(),bi("WebGLRenderer: Context Lost."),U=!0}function Ue(){bi("WebGLRenderer: Context Restored."),U=!1;const c=at.autoReset,w=se.enabled,z=se.autoUpdate,O=se.needsUpdate,B=se.type;ye(),at.autoReset=c,se.enabled=w,se.autoUpdate=z,se.needsUpdate=O,se.type=B}function _e(c){je("WebGLRenderer: A WebGL context could not be created. Reason: ",c.statusMessage)}function We(c){const w=c.target;w.removeEventListener("dispose",We),ht(w)}function ht(c){kt(c),be.remove(c)}function kt(c){const w=be.get(c).programs;w!==void 0&&(w.forEach(function(z){$.releaseProgram(z)}),c.isShaderMaterial&&$.releaseShaderCache(c))}this.renderBufferDirect=function(c,w,z,O,B,he){w===null&&(w=pt);const Se=B.isMesh&&B.matrixWorld.determinantAffine()<0,pe=Ar(c,w,z,O,B);me.setMaterial(O,Se);let ve=z.index,Me=1;if(O.wireframe===!0){if(ve=I.getWireframeAttribute(z),ve===void 0)return;Me=2}const Le=z.drawRange,Be=z.attributes.position;let xe=Le.start*Me,Ge=(Le.start+Le.count)*Me;he!==null&&(xe=Math.max(xe,he.start*Me),Ge=Math.min(Ge,(he.start+he.count)*Me)),ve!==null?(xe=Math.max(xe,0),Ge=Math.min(Ge,ve.count)):Be!=null&&(xe=Math.max(xe,0),Ge=Math.min(Ge,Be.count));const ct=Ge-xe;if(ct<0||ct===1/0)return;ue.setup(B,O,pe,z,ve);let $e,Ye=W;if(ve!==null&&($e=o.get(ve),Ye=de,Ye.setIndex($e)),B.isMesh)O.wireframe===!0?(me.setLineWidth(O.wireframeLinewidth*lt()),Ye.setMode(D.LINES)):Ye.setMode(D.TRIANGLES);else if(B.isLine){let St=O.linewidth;St===void 0&&(St=1),me.setLineWidth(St*lt()),B.isLineSegments?Ye.setMode(D.LINES):B.isLineLoop?Ye.setMode(D.LINE_LOOP):Ye.setMode(D.LINE_STRIP)}else B.isPoints?Ye.setMode(D.POINTS):B.isSprite&&Ye.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(ke.get("WEBGL_multi_draw"))Ye.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const St=B._multiDrawStarts,Ee=B._multiDrawCounts,Tt=B._multiDrawCount,ze=ve?o.get(ve).bytesPerElement:1,$t=be.get(O).currentProgram.getUniforms();for(let xt=0;xt<Tt;xt++)$t.setValue(D,"_gl_DrawID",xt),Ye.render(St[xt]/ze,Ee[xt])}else if(B.isInstancedMesh)Ye.renderInstances(xe,ct,B.count);else if(z.isInstancedBufferGeometry){const St=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Ee=Math.min(z.instanceCount,St);Ye.renderInstances(xe,ct,Ee)}else Ye.render(xe,ct)};function mi(c,w,z,O){N!==null&&c.isNodeMaterial&&N.setObject(O,c),et===!0&&K.setState(c,z,!1),c.transparent===!0&&c.side===wt&&c.forceSinglePass===!1?(c.side=Lt,c.needsUpdate=!0,dn(c,w,O),c.side=Sn,c.needsUpdate=!0,dn(c,w,O),c.side=wt):dn(c,w,O)}this.compile=function(c,w,z=null){z===null&&(z=c),N!==null&&N.renderStart(c,w,z),T=Y.get(z),T.init(w),v.push(T),z.traverseVisible(function(B){B.isLight&&B.layers.test(w.layers)&&(T.pushLight(B),B.castShadow&&T.pushShadow(B))}),c!==z&&c.traverseVisible(function(B){B.isLight&&B.layers.test(w.layers)&&(T.pushLight(B),B.castShadow&&T.pushShadow(B))}),T.setupLights(),N!==null&&N.updateLights(T.state.lightsArray),ot=this.localClippingEnabled,et=K.init(this.clippingPlanes,ot),et===!0&&K.setGlobalState(this.clippingPlanes,w),N!==null&&se.render(T.state.shadowsArray,z,w);const O=new Set;return c.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const he=B.material;if(he)if(Array.isArray(he))for(let Se=0;Se<he.length;Se++){const pe=he[Se];mi(pe,z,w,B),O.add(pe)}else mi(he,z,w,B),O.add(he)}),T=v.pop(),N!==null&&N.renderEnd(),O},this.compileAsync=function(c,w,z=null){const O=this.compile(c,w,z);return new Promise(B=>{function he(){if(O.forEach(function(Se){const ve=be.get(Se).currentProgram;(ve===void 0||ve.isReady())&&O.delete(Se)}),O.size===0){B(c);return}setTimeout(he,10)}ke.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Wn=null;function Mr(c){Wn&&Wn(c)}function _i(){Zt.stop()}function gi(){Zt.start()}const Zt=new cr;Zt.setAnimationLoop(Mr),typeof self<"u"&&Zt.setContext(self),this.setAnimationLoop=function(c){Wn=c,le.setAnimationLoop(c),c===null?Zt.stop():Zt.start()},le.addEventListener("sessionstart",_i),le.addEventListener("sessionend",gi),this.render=function(c,w){if(w!==void 0&&w.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;N!==null&&N.renderStart(c,w);const z=le.enabled===!0&&le.isPresenting===!0,O=G!==null&&(J===null||z)&&G.begin(L,J);if(c.matrixWorldAutoUpdate===!0&&c.updateMatrixWorld(),w.parent===null&&w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(w),w=le.getCamera()),c.isScene===!0&&c.onBeforeRender(L,c,w,J),T=Y.get(c,v.length),T.init(w),T.state.textureUnits=Pe.getTextureUnits(),v.push(T),Ke.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),w.isArrayCamera?Je.setFromArrayCamera(w):De.setFromProjectionMatrix(Ke,Ci,w.reversedDepth),ot=this.localClippingEnabled,et=K.init(this.clippingPlanes,ot),P=ie.get(c,s.length),P.init(),s.push(P),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){const Se=L.xr.getDepthSensingMesh();Se!==null&&Xn(Se,w,-1/0,L.sortObjects)}Xn(c,w,0,L.sortObjects),P.finish(),N!==null&&N.updateLights(T.state.lightsArray),L.sortObjects===!0&&P.sort(we,it),Mt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Mt&&E.addToRenderList(P,c),this.info.autoReset===!0&&this.info.reset(),et===!0&&K.beginShadows();const B=T.state.shadowsArray;if(se.render(B,c,w),et===!0&&K.endShadows(),(O&&G.hasRenderPass())===!1){const Se=P.opaque,pe=P.transmissive;if(T.setupLights(),w.isArrayCamera){const ve=w.cameras;if(pe.length>0)for(let Me=0,Le=ve.length;Me<Le;Me++){const Be=ve[Me];Si(Se,pe,c,Be)}Mt&&E.render(c);for(let Me=0,Le=ve.length;Me<Le;Me++){const Be=ve[Me];vi(P,c,Be,Be.viewport)}}else pe.length>0&&Si(Se,pe,c,w),Mt&&E.render(c),vi(P,c,w)}J!==null&&q===0&&(Pe.updateMultisampleRenderTarget(J),Pe.updateRenderTargetMipmap(J)),O&&G.end(L),c.isScene===!0&&c.onAfterRender(L,c,w),ue.resetDefaultState(),X=-1,Q=null,v.pop(),v.length>0?(T=v[v.length-1],Pe.setTextureUnits(T.state.textureUnits),et===!0&&K.setGlobalState(L.clippingPlanes,T.state.camera)):T=null,s.pop(),s.length>0?P=s[s.length-1]:P=null,N!==null&&N.renderEnd()};function Xn(c,w,z,O){if(c.visible===!1)return;if(c.layers.test(w.layers)){if(c.isGroup)z=c.renderOrder;else if(c.isLOD)c.autoUpdate===!0&&c.update(w);else if(c.isLight)T.pushLight(c),c.castShadow&&T.pushShadow(c);else if(c.isSprite){const Se=w.isArrayCamera?Je:De;if(!c.frustumCulled||c.intersectsFrustum(Se)){O&&st.setFromMatrixPosition(c.matrixWorld).applyMatrix4(Ke);const pe=ne.update(c),ve=c.material;ve.visible&&P.push(c,pe,ve,z,st.z,null,w)}}else if(c.isMesh||c.isLine||c.isPoints){const Se=w.isArrayCamera?Je:De;if(!c.frustumCulled||c.intersectsFrustum(Se)){const pe=ne.update(c),ve=c.material;if(O&&(c.boundingSphere!==void 0?(c.boundingSphere===null&&c.computeBoundingSphere(),st.copy(c.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),st.copy(pe.boundingSphere.center)),st.applyMatrix4(c.matrixWorld).applyMatrix4(Ke)),Array.isArray(ve)){const Me=pe.groups;for(let Le=0,Be=Me.length;Le<Be;Le++){const xe=Me[Le],Ge=ve[xe.materialIndex];Ge&&Ge.visible&&P.push(c,pe,Ge,z,st.z,xe,w)}}else ve.visible&&P.push(c,pe,ve,z,st.z,null,w)}}}const he=c.children;for(let Se=0,pe=he.length;Se<pe;Se++)Xn(he[Se],w,z,O)}function vi(c,w,z,O){const{opaque:B,transmissive:he,transparent:Se}=c;T.setupLightsView(z),et===!0&&K.setGlobalState(L.clippingPlanes,z),O&&me.viewport(j.copy(O)),B.length>0&&Cn(B,w,z),he.length>0&&Cn(he,w,z),Se.length>0&&Cn(Se,w,z),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Si(c,w,z,O){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[O.id]===void 0){const xe=ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[O.id]=new It(1,1,{generateMipmaps:!0,type:xe?Bt:yt,minFilter:Xt,samples:Math.max(4,Ze.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}const he=T.state.transmissionRenderTarget[O.id],Se=O.viewport||j;he.setSize(Se.z*L.transmissionResolutionScale,Se.w*L.transmissionResolutionScale);const pe=L.getRenderTarget(),ve=L.getActiveCubeFace(),Me=L.getActiveMipmapLevel();L.setRenderTarget(he),L.getClearColor(k),te=L.getClearAlpha(),te<1&&L.setClearColor(16777215,.5),L.clear(),Mt&&E.render(z);const Le=L.toneMapping;L.toneMapping=Ht;const Be=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),T.setupLightsView(O),et===!0&&K.setGlobalState(L.clippingPlanes,O),Cn(c,z,O),Pe.updateMultisampleRenderTarget(he),Pe.updateRenderTargetMipmap(he),ke.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let Ge=0,ct=w.length;Ge<ct;Ge++){const $e=w[Ge],{object:Ye,geometry:St,material:Ee,group:Tt}=$e;if(Ee.side===wt&&Ye.layers.test(O.layers)){const ze=Ee.side;Ee.side=Lt,Ee.needsUpdate=!0,xi(Ye,z,O,St,Ee,Tt),Ee.side=ze,Ee.needsUpdate=!0,xe=!0}}xe===!0&&(Pe.updateMultisampleRenderTarget(he),Pe.updateRenderTargetMipmap(he))}L.setRenderTarget(pe,ve,Me),L.setClearColor(k,te),Be!==void 0&&(O.viewport=Be),L.toneMapping=Le}function Cn(c,w,z){const O=w.isScene===!0?w.overrideMaterial:null;for(let B=0,he=c.length;B<he;B++){const Se=c[B],{object:pe,geometry:ve,group:Me}=Se;let Le=Se.material;Le.allowOverride===!0&&O!==null&&(Le=O),pe.layers.test(z.layers)&&xi(pe,w,z,ve,Le,Me)}}function xi(c,w,z,O,B,he){N!==null&&B.isNodeMaterial&&N.setObject(c,B),c.onBeforeRender(L,w,z,O,B,he),c.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,c.matrixWorld),c.normalMatrix.getNormalMatrix(c.modelViewMatrix),B.onBeforeRender(L,w,z,O,c,he),B.transparent===!0&&B.side===wt&&B.forceSinglePass===!1?(B.side=Lt,B.needsUpdate=!0,L.renderBufferDirect(z,w,O,B,c,he),B.side=Sn,B.needsUpdate=!0,L.renderBufferDirect(z,w,O,B,c,he),B.side=wt):L.renderBufferDirect(z,w,O,B,c,he),c.onAfterRender(L,w,z,O,B,he)}function Ei(c){let w=0;for(const z of c)z.texture!==null&&w++;return w}function dn(c,w,z){w.isScene!==!0&&(w=pt);const O=be.get(c),B=T.state.lights,he=T.state.shadowsArray,Se=B.state.version,pe=$.getParameters(c,B.state,he,w,z,T.state.lightProbeGridArray),ve=$.getProgramCacheKey(pe);let Me=O.programs;O.environment=c.isMeshStandardMaterial||c.isMeshLambertMaterial||c.isMeshPhongMaterial?w.environment:null,O.fog=w.fog;const Le=c.isMeshStandardMaterial||c.isMeshLambertMaterial&&!c.envMap||c.isMeshPhongMaterial&&!c.envMap;O.envMap=p.get(c.envMap||O.environment,Le),O.envMapRotation=O.environment!==null&&c.envMap===null?w.environmentRotation:c.envMapRotation,Me===void 0&&(c.addEventListener("dispose",We),Me=new Map,O.programs=Me,O.programVariants=new Map);let Be=Me.get(ve);if(Be!==void 0){if(O.currentProgram===Be&&O.lightsStateVersion===Se)return Ti(c,pe),Be}else pe.uniforms=$.getUniforms(c),N!==null&&c.isNodeMaterial&&N.build(c,z,pe),c.onBeforeCompile(pe,L),Be=$.acquireProgram(pe,ve),Me.set(ve,Be),O.uniforms=pe.uniforms;const xe=O.uniforms;return(!c.isShaderMaterial&&!c.isRawShaderMaterial||c.clipping===!0)&&(xe.clippingPlanes=K.uniform),Ti(c,pe),O.needsLights=br(c),O.lightsStateVersion=Se,O.needsLights&&(xe.ambientLightColor.value=B.state.ambient,xe.lightProbe.value=B.state.probe,xe.sunLights.value=B.state.sun,xe.sunLightShadows.value=B.state.sunShadow,xe.directionalLights.value=B.state.directional,xe.directionalLightShadows.value=B.state.directionalShadow,xe.spotLights.value=B.state.spot,xe.spotLightShadows.value=B.state.spotShadow,xe.rectAreaLights.value=B.state.rectArea,xe.ltc_1.value=B.state.rectAreaLTC1,xe.ltc_2.value=B.state.rectAreaLTC2,xe.pointLights.value=B.state.point,xe.pointLightShadows.value=B.state.pointShadow,xe.hemisphereLights.value=B.state.hemi,xe.sunShadowMatrix.value=B.state.sunShadowMatrix,xe.sunShadowCascade.value=B.state.sunShadowCascade,xe.directionalShadowMatrix.value=B.state.directionalShadowMatrix,xe.spotLightMatrix.value=B.state.spotLightMatrix,xe.spotLightMap.value=B.state.spotLightMap,xe.pointShadowMatrix.value=B.state.pointShadowMatrix),O.numLightProbeGrids=Ei(T.state.lightProbeGridArray),O.currentProgram=Be,O.uniformsList=null,Be}function Tr(c,w,z,O,B){const he=be.get(c),Se=he.currentProgram.id+","+O+","+B;let pe=he.programVariants.get(Se);return pe===void 0?(pe=dn(c,w,z),he.programVariants.set(Se,pe)):(he.currentProgram=pe,he.uniformsList=null,he.outputColorSpace=O,he.toneMapping=B),pe}function Mi(c){if(c.uniformsList===null){const w=c.currentProgram.getUniforms();c.uniformsList=Fn.seqWithValue(w.seq,c.uniforms)}return c.uniformsList}function Ti(c,w){const z=be.get(c);z.outputColorSpace=w.outputColorSpace,z.batching=w.batching,z.batchingColor=w.batchingColor,z.instancing=w.instancing,z.instancingColor=w.instancingColor,z.instancingMorph=w.instancingMorph,z.skinning=w.skinning,z.morphTargets=w.morphTargets,z.morphNormals=w.morphNormals,z.morphColors=w.morphColors,z.morphTargetsCount=w.morphTargetsCount,z.numClippingPlanes=w.numClippingPlanes,z.numIntersection=w.numClipIntersection,z.vertexAlphas=w.vertexAlphas,z.vertexTangents=w.vertexTangents,z.toneMapping=w.toneMapping}function Ar(c,w,z,O,B){w.isScene!==!0&&(w=pt),Pe.resetTextureUnits();const he=w.fog,Se=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?w.environment:null,pe=J===null?L.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:nt.workingColorSpace,ve=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Me=p.get(O.envMap||Se,ve),Le=O.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Be=!!z.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),xe=!!z.morphAttributes.position,Ge=!!z.morphAttributes.normal,ct=!!z.morphAttributes.color;let $e=Ht;O.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&($e=L.toneMapping);const Ye=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,St=Ye!==void 0?Ye.length:0,Ee=be.get(O),Tt=T.state.lights;if(et===!0&&(ot===!0||c!==Q)){const tt=c===Q&&O.id===X;K.setState(O,c,tt)}let ze=!1,$t=!1;O.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==Tt.state.version||B.isBatchedMesh&&Ee.batching===!1||!B.isBatchedMesh&&Ee.batching===!0||B.isBatchedMesh&&Ee.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&Ee.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&Ee.instancing===!1||!B.isInstancedMesh&&Ee.instancing===!0||B.isSkinnedMesh&&Ee.skinning===!1||!B.isSkinnedMesh&&Ee.skinning===!0||B.isInstancedMesh&&Ee.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ee.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ee.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ee.instancingMorph===!1&&B.morphTexture!==null||Ee.envMap!==Me||O.fog===!0&&Ee.fog!==he||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==K.numPlanes||Ee.numIntersection!==K.numIntersection)||Ee.vertexAlphas!==Le||Ee.vertexTangents!==Be||Ee.morphTargets!==xe||Ee.morphNormals!==Ge||Ee.morphColors!==ct||Ee.morphTargetsCount!==St||Ee.numLightProbeGrids!==Ei(T.state.lightProbeGridArray)?ze=!0:(Ee.outputColorSpace!==pe||Ee.toneMapping!==$e)&&($t=!0):(ze=!0,Ee.__version=O.version);let xt=Ee.currentProgram;(ze===!0||$t===!0)&&(xt=$t===!0?Tr(O,w,B,pe,$e):dn(O,w,B),N&&O.isNodeMaterial&&N.onUpdateProgram(O,xt,Ee));let wn=!1,Wt=!1,Qt=!1;const Ve=xt.getUniforms(),vt=Ee.uniforms;if(me.useProgram(xt.program)&&(wn=!0,Wt=!0,Qt=!0),O.id!==X&&(X=O.id,Wt=!0),wn||Q!==c){me.buffers.depth.getReversed()&&c.reversedDepth!==!0&&(c._reversedDepth=!0,c.updateProjectionMatrix()),Ve.setValue(D,"projectionMatrix",c.projectionMatrix),Ve.setValue(D,"viewMatrix",c.matrixWorldInverse);const mt=Ve.map.cameraPosition;mt!==void 0&&mt.setValue(D,At.setFromMatrixPosition(c.matrixWorld)),Ze.logarithmicDepthBuffer&&Ve.setValue(D,"logDepthBufFC",2/(Math.log(c.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Ve.setValue(D,"isOrthographic",c.isOrthographicCamera===!0),Q!==c&&(Q=c,Wt=!0,Qt=!0)}if(Ee.needsLights&&(Tt.state.sunShadowMap.length>0&&Ve.setValue(D,"sunShadowMap",Tt.state.sunShadowMap,Pe),Tt.state.directionalShadowMap.length>0&&Ve.setValue(D,"directionalShadowMap",Tt.state.directionalShadowMap,Pe),Tt.state.spotShadowMap.length>0&&Ve.setValue(D,"spotShadowMap",Tt.state.spotShadowMap,Pe),Tt.state.pointShadowMap.length>0&&Ve.setValue(D,"pointShadowMap",Tt.state.pointShadowMap,Pe)),B.isSkinnedMesh){Ve.setOptional(D,B,"bindMatrix"),Ve.setOptional(D,B,"bindMatrixInverse");const tt=B.skeleton;tt&&(tt.boneTexture===null&&tt.computeBoneTexture(),Ve.setValue(D,"boneTexture",tt.boneTexture,Pe))}B.isBatchedMesh&&(Ve.setOptional(D,B,"batchingTexture"),Ve.setValue(D,"batchingTexture",B._matricesTexture,Pe),Ve.setOptional(D,B,"batchingIdTexture"),Ve.setValue(D,"batchingIdTexture",B._indirectTexture,Pe),Ve.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&Ve.setValue(D,"batchingColorTexture",B._colorsTexture,Pe));const Ut=z.morphAttributes;if((Ut.position!==void 0||Ut.normal!==void 0||Ut.color!==void 0)&&Z.update(B,z,xt),(Wt||Ee.receiveShadow!==B.receiveShadow)&&(Ee.receiveShadow=B.receiveShadow,Ve.setValue(D,"receiveShadow",B.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&w.environment!==null&&(vt.envMapIntensity.value=w.environmentIntensity),vt.dfgLUT!==void 0&&(vt.dfgLUT.value=Yd()),Wt){if(Ve.setValue(D,"toneMappingExposure",L.toneMappingExposure),Ee.needsLights&&Rr(vt,Qt),he&&O.fog===!0&&oe.refreshFogUniforms(vt,he),oe.refreshMaterialUniforms(vt,O,re,ae,T.state.transmissionRenderTarget[c.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){const tt=S;let mt=0;for(const Gt of T.state.lightProbeGridArray)Gt.texture!==null&&(tt.textures[mt]=Gt.texture,tt.min[mt]=Gt.boundingBox.min,tt.max[mt]=Gt.boundingBox.max,tt.resolution[mt]=Gt.resolution,mt++);for(const Gt in tt)tt[Gt].length=mt;vt.probesSH.value=tt.textures,vt.probesMin.value=tt.min,vt.probesMax.value=tt.max,vt.probesResolution.value=tt.resolution}Fn.upload(D,Mi(Ee),vt,Pe)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Fn.upload(D,Mi(Ee),vt,Pe),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Ve.setValue(D,"center",B.center),Ve.setValue(D,"modelViewMatrix",B.modelViewMatrix),Ve.setValue(D,"normalMatrix",B.normalMatrix),Ve.setValue(D,"modelMatrix",B.matrixWorld),O.uniformsGroups!==void 0){const tt=O.uniformsGroups;for(let mt=0,Gt=tt.length;mt<Gt;mt++){const Ri=tt[mt];Re.update(Ri,xt),Re.bind(Ri,xt)}}return xt}function Rr(c,w){c.ambientLightColor.needsUpdate=w,c.lightProbe.needsUpdate=w,c.sunLights.needsUpdate=w,c.sunLightShadows.needsUpdate=w,c.directionalLights.needsUpdate=w,c.directionalLightShadows.needsUpdate=w,c.pointLights.needsUpdate=w,c.pointLightShadows.needsUpdate=w,c.spotLights.needsUpdate=w,c.spotLightShadows.needsUpdate=w,c.rectAreaLights.needsUpdate=w,c.hemisphereLights.needsUpdate=w}function br(c){return c.isMeshLambertMaterial||c.isMeshToonMaterial||c.isMeshPhongMaterial||c.isMeshStandardMaterial||c.isShadowMaterial||c.isShaderMaterial&&c.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(c,w,z){const O=be.get(c);O.__autoAllocateDepthBuffer=c.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),be.get(c.texture).__webglTexture=w,be.get(c.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:z,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(c,w){const z=be.get(c);z.__webglFramebuffer=w,z.__useDefaultFramebuffer=w===void 0},this.setRenderTarget=function(c,w=0,z=0){J=c,H=w,q=z;let O=null,B=!1,he=!1;if(c){const pe=be.get(c);if(pe.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(D.FRAMEBUFFER,pe.__webglFramebuffer),j.copy(c.viewport),ee.copy(c.scissor),Ae=c.scissorTest,me.viewport(j),me.scissor(ee),me.setScissorTest(Ae),X=-1;return}else if(pe.__webglFramebuffer===void 0)Pe.setupRenderTarget(c);else if(pe.__hasExternalTextures)Pe.rebindTextures(c,be.get(c.texture).__webglTexture,be.get(c.depthTexture).__webglTexture);else if(c.depthBuffer){const Le=c.depthTexture;if(pe.__boundDepthTexture!==Le){if(Le!==null&&be.has(Le)&&(c.width!==Le.image.width||c.height!==Le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(c)}}const ve=c.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(he=!0);const Me=be.get(c).__webglFramebuffer;c.isWebGLCubeRenderTarget?(Array.isArray(Me[w])?O=Me[w][z]:O=Me[w],B=!0):c.samples>0&&Pe.useMultisampledRTT(c)===!1?O=be.get(c).__webglMultisampledFramebuffer:Array.isArray(Me)?O=Me[z]:O=Me,j.copy(c.viewport),ee.copy(c.scissor),Ae=c.scissorTest}else j.copy(Te).multiplyScalar(re).floor(),ee.copy(Oe).multiplyScalar(re).floor(),Ae=Fe;if(z!==0&&(O=F),me.bindFramebuffer(D.FRAMEBUFFER,O)&&me.drawBuffers(c,O),me.viewport(j),me.scissor(ee),me.setScissorTest(Ae),B){const pe=be.get(c.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+w,pe.__webglTexture,z)}else if(he){const pe=w;for(let ve=0;ve<c.textures.length;ve++){const Me=be.get(c.textures[ve]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+ve,Me.__webglTexture,z,pe)}}else if(c!==null&&z!==0){const pe=be.get(c.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,pe.__webglTexture,z)}X=-1};function Ai(c){const w=be.get(c);return(w.__readFormat!==c.format||w.__readType!==c.type)&&(w.__readFormat=c.format,w.__readType=c.type,w.__formatReadable=Ze.textureFormatReadable(c.format),w.__typeReadable=Ze.textureTypeReadable(c.type)),w}this.readRenderTargetPixels=function(c,w,z,O,B,he,Se,pe=0){if(!(c&&c.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=be.get(c).__webglFramebuffer;if(c.isWebGLCubeRenderTarget&&Se!==void 0&&(ve=ve[Se],Array.isArray(ve)&&(ve=ve[0])),ve){me.bindFramebuffer(D.FRAMEBUFFER,ve);try{const Me=c.textures[pe],Le=Me.format,Be=Me.type;c.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+pe);const xe=Ai(Me);if(xe.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xe.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}w>=0&&w<=c.width-O&&z>=0&&z<=c.height-B&&D.readPixels(w,z,O,B,ce.convert(Le),ce.convert(Be),he)}finally{const Me=J!==null?be.get(J).__webglFramebuffer:null;me.bindFramebuffer(D.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(c,w,z,O,B,he,Se,pe=0){if(!(c&&c.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=be.get(c).__webglFramebuffer;if(c.isWebGLCubeRenderTarget&&Se!==void 0&&(ve=ve[Se],Array.isArray(ve)&&(ve=ve[0])),ve)if(w>=0&&w<=c.width-O&&z>=0&&z<=c.height-B){me.bindFramebuffer(D.FRAMEBUFFER,ve);const Me=c.textures[pe],Le=Me.format,Be=Me.type;c.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+pe);const xe=Ai(Me);if(xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ge=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ge),D.bufferData(D.PIXEL_PACK_BUFFER,he.byteLength,D.STREAM_READ),D.readPixels(w,z,O,B,ce.convert(Le),ce.convert(Be),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);const ct=J!==null?be.get(J).__webglFramebuffer:null;me.bindFramebuffer(D.FRAMEBUFFER,ct);const $e=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Dr(D,$e,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ge),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,he),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Ge),D.deleteSync($e),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(c,w=null,z=0){const O=Math.pow(2,-z),B=Math.floor(c.image.width*O),he=Math.floor(c.image.height*O),Se=w!==null?w.x:0,pe=w!==null?w.y:0;Pe.setTexture2D(c,0),D.copyTexSubImage2D(D.TEXTURE_2D,z,0,0,Se,pe,B,he),me.unbindTexture()},this.copyTextureToTexture=function(c,w,z=null,O=null,B=0,he=0){let Se,pe,ve,Me,Le,Be,xe,Ge,ct;const $e=c.isCompressedTexture?c.mipmaps[he]:c.image;if(z!==null)Se=z.max.x-z.min.x,pe=z.max.y-z.min.y,ve=z.isBox3?z.max.z-z.min.z:1,Me=z.min.x,Le=z.min.y,Be=z.isBox3?z.min.z:0;else{const Ve=Math.pow(2,-B);Se=Math.floor($e.width*Ve),pe=Math.floor($e.height*Ve),c.isDataArrayTexture?ve=$e.depth:c.isData3DTexture?ve=Math.floor($e.depth*Ve):ve=1,Me=0,Le=0,Be=0}O!==null?(xe=O.x,Ge=O.y,ct=O.z):(xe=0,Ge=0,ct=0);const Ye=ce.convert(w.format),St=ce.convert(w.type);let Ee;w.isData3DTexture?(Pe.setTexture3D(w,0),Ee=D.TEXTURE_3D):w.isDataArrayTexture||w.isCompressedArrayTexture?(Pe.setTexture2DArray(w,0),Ee=D.TEXTURE_2D_ARRAY):(Pe.setTexture2D(w,0),Ee=D.TEXTURE_2D),me.activeTexture(D.TEXTURE0),me.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,w.flipY),me.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),me.pixelStorei(D.UNPACK_ALIGNMENT,w.unpackAlignment);const Tt=me.getParameter(D.UNPACK_ROW_LENGTH),ze=me.getParameter(D.UNPACK_IMAGE_HEIGHT),$t=me.getParameter(D.UNPACK_SKIP_PIXELS),xt=me.getParameter(D.UNPACK_SKIP_ROWS),wn=me.getParameter(D.UNPACK_SKIP_IMAGES);me.pixelStorei(D.UNPACK_ROW_LENGTH,$e.width),me.pixelStorei(D.UNPACK_IMAGE_HEIGHT,$e.height),me.pixelStorei(D.UNPACK_SKIP_PIXELS,Me),me.pixelStorei(D.UNPACK_SKIP_ROWS,Le),me.pixelStorei(D.UNPACK_SKIP_IMAGES,Be);const Wt=c.isDataArrayTexture||c.isData3DTexture,Qt=w.isDataArrayTexture||w.isData3DTexture;if(c.isDepthTexture){const Ve=be.get(c),vt=be.get(w),Ut=be.get(Ve.__renderTarget),tt=be.get(vt.__renderTarget);me.bindFramebuffer(D.READ_FRAMEBUFFER,Ut.__webglFramebuffer),me.bindFramebuffer(D.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let mt=0;mt<ve;mt++)Wt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,be.get(c).__webglTexture,B,Be+mt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,be.get(w).__webglTexture,he,ct+mt)),D.blitFramebuffer(Me,Le,Me+Se,Le+pe,xe,Ge,xe+Se,Ge+pe,D.DEPTH_BUFFER_BIT,D.NEAREST);me.bindFramebuffer(D.READ_FRAMEBUFFER,null),me.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(B!==0||c.isRenderTargetTexture||be.has(c)){const Ve=be.get(c),vt=be.get(w);me.bindFramebuffer(D.READ_FRAMEBUFFER,A),me.bindFramebuffer(D.DRAW_FRAMEBUFFER,V);for(let Ut=0;Ut<ve;Ut++)Wt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ve.__webglTexture,B,Be+Ut):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ve.__webglTexture,B),Qt?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.__webglTexture,he,ct+Ut):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,vt.__webglTexture,he),B!==0?D.blitFramebuffer(Me,Le,Me+Se,Le+pe,xe,Ge,xe+Se,Ge+pe,D.COLOR_BUFFER_BIT,D.NEAREST):Qt?D.copyTexSubImage3D(Ee,he,xe,Ge,ct+Ut,Me,Le,Se,pe):D.copyTexSubImage2D(Ee,he,xe,Ge,Me,Le,Se,pe);me.bindFramebuffer(D.READ_FRAMEBUFFER,null),me.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Qt?c.isDataTexture||c.isData3DTexture?D.texSubImage3D(Ee,he,xe,Ge,ct,Se,pe,ve,Ye,St,$e.data):w.isCompressedArrayTexture?D.compressedTexSubImage3D(Ee,he,xe,Ge,ct,Se,pe,ve,Ye,$e.data):D.texSubImage3D(Ee,he,xe,Ge,ct,Se,pe,ve,Ye,St,$e):c.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,he,xe,Ge,Se,pe,Ye,St,$e.data):c.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,he,xe,Ge,$e.width,$e.height,Ye,$e.data):D.texSubImage2D(D.TEXTURE_2D,he,xe,Ge,Se,pe,Ye,St,$e);me.pixelStorei(D.UNPACK_ROW_LENGTH,Tt),me.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ze),me.pixelStorei(D.UNPACK_SKIP_PIXELS,$t),me.pixelStorei(D.UNPACK_SKIP_ROWS,xt),me.pixelStorei(D.UNPACK_SKIP_IMAGES,wn),he===0&&w.generateMipmaps===!0&&w.mipmapsAutoUpdate===!0&&D.generateMipmap(Ee),me.unbindTexture()},this.initRenderTarget=function(c){be.get(c).__webglFramebuffer===void 0&&Pe.setupRenderTarget(c)},this.initTexture=function(c){c.isCubeTexture?Pe.setTextureCube(c,0):c.isData3DTexture?Pe.setTexture3D(c,0):c.isDataArrayTexture||c.isCompressedArrayTexture?Pe.setTexture2DArray(c,0):Pe.setTexture2D(c,0),me.unbindTexture()},this.resetState=function(){H=0,q=0,J=null,me.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(n),t.unpackColorSpace=nt._getUnpackColorSpace()}}const On=`
varying vec3 N, P, V;
varying vec2 st;
void main(){
  st=uv;
  vec4 p = vec4(position,1.);
  vec3 n = normal;
  #ifdef USE_INSTANCING
    p=instanceMatrix*p;
    n=mat3(instanceMatrix)*n;
  #endif
  P=p.xyz;
  N=normalize(normalMatrix*n);
  vec4 view=modelViewMatrix*p;
  V=-view.xyz;
  gl_Position=projectionMatrix*view;
}`,Zd=`
varying vec3 N,P,V;
uniform float gain,copper;
float boxLight(vec3 r, vec3 d, float k) {
  return pow(max(0.,dot(r,normalize(d))),k);
}
void main(){
  vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
  vec3 v=normalize(V);
  float a=atan(P.y,P.x);
  float r=length(P.xy);
  vec3 h=reflect(-v,n);
  float f=pow(1.-abs(dot(v,n)),3.);
  vec3 c=vec3(.018,.021,.028);
  vec3 cold=vec3(.86,.91,1.);
  vec3 warm=vec3(1.,.165,.028);
  float sun=boxLight(h,vec3(-.7,1.,.4),7.)+boxLight(h,vec3(-1.,.2,-.6),22.)*2.;
  float strip=exp(-abs(h.x+.32*h.y+.05)*13.)*smoothstep(-.2,.7,h.y);
  float curve=cos(a*2.-.95)+.3*cos(5.*a+.65)+.2*sin(9.*a);
  float grazing=pow(max(0.,sin(a-.48)),6.)+.55*pow(max(0.,sin(a+2.6)),9.);
  c+=cold*(.65*sun+strip*1.6+.13*max(0.,n.y)+.27*grazing+.12*abs(curve));
  c+=cold*(.55*boxLight(h,vec3(1.,-.64,.3),17.)+.38*f);
  c+=warm*(boxLight(h,vec3(.7,-.45,-.5),12.)*.95+.18*pow(max(0.,cos(a+.73)),7.));
  float brush=fract(sin(floor(r*680.+P.z*538.))*357.474);
  float noise=fract(sin(dot(gl_FragCoord.xy,vec2(13.594,7.548)))*8754.346);
  c*=mix(vec3(1.),vec3(1.38,.35,.095),copper)*gain*(.83+.18*brush+.16*noise);
  gl_FragColor=vec4(c,1.);
}`,$d=`
varying vec3 P,V;
varying vec2 st;
uniform float charge;
void main(){
  float a=atan(P.y,P.x);
  float r=length(P.xy);
  float rim=pow(max(0.,cos(a-1.83)),5.);
  float copper=pow(max(0.,cos(a+.73)),4.);
  float leading=min(st.y*mix(.22,1.,st.x),st.x);
  float edge=1.-smoothstep(0.,.011,leading);
  float stripe=1.-smoothstep(.001,.003,abs(leading-.024));
  float dust=fract(sin(dot(gl_FragCoord.xy,vec2(25.13,9.64)))*3983.);
  float grain=fract(sin(floor(st.y*520.))*3289.);
  vec3 steel=vec3(.52,.66,.88), fire=vec3(1.,.115,.009);
  vec3 c=steel*(.018+.084*rim+.138*exp(-leading*8.));
  c*=.79+.14*grain+.12*dust;
  c+=steel*(.04+.28*rim)*(edge+.26*stripe);
  c+=fire*copper*(.023+.24*exp(-leading*12.));
  c+=fire*charge*(edge*.48+stripe*.13+.44*exp(-st.x*8.));
  float etch=step(.923,fract(st.x*52.))*smoothstep(.46,.49,st.x)*(1.-smoothstep(.12,.14,st.y));
  c+=steel*etch*(.06+charge*.1);
  gl_FragColor=vec4(c,1.);
}`;function Qd(e,n){const t=new zt,i=[],r=[],a=[],f=e?12:24,u=e?6:12,R=1.24,x=12;for(let h=0;h<=f;h++){const b=h/f,d=.25+1.08*b;for(let l=0;l<=u;l++){const g=l/u,y=(1.28-d)*.65+.86*g;if(i.push(d*Math.cos(y)-R,d*Math.sin(y),.25-.032*g),r.push(b,g),h<f&&l<u){const S=h*(u+1)+l,P=S+u+1;a.push(S,P,S+1,S+1,P,P+1)}}}t.setAttribute("position",new Mn(i,3)),t.setAttribute("uv",new Mn(r,2)),t.setIndex(a),t.computeVertexNormals();const M=new Rn(t,new rt({vertexShader:On,fragmentShader:$d,side:wt,uniforms:{charge:n}}),x),C=new Vn;let m=-1;function _(h){if(m!==h){m=h;for(let b=0;b<x;b++){const d=b*Math.PI*2/x;C.position.set(R*Math.cos(d),R*Math.sin(d),0),C.rotation.z=d-.82*h,C.updateMatrix(),M.setMatrixAt(b,C.matrix)}M.instanceMatrix.needsUpdate=!0}}return _(0),{leaf:M,setOpening:_}}const Jd=`
varying vec3 N,P,V;
uniform float time,charge,opening;
float line(float r,float at,float s){return exp(-abs(r-at)/s);}
void main(){
  vec2 p=P.xy;
  float r=length(p);
  float a=atan(p.y,p.x);
  float q=sin(a-.7+.09*sin(time*.45)+opening*.38);
  vec3 ember=vec3(1.,.13,.013),ice=vec3(.57,.72,1.);
  vec3 c=vec3(.003,.006,.014)+ice*.025*pow(.5+.5*q,3.);
  c+=ice*(line(r,.68,.007)+line(r,.46,.014)+line(r,.98,.014))*(.2+.22*q);
  c+=ember*(.14*line(r,.53,.065)+.75*line(r,.56,.008)+2.5*line(r,1.025,.012))*(.7-.5*q);
  vec2 g=p+vec2(.014,-.014)*sin(time*.6);
  float d=length(g);
  c+=ember*(.57*exp(-d*5.)+.72*line(d,.242,.029)+1.4*line(d,.26,.008));
  c+=ice*(.44+.43*q)*line(d,.36,.009);
  c+=vec3(1.,.49,.22)*line(d,.235,.005);
  c+=vec3(1.,.24,.06)*pow(max(0.,1.-d*4.),4.)*.24;
  for(int i=0;i<3;i++){
    vec2 l=vec2(-.4,.51)*(1.+float(i)*.27)+normalize(V).xy*.14+vec2(.09*sin(time*.6),.04*cos(time*.46));
    vec2 b=p-l;
    float u=length(vec2(b.x*.8-b.y*.6,(b.x*.6+b.y*.8)*.35));
    c+=ice*(.35+.3*float(i))*exp(-u*u*200.);
  }
  c+=ember*pow(max(0.,-q),12.)*.38*line(r,.87,.11);
  c+=vec3(1.,.42,.12)*charge*(2.4*line(r,.24+.81*opening,.024)+.62*exp(-abs(p.y)*92.-abs(p.x)*2.));
  float clear=1.-smoothstep(.03,.57,opening);
  float alpha=mix(.93,.47,smoothstep(.205,.37,r));
  gl_FragColor=vec4(c,alpha*clear);
}`;function jd(e){const n=e?1024:2048,t=document.createElement("canvas");t.width=t.height=n;const i=t.getContext("2d");i.scale(n/1e3,n/1e3),i.translate(500,500);for(let a=0;a<240;a++)i.fillStyle=a%30===0?"#ff602d":a%5===0?"#e7e5df":"#8d939f",i.fillRect(-.85,-454,a%30===0?4:1.7,a%5===0?16:7),i.rotate(Math.PI/120);i.textAlign="center",i.font="bold 17px monospace";for(const a of["P A R A L L A X","F / 1 . 8","R V N   O P T I C S","5 0   M M"]){i.save(),i.rotate(-a.length*.019);for(const f of a)i.fillStyle="#dededb",i.fillText(f,0,-398),i.rotate(.038);i.restore(),i.rotate(Math.PI/2)}const r=new sr(t);return r.colorSpace=di,r.anisotropy=4,r}function eu(e){const n=new _t,t=new _t,i=new _t,r=new _t,a=new _t,f=new _t,u=new _t,R=new _t,x=new _t;n.add(t,i,r,a,f,u,R,x);const M={value:0},C={value:0},m=Qd(e,M);R.add(m.leaf);const _=e?96:192,h=(ee,Ae=0)=>new rt({vertexShader:On,fragmentShader:Zd,side:wt,uniforms:{gain:{value:ee},copper:{value:Ae}}}),b=h(.63),d=h(.093),l=h(.028),g=h(1.45),y=h(1.32,1),S=new gn({color:new qe(3.2,.25,.021)}),P=new _t;n.add(P);const T=F(new ei(.77,.038,8,_),g,P),s=F(new ei(.62,.026,8,_),y,T),v=F(new ei(.48,.017,8,_),S,s),G=F(new vn(.35),g,v),L=F(new vn(.28,1),S,v),U=new vn(.055,1);for(const ee of[-1,1])F(U,S,T).position.x=.77*ee,F(U,S,s).position.y=.62*ee;let N=i;function F(ee,Ae,k=N){const te=new Pt(ee,Ae);return k.add(te),te}function A(ee,Ae){const k=new Yo(ee.map(([te,fe])=>new gt(te,fe)),_);return k.rotateX(Math.PI/2),F(k,Ae)}function V(ee,Ae,k,te,fe,ae=.014){const re=ee,we=Ae;ae=Math.min(ae,we*.38,te*.4),A([[re-we,k-te],[re-we,k-ae],[re-we+ae,k],[re-ae,k],[re,k-ae],[re,k-te],[re-we,k-te]],fe)}function H(ee,Ae,k,te,fe,ae,re,we=N){const it=new Rn(new ln(te,fe,ae),re,k),Te=new Vn;for(let Oe=0;Oe<k;Oe++){const Fe=Oe/k*Math.PI*2;Te.position.set(ee*Math.cos(Fe),ee*Math.sin(Fe),Ae),Te.rotation.z=Fe,Te.updateMatrix(),it.setMatrixAt(Oe,Te.matrix)}return we.add(it),it}V(1.74,.65,-.54,.48,d,.08),V(1.8,.22,-.62,.21,b,.045),V(1.82,.15,-.59,.04,S),V(1.18,.046,-.5,.16,y),H(1.75,-.825,48,.06,.042,.205,b),N=t,V(1.98,.86,.37,.93,l,.05),N=r,V(2.01,.15,-.32,.19,b,.04),H(2.012,-.412,e?90:180,.05,.024,.144,d),V(2.01,.14,-.207,.085,y),V(2.023,.085,-.14,.043,S),N=t,V(2.04,.16,.28,.39,d,.022),H(2.04,.093,e?128:256,.048,.03,.32,b),N=a,V(2.026,.22,.41,.13,b,.024),V(2.018,.07,.45,.06,g),V(1.937,.07,.502,.15,l),V(1.875,.04,.5,.148,y),V(1.85,.02,.507,.04,S),H(1.995,.444,24,.045,.085,.023,d),H(1.995,.458,24,.012,.046,.01,S),N=f,V(1.812,.332,.505,.16,d,.028),V(1.49,.045,.512,.15,g),N=u,V(1.433,.1,.51,.22,l),V(1.33,.038,.482,.19,y),V(1.29,.17,.442,.34,d,.042);for(let ee=0;ee<6;ee++)V(1.29-ee*.028,.022,.458-ee*.016,.04,b,.008);V(1.124,.045,.343,.2,S),V(1.082,.04,.324,.22,l),N=f,H(1.62,.504,12,.052,.052,.024,g);const q=F(new or(1.495,1.805,_),new gn({map:jd(e),transparent:!0,depthWrite:!1})),J=q.geometry.attributes.uv;for(let ee=0;ee<J.count;ee++)J.setXY(ee,.5+(J.getX(ee)-.5)*.931,.5+(J.getY(ee)-.5)*.931);q.position.z=.515,H(1.939,.5,12,.071,.132,1,b,x),H(1.98,.5,12,.014,.039,.88,S,x),H(1.612,.25,24,.107,.075,.5,y,x),x.position.z=.301;const X=F(new qo(1.062,_),new rt({vertexShader:On,fragmentShader:Jd,transparent:!0,depthWrite:!1,uniforms:{time:{value:0},charge:M,opening:C}}),n);X.position.z=.29;const Q=F(new cn(5.5,5.5),new rt({vertexShader:On,transparent:!0,blending:Vt,depthWrite:!1,uniforms:{charge:M},fragmentShader:`varying vec3 P;uniform float charge;
    void main(){
      float r=length(P.xy);
      if(r<1.)discard;
      float a=exp(-abs(r-1.837)*18.)*(.25+.21*charge);
      a+=exp(-abs(r-1.1)*12.)*(.22+charge*.3);
      gl_FragColor=vec4(1.,.09,.008,a);
    }`}),a);Q.position.z=.53;const j=An.smoothstep;return{group:n,update(ee,Ae,k,te=0,fe=0){const ae=j(te,.02,.67),re=j(te,.2,.93),we=j(te,.14,.89),Te=.08+.92*(j(te,.04,.33)*(1-j(te,.47,.94)))+fe*.27+k*.12;M.value=Te,C.value=re;const Oe=j(te,.37,.69)*(1-j(te,.78,.97));P.visible=Oe>.001,P.position.z=.06+Oe*.52,P.scale.setScalar(Oe),T.rotation.set(.78*Math.sin(ee*1.25),.68,ee*.58+te*4),s.rotation.x=ee*1.3+te*5,v.rotation.y=ee*1.74,G.rotation.set(ee*.4,ee,-ee*.54),L.scale.setScalar(1.13+.09*Math.sin(ee*3.4)),S.color.setRGB(3.2+Te*3,.25+Te*.36,.021+Te*.07),m.setOpening(re),m.leaf.visible=re<.99,R.rotation.z=ee*.033+ae*.75+re*.84,X.visible=re<.57,X.material.uniforms.time.value=ee,t.rotation.z=-.24+ee*.025+ae*.62,i.rotation.z=ee*.09-2.2*ae,i.position.z=-1.04*ae,r.rotation.z=-ee*.073+2.7*ae,r.position.z=-.51*ae,u.rotation.z=.17*ee-2.8*re,f.rotation.z=-.24+ee*.025-1.43*ae+k*.18,f.position.z=.355*ae,a.rotation.z=.061*ee+ae*1.45+re*.65,a.position.z=.74*ae,x.rotation.z=a.rotation.z,x.scale.z=Math.max(.001,.74*ae),x.visible=ae>.015;const Fe=Ae*(1-we);n.rotation.y=(-.59+.06*Math.sin(ee*.38)+k*.09-.22*Math.sin(ae*Math.PI))*Fe,n.rotation.x=(-.31+.048*Math.cos(ee*.32)+ae*.38)*Fe,n.rotation.z=.14*(1-we)}}}const hn=new Ie;function Dt(e,n,t,i,r,a){const f=2*Math.PI*r/4,u=Math.max(a-2*r,0),R=Math.PI/4;hn.copy(n),hn[i]=0,hn.normalize();const x=.5*f/(f+u),M=1-hn.angleTo(e)/R;return Math.sign(hn[t])===1?M*x:u/(f+u)+x+x*(1-M)}class hi extends ln{constructor(n=1,t=1,i=1,r=2,a=.1){const f=r*2+1;if(a=Math.min(n/2,t/2,i/2,a),super(1,1,1,f,f,f),this.type="RoundedBoxGeometry",this.parameters={width:n,height:t,depth:i,segments:r,radius:a},f===1)return;const u=this.toNonIndexed();this.index=null,this.attributes.position=u.attributes.position,this.attributes.normal=u.attributes.normal,this.attributes.uv=u.attributes.uv;const R=new Ie,x=new Ie,M=new Ie(n,t,i).divideScalar(2).subScalar(a),C=this.attributes.position.array,m=this.attributes.normal.array,_=this.attributes.uv.array,h=C.length/6,b=new Ie,d=.5/f;for(let l=0,g=0;l<C.length;l+=3,g+=2)switch(R.fromArray(C,l),x.copy(R),x.x-=Math.sign(x.x)*d,x.y-=Math.sign(x.y)*d,x.z-=Math.sign(x.z)*d,x.normalize(),C[l+0]=M.x*Math.sign(R.x)+x.x*a,C[l+1]=M.y*Math.sign(R.y)+x.y*a,C[l+2]=M.z*Math.sign(R.z)+x.z*a,m[l+0]=x.x,m[l+1]=x.y,m[l+2]=x.z,Math.floor(l/h)){case 0:b.set(1,0,0),_[g+0]=Dt(b,x,"z","y",a,i),_[g+1]=1-Dt(b,x,"y","z",a,t);break;case 1:b.set(-1,0,0),_[g+0]=1-Dt(b,x,"z","y",a,i),_[g+1]=1-Dt(b,x,"y","z",a,t);break;case 2:b.set(0,1,0),_[g+0]=1-Dt(b,x,"x","z",a,n),_[g+1]=Dt(b,x,"z","x",a,i);break;case 3:b.set(0,-1,0),_[g+0]=1-Dt(b,x,"x","z",a,n),_[g+1]=1-Dt(b,x,"z","x",a,i);break;case 4:b.set(0,0,1),_[g+0]=1-Dt(b,x,"x","y",a,n),_[g+1]=1-Dt(b,x,"y","x",a,t);break;case 5:b.set(0,0,-1),_[g+0]=Dt(b,x,"x","y",a,n),_[g+1]=1-Dt(b,x,"y","x",a,t);break}}static fromJSON(n){return new hi(n.width,n.height,n.depth,n.segments,n.radius)}}function tu(e,n=!1){const t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),a={},f={},u=e[0].morphTargetsRelative,R=new zt;R.morphTargetsRelative=u;let x=0;for(let M=0;M<e.length;++M){const C=e[M];let m=0,_=0;if(t!==(C.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+M+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in C.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+M+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;a[h]===void 0&&(a[h]=[]),a[h].push(C.attributes[h]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+M+". Make sure all geometries have the same number of attributes."),null;if(u!==C.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+M+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in C.morphAttributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+M+".  .morphAttributes must be consistent throughout all geometries."),null;if(C.morphAttributes[h].length!==e[0].morphAttributes[h].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+M+'. All geometries must have the same number of morph targets for the "'+h+'" morph attribute.'),null;f[h]===void 0&&(f[h]=[]),f[h].push(C.morphAttributes[h]),_++}if(_!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+M+". Make sure all geometries have the same number of morph attributes."),null;if(n){let h;if(t)h=C.index.count;else if(C.attributes.position!==void 0)h=C.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+M+". The geometry must have either an index or a position attribute"),null;R.addGroup(x,h,M),x+=h}}if(t){let M=0;const C=[];for(let m=0;m<e.length;++m){const _=e[m].index;for(let h=0;h<_.count;++h)C.push(_.getX(h)+M);M+=e[m].attributes.position.count}R.setIndex(C)}for(const M in a){const C=ya(a[M]);if(!C)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+M+" attribute."),null;R.setAttribute(M,C)}for(const M in f){const C=f[M][0].length;if(C!==0){R.morphAttributes=R.morphAttributes||{},R.morphAttributes[M]=[];for(let m=0;m<C;++m){const _=[];for(let b=0;b<f[M].length;++b)_.push(f[M][b][m]);const h=ya(_);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+M+" morphAttribute."),null;R.morphAttributes[M].push(h)}}}return R}function ya(e){let n,t,i,r=-1,a=0;for(let x=0;x<e.length;++x){const M=e[x];if(n===void 0&&(n=M.array.constructor),n!==M.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=M.itemSize),t!==M.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=M.normalized),i!==M.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=M.gpuType),r!==M.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=M.count*t}const f=new n(a),u=new Kt(f,t,i);let R=0;for(let x=0;x<e.length;++x){const M=e[x];if(M.isInterleavedBufferAttribute){const C=R/t;for(let m=0,_=M.count;m<_;m++)for(let h=0;h<t;h++){const b=M.getComponent(m,h);u.setComponent(m+C,h,b)}}else f.set(M.array,R);R+=M.count*t}return r!==void 0&&(u.gpuType=r),u}function Jt(e){const n=new Map;for(const t of e.children)!t.isMesh||t.material.isShaderMaterial||(n.has(t.material)||n.set(t.material,[]),n.get(t.material).push(t));for(const[t,i]of n){if(i.length<2)continue;const r=i.map(a=>{a.updateMatrix();const f=a.geometry.index?a.geometry.toNonIndexed():a.geometry;return f.applyMatrix4(a.matrix),e.remove(a),f});e.add(new Pt(tu(r),t)),r.forEach(a=>a.dispose())}}function nu(e){const n=new _t,t=(G,L=.22,U=.29)=>new lr({color:G,metalness:L,roughness:U}),i=t(16054271),r=t(1053470,.18,.55),a=t(16732936,.25),f=t(6516355,.64),u=t(2502466,.48),R=new gn({color:new qe(.055,2.4,4.2)}),x=new gn({color:new qe(4,.25,.03)}),M=e?20:36;function C(G,L,U,N,F){return G.add(L),L.position.set(U,N,F),L}const m=(G,L,U,N)=>C(G,new _t,L,U,N),_=(G,L,U,N,F,A)=>C(G,new Pt(L,U),N,F,A),h=(G,L,U,N,F,A,V,H,q)=>_(G,new hi(A,V,H,e?2:4,q),L,U,N,F),b=(G,L,U,N,F,A)=>_(G,new Ko(A,M,M/2),L,U,N,F),d=(G,L,U,N,F,A,V)=>_(G,new da(A,A,V,M),L,U,N,F),l=m(n,0,.7,0),g=m(n,0,-.55,0);h(l,i,0,0,0,2.16,1.58,1.56,.64),h(l,f,0,.008,.155,2.14,1.46,1.31,.58),h(l,r,0,.008,.24,2.11,1.415,1.34,.575);const y=new rt({uniforms:{time:{value:0},lookX:{value:0},lookY:{value:0},boost:{value:0}},vertexShader:`
      varying vec3 normalV,viewV;
      varying vec2 coord;
      void main(){
        coord=position.xy;
        normalV=normalMatrix*normal;
        vec4 mv=modelViewMatrix*vec4(position,1.);
        viewV=-mv.xyz;
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      varying vec3 normalV,viewV;
      varying vec2 coord;
      uniform float time,lookX,lookY,boost;
      void main(){
        vec3 n=normalize(normalV), v=normalize(viewV);
        vec3 r=reflect(-v,n);
        float edge=pow(1.-abs(dot(n,v)),2.);
        vec3 c=vec3(.002,.006,.014)+edge*vec3(.085,.17,.27);
        c+=vec3(.18,.26,.4)*smoothstep(.54,.91,r.y)*(.74+.26*r.x);
        c+=vec3(.34,.55,.8)*exp(-abs(r.x+.7+r.y*.32)*27.)*smoothstep(.05,.65,r.y);
        c+=vec3(.4,.08,.01)*pow(max(0.,dot(r,normalize(vec3(.8,-.4,.15)))),13.);
        float blink=smoothstep(.02,.14,abs(mod(time,4.3)-2.15));
        vec2 p=coord-vec2(lookX*.13,.018+lookY*.08);
        p.x=abs(p.x)-.36;
        float eye=length(vec2(p.x,max(0.,abs(p.y)-.107*blink)))-.097;
        eye=max(eye,abs(p.y)-(.014+.21*blink));
        float smile=length(vec2(max(0.,abs(p.x)-.103),p.y-.055+3.3*p.x*p.x))-.041;
        float d=mix(eye,smile,boost);
        float led=1.-smoothstep(-.008,.008,d);
        vec3 light=mix(vec3(.055,1.76,3.8),vec3(3.8,.47,.02),boost);
        c+=light*(led*(.9+.1*sin(coord.y*235.))+.18*exp(-abs(d)*13.));
        gl_FragColor=vec4(c,1.);
      }`});h(l,y,0,.01,.419,1.99,1.285,1.24,.54);for(const G of[-1,1]){for(const[L,U,N,F]of[[1.03,.44,.17,u],[1.13,.37,.11,a],[1.19,.306,.06,r],[1.23,.225,.04,i],[1.26,.105,.04,f]])d(l,F,G*L,0,-.045,U,N).rotation.z=Math.PI/2;for(let L=0;L<3;L++)h(l,r,G*.3,.795,-.21+L*.09,.26,.018,.036,.009);h(l,a,G*.72,-.592,.498,.175,.057,.09,.024)}const S=m(l,.78,.49,-.27);d(S,u,0,.21,0,.031,.5),d(S,f,0,.045,0,.079,.23),b(S,x,0,.48,0,.075),d(g,u,0,.48,0,.37,.25),d(g,a,0,.43,0,.4,.06),h(g,r,0,0,0,1.11,.98,.84,.32),h(g,i,0,.065,.044,1.2,.86,.92,.28),h(g,u,0,-.08,-.57,1.26,.98,.54,.17),h(g,a,0,0,-.68,1.29,.58,.41,.13),h(g,u,0,.05,.503,.74,.38,.07,.035);const P=document.createElement("canvas");P.width=256,P.height=112;const T=P.getContext("2d");T.fillStyle="#11182a",T.fillRect(0,0,256,112),T.font="italic 900 78px Arial",T.fillStyle="white",T.fillText("R",23,84),T.fillStyle="#ff5a14",T.fillText("V",82,84);for(let G=0;G<3;G++)T.fillRect(165+G*21,35,11,45);const s=new sr(P);s.colorSpace=di,_(g,new cn(.66,.294),new gn({map:s}),0,.05,.541);const v=[];for(const G of[-1,1]){const L=m(g,G*.65,.22,0);b(L,u,0,0,0,.22),d(L,a,0,-.15,0,.216,.12),h(L,i,0,-.255,0,.41,.38,.43,.14);const U=m(L,0,-.51,0);b(U,f,0,0,0,.177),h(U,i,0,-.25,0,.402,.435,.409,.15),d(U,r,0,-.46,0,.16,.12);const N=m(U,0,-.53,0);h(N,u,0,-.095,0,.35,.234,.21,.076);for(let H=-1;H<=1;H++)h(N,r,H*.111,-.263,0,.097,.225,.145,.045).rotation.z=H*.12,h(N,i,H*.119,-.323,.012,.095,.15,.147,.044).rotation.z=H*.12;h(N,i,-G*.2,-.134,.05,.127,.208,.146,.06).rotation.z=-G*.69;const F=m(g,G*.311,-.428,0);b(F,f,0,-.04,0,.209),h(F,u,0,-.223,0,.4,.39,.45,.144);const A=m(F,0,-.341,0);h(A,i,0,-.11,.053,.51,.44,.637,.147),h(A,a,0,-.26,.075,.518,.102,.636,.044),h(A,r,0,-.345,.075,.524,.116,.646,.054),d(A,f,0,-.427,0,.181,.074),d(A,R,0,-.472,0,.121,.023);const V=_(A,new da(.123,.002,1,16),new rt({transparent:!0,blending:Vt,depthWrite:!1,side:wt,forceSinglePass:!0,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 st;void main(){gl_FragColor=vec4(.04,.87,1.6,pow(st.y,2.)*.82);}"}),0,-.52,0);Jt(N),Jt(U),Jt(L),Jt(A),Jt(F),v.push({s:G,arm:L,elbow:U,hand:N,leg:F,boot:A,plume:V})}return Jt(g),Jt(l),{group:n,update(G,L,U,N,F,A){const V=G*1.72,H=Math.sin,q=Math.max(0,Math.sin(1.09*G-.6))**1.5,J=Math.max(q,N);n.rotation.set(-.06+.05*H(V)+N*.16,-.31+.14*H(G*.71)+L*.19+F*3.6,.083*H(V*.8)-F*.67),n.position.set(.085*H(V*.62)-F*2,.093*H(V)+F*5.7-A*1.2,F*2.9),l.rotation.set(.057*H(V-.5)-U*.17,.08+L*.23+.093*H(G*1.4),-.095+.076*H(G*1.66)+N*.2),S.rotation.z=-.29+.09*H(V*2);const X=y.uniforms;X.time.value=G,X.lookX.value=L,X.lookY.value=U,X.boost.value=N,g.rotation.x=.1*H(V-.28);for(const{s:Q,arm:j,elbow:ee,hand:Ae,leg:k,boot:te,plume:fe}of v){const ae=Q===1?J:N*.69;j.rotation.z=Q*(.39+.103*H(V+Q)+ae*1.21+F*.38),ee.rotation.set(-.45+.19*H(V+Q),0,Q*(.04+ae*(.93+.32*H(7*G)))),Ae.rotation.z=ae*.28*H(7*G-.33),k.rotation.set(-.36*Q+.22*H(V+Q),Q*.13,Q*(.16+.086*H(V))),te.rotation.x=.48+.22*Q+.14*H(V-.55),fe.scale.y=(.27+N*.55+F+.083*H(24*G+Q))*(1+A),fe.position.y=-.478-fe.scale.y*.5}}}}function iu(e){let n=812;const t=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,i=new _t,r=new cn(64,27,e?100:210,e?54:112);r.rotateX(-Math.PI/2);const a=r.attributes.position;for(let m=0;m<a.count;m++){const _=a.getX(m),h=a.getZ(m);let b=0;for(let g=1;g<24;g*=2)b+=Math.abs(Math.cos((_*.55+h*.29)*g)*Math.sin((h*.52-_*.18)*g))/g;const l=(.73+Math.min(1,Math.abs(_)/9)*1.45)*(b+.16*t())+.25*Math.cos(_*1.6);a.setY(m,l-(13.5-h)*.124-5*An.smoothstep(h,11,13.5))}r.computeVertexNormals();const f=new Pt(r,new rt({vertexShader:`
      varying vec3 p;
      varying vec3 n;
      void main(){
        p=position;
        n=normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 p;
      varying vec3 n;
      void main(){
        vec3 normal=normalize(cross(dFdx(p),dFdy(p)));
        float light=max(0.,dot(normal,normalize(vec3(-.72,.38,-.6))));
        float grit=fract(sin(dot(floor(p.xz*82.),vec2(12.1,37.4)))*1452.89);
        vec3 c=vec3(.004,.009,.021)+vec3(.064,.145,.27)*pow(light,1.8)*(.45+.6*grit);
        c+=vec3(.46,.13,.04)*pow(light,5.)*smoothstep(.42,.93,n.y);
        float fog=1.-smoothstep(-13.,10.,p.z);
        gl_FragColor=vec4(mix(c,vec3(.068,.135,.26),fog*.83),1.);
      }`}));i.add(f),f.position.set(0,-3.85,-19);const u=new vn(1,1),R=u.attributes.position;for(let m=0;m<R.count;m++){const _=.9+.21*Math.sin(R.getX(m)*8+R.getY(m)*5+R.getZ(m)*9);R.setXYZ(m,R.getX(m)*_,R.getY(m)*_,R.getZ(m)*_)}u.computeVertexNormals();const x=new Rn(u,new lr({color:4412788,flatShading:!0,metalness:.43,roughness:.72}),e?48:105);x.frustumCulled=!1,i.add(x);const M=new Vn,C=Array.from({length:x.count},(m,_)=>({angle:_*2.39996,radius:3.26+t()*3.8,z:t()*8-5,size:.02+.28*t()**3,speed:.055+.07*t()}));return{group:i,update(m,_,h){if(i.visible=_<1,!!i.visible){f.position.y=(h?-3.15:-3.85)-_*15;for(let b=0;b<C.length;b++){const d=C[b],l=d.angle+m*d.speed+_*.52,g=Math.cos(l)*d.radius,y=Math.sin(l)*d.radius*.73,S=d.size*(1-_)*An.smoothstep(g,-5,-2);M.position.set(g+_*g,y+.26*g,-10+d.z+_*4),M.rotation.set(m*d.speed*4+d.angle,m*.17+b,l),M.scale.set(S,S*.73,S*1.28),M.updateMatrix(),x.setMatrixAt(b,M.matrix)}x.instanceMatrix.needsUpdate=!0}}}}const au=[0,5409535,16745262,1760750,16724059,10055935,1437613];function ru(e){const n=e?440:1040,t=new rt({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},chapter:{value:0},ink:{value:new qe},power:{value:0}},vertexShader:`
      uniform float time,chapter,power;
      varying float glow;
      void main(){
        float id=float(gl_InstanceID);
        float strand=mod(id,4.);
        float u=floor(id/4.)/${(n/4).toFixed(1)};
        float phase=u*6.283185+time*.28+strand*1.571;
        float x=u*14.-7.;
        float wave=sin(x*1.25+time+strand*.5);
        vec3 p=vec3(x,wave*1.5,-1.);
        vec3 s=vec3(.015,.05,.015);
        if(chapter<1.5){
          p=vec3(3.6*cos(phase),2.9*sin(phase),sin(phase*3.+time)*1.6);
          p.y+=strand*.23;
        }else if(chapter<2.5){
          p.y=sin(x*.6+time*.6)+strand*.58-1.6;
          p.z=sin(x+time*.7);
          s.y=.04+.32*pow(.5+.5*wave,5.);
        }else if(chapter<3.5){
          p=vec3(x,1.26*wave+strand*.44-.8,cos(x*.72-time)*2.);
          s.y=.12+.26*abs(wave);
        }else if(chapter<4.5){
          vec2 dir=vec2(cos(phase),sin(phase));
          p=vec3(dir*3.1/max(abs(dir.x),abs(dir.y)),strand*.83);
          p.xy*=mat2(cos(time*.2),sin(time*.2),-sin(time*.2),cos(time*.2));
        }else if(chapter<5.5){
          float a=x*1.45+time+strand*1.57;
          p=vec3(x,sin(a)*1.9,cos(a)*1.9);
          s.y=.07+.4*pow(sin(x*5.+time),4.);
        }else{
          p=vec3(3.35*cos(phase),strand*.91-1.5+.47*sin(phase*3.+time),3.35*sin(phase));
          s.y=.04+.16*abs(wave);
        }
        glow=power*(.22+.78*pow(.5+.5*sin(u*25.-time*2.3+strand),6.));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p+position*s,1.);
      }`,fragmentShader:`
      uniform vec3 ink;
      varying float glow;
      void main(){gl_FragColor=vec4(ink*1.5,glow);}
    `}),i=new Rn(new vn(1),t,n);return i.frustumCulled=!1,{mesh:i,update(r,a,f,u){if(i.visible=a>0&&a<7&&f>.001,!i.visible)return;const R=t.uniforms;R.time.value=r,R.chapter.value=a,R.ink.value.setHex(au[a]),R.power.value=f,i.rotation.z=.24*Math.sin(a*2)+.07*Math.sin(r*.5),i.scale.setScalar(u)}}}function ou(e,n){const t=new It(1,1,{type:!n&&e.extensions.has("EXT_color_buffer_float")?Bt:yt,minFilter:Xt,generateMipmaps:!0}),i={photo:{value:t.texture},size:{value:new gt},time:{value:0},pilot:{value:0},mouse:{value:new gt},stop:{value:0},center:{value:new gt},end:{value:0},rush:{value:0},energy:{value:0},leg:{value:0},passage:{value:0}},r=new Pt(new cn(2,2),new rt({uniforms:i,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 v;
      void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
    varying vec2 v;
    uniform sampler2D photo;
    uniform vec2 size,center;
    uniform float time,end,rush,energy,leg,passage;
    uniform float pilot,stop;
    uniform vec2 mouse;
    float hash(vec2 p){
      vec3 a=fract(vec3(p.xyx)*.1031);
      a+=dot(a,a.yzx+33.33);
      return fract((a.x+a.y)*a.z);
    }
    float noise(vec2 p){
      vec2 i=floor(p),u=fract(p);
      u=u*u*(3.-2.*u);
      return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);
    }
    float mist(vec2 p){
      return noise(p)*.52+noise(p*2.15)*.27+noise(p*4.44)*.14+noise(p*9.3)*.07;
    }
    vec3 orbitSky(vec2 p){
      vec2 uv=p+.021*mouse;
      float dust=mist(uv*5.+vec2(.034*time,0.));
      float band=uv.y-.25*uv.x+.27*dust;
      vec3 nebula=mix(vec3(.022,.095,.33),vec3(.17,.39,.62),dust);
      vec3 c=vec3(.004,.009,.029)+nebula*exp(-abs(band)*4.)*dust*1.65;
      vec2 star=uv*145.;
      vec2 cell=floor(star);
      float seed=hash(cell);
      c+=vec3(.48,.68,1.)*step(.954,seed)*exp(-length(fract(star)-.5)*12.)*(.6+.4*sin(3.*time+seed*970.));
      // The planet's atmospheric rim and sun track the distant sky.
      vec2 q=uv-vec2(.14,-.095);
      float r=length(q)-.392;
      vec2 sun=uv-vec2(-.184,.127);
      float light=exp(-length(sun)*6.);
      c+=vec3(.07,.38,1.)*exp(-abs(r)*10.);
      c+=vec3(1.,.32,.08)*light*1.25;
      if(r<0.){
        float z=sqrt(max(0.,.392*.392-dot(q,q)));
        float cloud=mist(vec2(q.x*14.+z*6.,q.y*25.+z*11.)+time*.034);
        c=mix(vec3(.002,.006,.02),vec3(.042,.23,.55),exp(13.*r)*(.26+cloud));
        c+=vec3(.9,.19,.035)*light*exp(28.*r);
      }
      c+=vec3(.18,.65,1.)*(exp(-abs(r)*155.)*.86+exp(-abs(r)*43.)*.34);
      c+=vec3(1.,.52,.18)*light*(exp(-abs(r)*95.)*2.+exp(-abs(sun.y)*310.)*.38);
      return c;
    }
    void main(){
      vec2 p=(v-center)*size/size.y;
      float speed=rush*(.15+.85*energy);
      vec2 ca=(v-.5)*(1.12+speed*8.)/size;
      vec4 raw=texture2D(photo,v);
      vec3 c=vec3(texture2D(photo,v+ca).r,raw.g,texture2D(photo,v-ca).b);
      vec3 haze=texture2D(photo,v,2.7).rgb*.046+texture2D(photo,v,4.7).rgb*.054+texture2D(photo,v,6.7).rgb*.043;
      // Stretch bright sources in the direction of the vanishing point.
      if(speed>.001){
        vec2 ray=(v-.5)*speed*.14;
        c=mix(c,(texture2D(photo,v-ray).rgb+
          texture2D(photo,v-ray*.68).rgb+
          texture2D(photo,v-ray*.32).rgb)/3.,speed*.36);
      }
      float cloud=noise(p*3.+vec2(.035*time,0.))*.65+noise(p*6.-.012*time)*.35;
      float light=exp(-3.85*length(p-vec2(.08,.15)));
      vec3 sky=vec3(.0026,.0032,.0048)+vec3(.052,.067,.088)*light*(cloud+.34);
      sky+=vec3(.032,.009,.002)*exp(-6.*length(p-vec2(.17,-.16)))*cloud;
      float chapter=floor(stop+.5);
      vec3 color=vec3(1.,.22,.047);
      if(chapter==1.) color=vec3(.18,.44,1.);
      if(chapter==2.) color=vec3(.96,.41,.054);
      if(chapter==3.) color=vec3(.03,.85,1.);
      if(chapter==4.) color=vec3(1.,.095,.23);
      if(chapter==5.) color=vec3(.54,.18,1.);
      if(chapter==6.) color=vec3(.06,1.,.53);
      float radius=length(p);
      sky+=color*(.028+.036*energy)*exp(-7.4*abs(radius-.32))*cloud;
      if(chapter>0. && chapter<7.){
        vec2 st=p+.04*mouse;
        float fold=st.y+.24*sin(st.x*3.+time*.26+chapter);
        float curtain=mist(st*vec2(8.,3.)+time*.063);
        float ribbon=exp(-abs(fold+.45*(curtain-.5))*6.);
        sky+=color*(.19*ribbon*curtain+.15*exp(-radius*3.))*(1.-passage);
      }
      if(pilot>.001) sky=mix(sky,orbitSky(p),pilot);
      // A distant luminous horizon follows the last turn of the track.
      if(end>.0){
        float limb=length((p+vec2(.0,1.54))*vec2(.75,1.))-1.233;
        float sun=length(p+vec2(.0,.303));
        float wisps=noise(p*vec2(8.,3.)+time*.09);
        vec3 dawn=vec3(1.,.195,.028)*(exp(-abs(limb)*32.)*.39+exp(-abs(limb)*275.)*2.2);
        dawn+=vec3(.95,.29,.08)*exp(-sun*7.2)*(.7+wisps*.6);
        dawn+=vec3(.46,.63,1.)*exp(-abs(limb)*7.)*.19*wisps;
        dawn*=smoothstep(-.04,.003,limb);
        sky=mix(sky,vec3(.003,.004,.01)+dawn,end);
      }
      c+=sky*(1.-clamp(raw.a,0.,1.))+haze;
      float shade=1.-smoothstep(.39,.625,v.x);
      if(size.x/size.y<1.) shade=1.-smoothstep(.44,.67,v.y);
      c*=1.-.85*shade*(1.-max(passage,end));
      c+=color*passage*(.18+.28*speed)*exp(-12.*radius);
      c+=color*passage*exp(-abs(p.y)*320.-abs(p.x)*6.)*.38;
      c*=1.-.75*dot(v-.5,v-.5);
      c=clamp(c,0.,32.);
      c=c/(1.+.68*c);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      gl_FragColor.rgb+=(hash(gl_FragCoord.xy+floor(time*12.))-.5)*.026;
    }`})),a=new Ha(-1,1,1,-1,0,1);return r.frustumCulled=!1,{prepare(f,u){e.setRenderTarget(t);const R=e.compileAsync(f,u);return e.setRenderTarget(null),Promise.all([R,e.compileAsync(r,a)])},resize(f,u){t.setSize(f,u),i.size.value.set(f,u)},render(f,u,R,x,M,C,m,_,h,b,d,l,g,y){i.pilot.value=d,i.mouse.value.set(l,g),i.stop.value=y,i.center.value.set(x,1-M),i.time.value=R,i.end.value=C,i.rush.value=m,i.energy.value=_,i.leg.value=h,i.passage.value=b,e.setRenderTarget(t),e.render(f,u),e.setRenderTarget(null),e.render(r,a)},dispose(){t.dispose(),r.material.dispose(),r.geometry.dispose()}}}const ii=2*Math.PI,{smoothstep:Na}=An,Et=112,xr=Array.from({length:7},(e,n)=>{const t=Array.from({length:17},(i,r)=>{const a=Na(r,1,5)*Na(16-r,1,5),f=Math.sin(r*.36+n*2.06)*3.1,u=Math.sin(r*.39-n*1.62)*1.8;return new Ie(f*a,u*a,-Et*r/16)});return new $o(t,!1,"catmullrom",.5)}),su=`
  varying vec2 polar;
  varying float depth;
  varying vec3 normalEye;
  void main(){
    vec4 p=vec4(position,1.);
    vec3 n=normal;
    #ifdef USE_INSTANCING
      p=instanceMatrix*p;
      n=mat3(instanceMatrix)*n;
    #endif
    vec4 mv=modelViewMatrix*p;
    normalEye=normalize(normalMatrix*n);
    depth=-mv.z;
    polar=vec2(uv.x,-p.z);
    gl_Position=projectionMatrix*mv;
  }`,Er=`
  varying vec2 polar;
  varying float depth;
  varying vec3 normalEye;
  uniform float time,leg,amount,drive;
  uniform vec3 ink;
  const vec3 silver=vec3(.6,.78,1.);
  const float tau=6.2831853;
  float hash(vec2 p){
    vec3 h=fract(vec3(p.xyx)*.1031);
    h+=dot(h,h.yzx+33.33);
    return fract((h.x+h.y)*h.z);
  }
  float band(float x,float w){
    float aa=max(.00001,min(.35,fwidth(x)));
    return (1.-smoothstep(max(.0,w-aa),w+aa,abs(fract(x+.5)-.5)))*min(1.,w/aa);
  }
  float depthFade(){
    return amount*(1.-smoothstep(19.,87.,depth))*smoothstep(1.,3.,depth);
  }
`,lu=Er+`
  void main(){
    float u=polar.x, z=polar.y;
    float r=u*tau;
    float travel=z*.06+time*.17;
    float light=pow(.5+.5*cos(r*3.-travel),4.);
    vec2 tile=vec2(u*32.,z*.33);
    float seed=hash(floor(tile));
    float spin=sin(r*2.-z*.147+time*.55);
    float pulse=.25+.75*pow(.5+.5*sin(z*.55+time*3.),3.);
    vec3 c=silver*(.008+.064*light);
    float alpha=1.;
    float longline=band(u*16.,.024);
    float rim=band(z*.25,.034);
    if(leg<.5){
      // Machined steel and engraved graduation marks behind the iris.
      c*=.5+.72*seed+.18*sin(z*26.);
      c+=silver*(.16+light)*band(z*1.5,.038);
      c+=ink*(.6+1.6*light)*rim*(.12+.88*band(u*8.,.375));
      c+=ink*longline*.38;
      c+=silver*band(u*192.,.16)*band(z*.25+.1,.035)*.72;
      c+=ink*exp(-abs(spin)*17.)*.74;
    }else if(leg<1.5){
      // Copper circuit runs with luminous packets and via holes.
      float a=u*24.+.48*clamp(sin(z*.54)*3.,-1.,1.);
      float flow=fract(z*.06+hash(vec2(floor(a),2.))+time*.6);
      c*=.23+seed*.6;
      c+=ink*band(a,.035)*(.13+2.*pow(flow,5.));
      c+=silver*band(a+.18,.018)*.5;
      c+=ink*band(a+.43,.12)*band(z*.82,.15)*seed*pulse*1.2;
      c+=silver*rim*.17;
    }else if(leg<2.5){
      // Depth field crossing. The surface falls away to a sampled contour map.
      float s=sin(r*5.+z*.14)+sin(r*3.-z*.33+time*.5);
      float dots=band(z*2.+s,.17)*band(u*144.,.13);
      float scan=band(z*.081+time*.28,.044);
      c=(silver*.32+ink*.84)*dots*(.65+.33*s)+vec3(1.,.23,.05)*scan*(dots+longline*.6);
      c+=ink*band(z*.56+s*.42,.025)*.45;
      alpha=.24+dots;
    }else if(leg<3.5){
      // Fragments of a lattice click into place around the viewer.
      float edges=max(band(tile.x,.032),band(tile.y,.017));
      c*=.16+step(.62,seed)*3.;
      c+=mix(ink,silver,seed)*edges*(.1+step(.72,seed)*.9);
      c+=ink*band(u*8.,.073)*band(z*.45,.26)*seed;
      c+=ink*rim*.3;
    }else if(leg<4.5){
      // Sound travels along two luminous helices.
      float w=cos(2.*r-z*.26+.6*sin(z*.35+time));
      float comb=band(z*1.3,.16)*smoothstep(.23,1.,abs(w));
      c=ink*(.055+comb)*(.22+.78*w*w);
      c+=vec3(1.,.22,.045)*exp(-abs(w)*17.)*2.;
      c+=silver*band(u*80.,.1)*band(z*2.,.1)*.8;
      alpha=.65;
    }else if(leg<5.5){
      // Parallel channels on the edges of the stacked silicon wafers.
      float bar=band(u*40.,.28)*band(z*.9,.32);
      c*=.56+seed;
      c+=ink*bar*(.12+.8*seed*light);
      c+=silver*longline*1.35;
      c+=vec3(1.,.27,.08)*band(z*.13,.016)*1.9;
    }else{
      float flare=exp(-abs(spin)*8.);
      c=ink*(.013+.15*light+flare*.6+longline*.68);
      c+=silver*band(u*64.,.075)*pulse*.42;
      c+=ink*band(z*.165,.018)*(1.+drive);
      alpha=.64;
    }
    float falloff=depthFade()*smoothstep(10.,24.,z)*(1.-smoothstep(${Et-23}.,${Et-1}.,z));
    c+=ink*.18*pow(clamp(depth/64.,0.,1.),2.);
    gl_FragColor=vec4(c,clamp(alpha,0.,1.)*falloff);
  }`,cu=Er+`
  void main(){
    float v=polar.y;
    float key=abs(dot(normalize(normalEye),normalize(vec3(-.42,.7,.36))));
    float spec=pow(key,7.);
    float stripe=band(polar.x,.043);
    float pulse=.5+.5*cos(v*.75+time*2.);
    vec3 c=silver*(.025+key*.1+spec*.25);
    c+=ink*(.05+stripe*(.8+pulse));
    gl_FragColor=vec4(c,depthFade()*.96);
  }`,fu=[16736299,16745021,4377599,16738619,5936895,15958854,16732961];function du(e){const n=new _t,t={time:{value:0},leg:{value:0},amount:{value:0},drive:{value:0},ink:{value:new Ie(1,.18,.046)}},i=S=>new rt({vertexShader:su,fragmentShader:S,uniforms:t,side:wt,transparent:!0,depthWrite:!1,forceSinglePass:!0}),r=e?40:72,a=e?56:96,f=new Float32Array((r+1)*(a+1)*3),u=new Kt(f,3),R=[],x=[];for(let S=0;S<=a;S++)for(let P=0;P<=r;P++)if(R.push(P/r,S/a),P<r&&S<a){const T=S*(r+1)+P,s=T+r+1;x.push(T,s,T+1,s,s+1,T+1)}const M=new zt;M.setAttribute("position",u),M.setAttribute("uv",new Kt(new Float32Array(R),2)),M.setIndex(x);const C=new Pt(M,i(lu));C.frustumCulled=!1,C.renderOrder=-3;const m=e?12:24,_=Math.floor((Et-24)/11),h=new Rn(new ln,i(cu),m*_);h.frustumCulled=!1,h.renderOrder=-2,n.add(C,h);const b=new Vn,d=new Ie,l=(S,P,T)=>{const s=4.8+.54*Math.cos(T*.32),v=4.25/Math.max(Math.abs(Math.cos(P)),Math.abs(Math.sin(P)));return S===1||S===3||S===5?v:S===2?5.5+1.65*Math.sin(3*P+T*.14)+.6*Math.cos(P*7-T*.28):S===4?5+.95*Math.sin(P*2-T*.26):s};let g=-1;function y(S){const P=xr[S],T=[.013,.012,.021,-.04,0,-.017,.048][S];n.position.z=-S*Et,t.leg.value=S;const s=fu[S];t.ink.value.set((s>>16)/255,(s>>8&255)/255,(s&255)/255);const v=t.ink.value;v.set(v.x**2.2,v.y**2.2,v.z**2.2);for(let U=0;U<=a;U++){const N=Et*U/a;P.getPoint(U/a,d);for(let F=0;F<=r;F++){const A=ii*F/r,V=l(S,A,N),H=A+N*T;u.setXYZ(U*(r+1)+F,d.x+V*Math.cos(H),d.y+V*Math.sin(H),-N)}}u.needsUpdate=!0;let G=0;const L=[6,4,3,5,2,6,8][S];for(let U=0;U<_;U++){const N=18+U*11;P.getPoint(N/Et,d);for(let F=0;F<m;F++){if((U+F)%L===0)continue;const A=F*ii/m,V=A+N*T,H=l(S,A,N)*(.86+.028*Math.cos(U));b.position.set(d.x+H*Math.cos(V),d.y+H*Math.sin(V),-N),b.rotation.set(.08*Math.cos(U+F),S===3?.43*Math.sin(U+F):0,V),b.scale.set(S===3?.92:.32,H*ii/m*.87,S===5?2.5:.74),b.updateMatrix(),h.setMatrixAt(G++,b.matrix)}}h.count=G,h.instanceMatrix.needsUpdate=!0,g=S}return{group:n,update(S,P,T,s){n.visible=T>.001,n.visible&&(g!==S&&y(S),t.time.value=P,t.drive.value=s,t.amount.value=T)}}}function uu(e){const n=e?460:1280,t=new Float32Array(n*6),i=new Float32Array(n*2);for(let R=0;R<n;R++){const x=R*2.399963,M=.54+5.5*Math.sqrt(Math.random()),C=[M*Math.cos(x),M*Math.sin(x),Math.random()*40];t.set(C,R*6),t.set(C,R*6+3),i[R*2+1]=1}const r=new zt;r.setAttribute("position",new Kt(t,3)),r.setAttribute("tail",new Kt(i,1));const a={time:{value:0},d:{value:0},power:{value:0},velocity:{value:0}},f=new rt({uniforms:a,transparent:!0,blending:Vt,depthWrite:!1,vertexShader:`
      uniform float time,d,power,velocity;
      attribute float tail;
      varying vec4 tint;
      void main(){
        float seed=fract(position.z*17.);
        float z=mod(position.z-d-time*.84,40.);
        float pulse=smoothstep(.5,3.,z)*(1.-smoothstep(12.,40.,z));
        vec3 v=vec3(position.xy,-z-tail*(.05+velocity*(.42+3.6*seed)));
        v.xy+=.24*sin(v.yx*.8+time*.5+z*.2);
        gl_Position=projectionMatrix*vec4(v,1.);
        tint=vec4(mix(vec3(.42,.71,1.),vec3(1.,.27,.048),step(.64,seed)),pulse*power*(1.-.96*tail)*(.28+.72*seed));
      }`,fragmentShader:"varying vec4 tint;void main(){gl_FragColor=tint;}"}),u=new Zo(r,f);return u.frustumCulled=!1,u.renderOrder=2,{trails:u,update(R,x,M,C){u.visible=M>.01,a.time.value=R,a.d.value=x,a.power.value=M,a.velocity.value=C}}}function pu(e){const n=new _t,t={time:{value:0},beat:{value:0},energy:{value:0},alpha:{value:1},pixel:{value:1}};function i(M,C,m){const _=new Pt(new or(M,C,e?112:240),new rt({uniforms:{...t,offset:{value:m}},transparent:!0,depthWrite:!1,side:wt,forceSinglePass:!0,blending:Vt,premultipliedAlpha:!0,vertexShader:`
        varying vec2 p;
        void main(){
          p=position.xy;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 p;
        uniform float time,beat,alpha,energy,offset;
        void main(){
          float a=atan(p.y,p.x)/6.2831853+.5;
          float r=length(p);
          float v=(r-${M.toFixed(4)})/${(C-M).toFixed(4)};
          float n=a-offset-time*.039-beat*.42;
          float b=1.-smoothstep(.012,.032,abs(fract(n*4.)-.5));
          float tail=pow(fract(n*2.),26.);
          float axis=1.-smoothstep(.0,.16,abs(v-.25));
          float mark=1.-smoothstep(.07,.18,abs(fract(a*144.)-.5));
          float big=1.-smoothstep(.007,.014,abs(fract(a*16.)-.5));
          float tick=mark*(1.-smoothstep(.57,.66,v))+big*.6;
          float trim=step(.16,fract(n*3.));
          float k=(.06+tick*.12)*axis*trim+tick*.038*trim;
          vec3 rgb=k*vec3(.74,.84,1.)+vec3(1.,.205,.046)*(axis*tail*(1.+energy*1.25)+b*axis*.19);
          // Emit light without occluding the sky behind the instrument.
          gl_FragColor=vec4(rgb*alpha,0.);
        }`}));return _.renderOrder=1,n.add(_),_}const r=i(2.37,2.51,.24),a=i(3.31,3.385,.67),f=e?1250:3200,u=new Float32Array(f*3);for(let M=0;M<u.length;M++)u[M]=Math.random();const R=new zt;R.setAttribute("position",new Kt(u,3));const x=new ui(R,new rt({uniforms:t,transparent:!0,depthWrite:!1,blending:Vt,premultipliedAlpha:!0,vertexShader:`
      uniform float time,beat,alpha,energy,pixel;
      varying vec4 c;
      void main(){
        float fall=fract(position.x+.032*time+beat*.72);
        float seed=position.y;
        float a=seed*6.2831853+fall*1.78+beat*2.7+time*(position.z+.35)*.16;
        float r=2.12+fall*fall*(1.75+beat*2.)+position.z*.28;
        float f=sin(seed*31.41+fall*2.+position.z*.9);
        vec3 p=vec3(cos(a)*r,sin(a)*r*.84,(f+position.z-.8)*r*.52-.42);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(pixel*(9.+position.z*25.+energy*8.)/max(.2,-mv.z),1.,9.);
        vec3 cold=vec3(.42,.67,1.);
        vec3 ink=position.z>.59?vec3(1.4,.295,.054):cold;
        float flicker=.57+.43*sin(seed*52.+time*2.);
        c=vec4(ink,alpha*(.18+beat*.8+energy*.35)*flicker*sin(fall*3.14159));
      }`,fragmentShader:`
      varying vec4 c;
      void main(){
        vec2 p=gl_PointCoord-.5;
        gl_FragColor=vec4(c.rgb*c.a*exp(-dot(p,p)*23.),0.);
      }`}));return x.frustumCulled=!1,x.renderOrder=1,n.add(x),{group:n,quality(M,C){R.setDrawRange(0,Math.floor(M*f)),t.pixel.value=C},update(M,C,m,_,h){t.time.value=M,t.beat.value=m,t.energy.value=_,t.alpha.value=h;const b=Math.sin(m*Math.PI);r.rotation.set(-.27+.13*Math.cos(M*.35)+b*1.27,-.36+.14*Math.sin(M*.29)-b*.7,M*.046),r.position.z=-.42+m*.8,a.rotation.set(.39+.15*Math.sin(M*.32)-b*1.65,.48+.08*Math.cos(M*.3)+b*.7,-M*.06+C),a.position.z=-1.3,x.rotation.set(-.14+b*.21,.23,Math.sin(M*.15)*.2+m*.43+C)}}}const hu=`
  float lane = mod(floor(position.x), 3.);
  float tail = fract(position.x);
  float phase = time * (.75 + lane * .23) + lane * 2.094;
  float angle = phase - tail * 1.63;
  float radius = 2.52 + .23 * lane + .09 * cos(phase + lane);
  float width = .007 + tail * tail * .19;
  vec3 p = vec3(cos(angle),sin(angle),0.) * radius;
  p += width * vec3(position.y,position.z,sin(position.y * 37.));
  p.yz = turn(.74 + lane * .56 + .15 * sin(.47*time)) * p.yz;
  p.xy = turn(lane * 2.094 + .13 * time) * p.xy;
  float core = exp(-tail * 83.);
  float size = (1.7 + 7. * core + position.z * .7);
  vec3 tint = lane > 1.5 ? vec3(.24,.62,1.) : vec3(1.,.19,.028);
  glow = mix(tint,vec3(1.,.86,.68),core) * (1.-tail) * (.44 + 1.6*core + .4*energy);
  glow *= strength;
`,mu=`
  float u = position.x;
  float z = 2. + mod(position.y * 24. - time * .52, 24.);
  float x = u * 11.;
  float wave = .18*sin(2.4*x + .85*z - time) + .11*cos(3.1*z - x + time*.8);
  float crest = sin(1.3*x - z*.8 + time*.7) + cos(x*.8 + .7*z + time*.35);
  float y = -.83 - z*.17 + wave + crest*.19 + .17*sin(x*5.2 + z + time*.45);
  vec3 p = vec3(x,y,-z);
  float fade = smoothstep(2.,4.,z) * (1.-smoothstep(20.,26.,z));
  float heat = smoothstep(-.8,1.65,crest);
  float size = 1.45 + heat * 1.85;
  glow = mix(vec3(.09,.27,.54),vec3(1.2,.19,.025),heat);
  glow *= strength * fade * (.2 + heat*.8);
`;function _u(e){const n=new _t,t={value:1},i={value:0},r={value:0};function a(h,b){const d=new zt;d.setAttribute("position",new Kt(h,3));const l=new rt({uniforms:{time:i,energy:r,pixel:t,strength:{value:0}},transparent:!0,depthWrite:!1,blending:Vt,premultipliedAlpha:!0,vertexShader:`
        varying vec3 glow;
        uniform float time, energy, pixel, strength;
        mat2 turn(float a){float s=sin(a), c=cos(a);return mat2(c,s,-s,c);}
        void main(){
          ${b}
          vec4 mv = modelViewMatrix * vec4(p,1.);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(size * pixel * 8. / max(.1,-mv.z),1.,15.);
        }`,fragmentShader:`
        varying vec3 glow;
        void main(){
          vec2 offset = gl_PointCoord-.5;
          gl_FragColor=vec4(glow*exp(-dot(offset,offset)*18.),0.);
        }`}),g=new ui(d,l);return g.frustumCulled=!1,g.renderOrder=2,n.add(g),g}const f=e?900:2400,u=new Float32Array(f*3);for(let h=0;h<f;h++)u[h*3]=h%3+(h/f)**1.35,u[h*3+1]=Math.sin(h*17.91),u[h*3+2]=Math.cos(h*13.92);const R=a(u,hu),x=e?90:160,M=e?140:288,C=new Float32Array(x*M*3);for(let h=0;h<x*M;h++)C[h*3]=h%M/(M-1)*2-1,C[h*3+1]=Math.floor(h/M)*37%x/x;const m=a(C,mu);function _(h,b){h.visible=b>.001,h.material.uniforms.strength.value=b}return{group:n,orbit:R,quality(h,b){t.value=b,m.geometry.setDrawRange(0,M*Math.round(x*h))},update(h,b,d,l,g,y,S,P){i.value=h,r.value=l,_(R,b),_(m,d),m.position.set(0,0,-S),m.rotation.z=.025*g,m.rotation.x=.015*y,m.scale.x=Math.min(1,P*.8)}}}const{lerp:Un,smoothstep:ft}=An,gu=[.48,-.86,.61,-.75,.98,-.96,.84],vu=[.23,.4,.34,.5,-.34,.17,.56],ai=[0,1,-1,1,-1,-1,1];function Su(e){const n=e?1100:2800,t=[];for(let f=0;f<n;f++)t.push((Math.random()-.5)*32,(Math.random()-.5)*19,3-Math.random()*37);const i=new zt;i.setAttribute("position",new Mn(t,3));const r=new rt({uniforms:{time:{value:0},pixel:{value:1}},transparent:!0,blending:Vt,depthWrite:!1,vertexShader:`
      uniform float time,pixel;
      varying float strength,seed;
      void main(){
        seed=fract(position.x*125.87);
        vec3 p=position+vec3(.16*sin(time*.27+position.y),.16*cos(time*.33+position.x),0.);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        strength=(.25+.75*seed)*(.74+.26*sin(time+position.x*18.))*(1.-smoothstep(8.,35.,-mv.z));
        gl_PointSize=clamp(pixel*(17.+seed*21.)/(-mv.z),1.,6.);
      }`,fragmentShader:`
      varying float strength,seed;
      void main(){
        vec2 p=gl_PointCoord-.5;
        float a=1.-smoothstep(0.,.5,length(p));
        gl_FragColor=vec4(seed>.91?vec3(1.,.22,.05):vec3(.53,.61,.7),strength*a*a*.56);
      }`}),a=new ui(i,r);return a.frustumCulled=!1,a}function xu(e){const n=new Set;e.traverse(t=>{t.isInstancedMesh&&n.add(t),t.geometry&&n.add(t.geometry);for(const i of[t.material].flat())i?.map&&n.add(i.map),i&&n.add(i)}),n.forEach(t=>t.dispose())}function Eu(e,n){const t=matchMedia("(max-width:760px), (pointer:coarse)").matches||navigator.hardwareConcurrency<=4,i=new Kd({canvas:e,context:n,alpha:!0,antialias:!1,powerPreference:"high-performance"});i.setClearColor(0,0);const r=new Qo;r.fog=new Jo(658449,.038);const a=new Nn(42,1,.08,102),f=ou(i,t),u=Su(t);r.add(u,new jo(14543103,10648939,1.05));for(const[J,X,Q,j,ee]of[[-5,6,3,16775935,3.8],[5,4,-3,11915263,5],[2,-3,2,16741179,1.45]]){const Ae=new es(j,ee);Ae.position.set(J,X,Q),r.add(Ae)}const R=du(t),x=uu(t),M=pu(t);r.add(R.group,x.trails,M.group),R.group.visible=!1;const C=_u(t);r.add(C.group);function m(J){const X=new _t;return X.add(J.group),r.add(X),{group:X,update:J.update}}const _=[m(eu(t))],h=nu(t),b=iu(t),d=ru(t);r.add(b.group,d.mesh);const l=new _t;l.add(h.group),r.add(l);let g,y=!1;const S=Cr(async()=>{const{createInstrument:J}=await import("./instruments-DK_lkwoa.js");return{createInstrument:J}},__vite__mapDeps([0,1,2,3])).then(({createInstrument:J})=>{g=J});let P,T,s,v,G=1;function L(){P=innerWidth,T=innerHeight,s=P<=760,v=Math.min(devicePixelRatio,t?1.32:1.55,Math.sqrt((t?85e4:225e4)/(P*T)))*G;const J=Math.max(1,Math.floor(P*v)),X=Math.max(1,Math.floor(T*v));i.setSize(J,X,!1),f.resize(J,X),a.aspect=P/T,M.quality(G,v),C.quality(G,v),u.material.uniforms.pixel.value=v,u.geometry.setDrawRange(0,Math.floor(u.geometry.attributes.position.count*G))}L();const U=Promise.all([S,f.prepare(r,a)]),N=new Ie,F=new Ie,A=new Ie,V=new Ie;let H=-1;function q(J,X,Q,j,ee,Ae,k,te){if(y)return;const fe=Math.min(6,Math.floor(X)),ae=X-fe,re=Math.abs(k),we=ft(ae,.012,.485),it=ft(ae,.08,.315),Te=ft(ae,.43,.55),Oe=ft(ae,.46,.625),Fe=ft(ae,.748,.945),De=ft(ae,.56,.655)*(1-ft(ae,.715,.805)),Je=ft(ae,.47,.585)*(1-ft(ae,.745,.84)),et=fe===6?ft(ae,.757,.949):0,ot=12*Oe+(Et-24)*ft(ae,.6,.773)+12*Fe,Ke=xr[fe],At=ot/Et,st=Et*fe+ot;Ke.getPoint(At,N),N.z-=Et*fe,Ke.getTangent(At,A);const pt=P/T,Mt=s?Math.min(.39*pt,.2):Math.min(.236*pt,.347),lt=Mt*8.6*Math.tan(21*Math.PI/180),D=s?Math.min(.422*pt,.285):Math.min(.395*pt,.405),Rt=8.6*Mt/D,ke=Math.sin(we*Math.PI),Ze=Un(8.6,Rt,it)*(1+.082*ke),me=gu[fe]*ke,at=vu[fe]*ke,be=1-ft(ae,.38,.52)+Fe;V.setFromSphericalCoords(Ze,Math.PI*.5-at,me),F.copy(V),F.z-=8.6,F.multiplyScalar(1-Te);const Pe=ft(ae,.424,.558)*(1-ft(ae,.56,.643));F.x+=ai[fe]*lt*3.18*Pe,F.y+=ai[fe]*lt*.75*Pe,F.z+=Ae*5,a.position.copy(N).add(F),a.position.x+=Q*.25*be,a.position.y+=j*.17*be,A.multiplyScalar(8.6),A.sub(F),A.add(a.position),A.x+=F.x*Te*.84,A.y+=F.y*Te*.84,a.lookAt(A);const p=s?.64:1;a.rotateZ(p*(Ae*.48+Math.sin(we*Math.PI*2)*.13+De*(.16*Math.cos(At*5+fe*1.5)+.09*k)+ai[fe]*Pe*.17)),a.fov=42+20*Oe*(1-Fe)+De*(13+re*10)-ke*2;const o=it*(1-ft(ae,.77,.975))+et,I=Un(s?.5:.716,.5,Math.min(1,o)),ne=Un(s?.3:.5,.5,Math.min(1,o));a.setViewOffset(P,T,(.5-I)*P,(.5-ne)*T,P,T);const $=ft(X,.055,.232),oe=ft(X,.07,.224);b.update(J,oe,s),l.visible=$<1,l.visible&&(l.position.set(0,0,-8.6),l.rotation.set(te.pitch,te.yaw,0,"YXZ"),l.scale.setScalar(lt*(s?.88:.94)),h.update(J,Q,j,te.open,$,Ae));const ie=ot<Et*.5?fe:fe+1,Y=ie>fe,K=ie<7&&(Y?ot>Et-42:ot<16);if(H>=0&&(!K||ie!==H)&&(_[H].group.visible=!1),K){_[ie]||(_[ie]=m(g(ie,t)));const se=_[ie];H=ie,se.group.visible=ie!==0||oe>0,se.group.position.set(0,0,-Et*ie-8.6-(ie===0?9*(1-oe):0));const E=Y?0:1-ft(ae,.035,.16),Z=ie===0?0:te.open*E,W=Math.atan2(Math.sin(te.yaw),Math.cos(te.yaw));se.group.rotation.set(te.pitch*E,W*E,0,"YXZ"),se.group.scale.setScalar(lt*(ie===0?Math.max(.001,oe):1.07)*(1-Z*.14));const de=Y?ft(ae,.76,.93):1-ft(ae,.51,.63),ce=Y?0:Un(we,.56,Z);se.update(J,de,ee,ce,re+Z*.45),M.group.position.copy(se.group.position),M.group.scale.setScalar(lt),M.update(J,ie,ce,re,(1-Je)*oe),C.orbit.position.copy(se.group.position),C.orbit.scale.setScalar(lt),C.orbit.quaternion.copy(se.group.quaternion)}M.group.visible=K&&Je<.992&&oe>0,d.update(J,ie,K?1-Je:0,lt),d.mesh.position.set(0,0,-Et*ie-11.2),C.update(J,K?(1-Je)*oe:0,et,re,Q,j,Et*7,pt),u.position.copy(N),u.material.uniforms.time.value=J,R.update(fe,J,Je,De),x.update(J,st,Je*.8+re*.19,De*(.24+re*.76)+re*.12),f.render(r,a,J,I,ne,et,De,re,fe,Je,1-oe,Q,j,X)}return{render:q,resize:L,loaded:U,reduce(){G<=.64||(G=Math.max(.62,G*.8),L())},dispose(){y=!0,xu(r),f.dispose(),i.dispose()}}}const Au=Object.freeze(Object.defineProperty({__proto__:null,createScene:Eu},Symbol.toStringTag,{value:"Module"}));export{hi as R,Au as s};

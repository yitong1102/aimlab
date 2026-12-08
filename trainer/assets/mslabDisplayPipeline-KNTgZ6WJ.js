/*! © 2026 MsTOP 毫准。保留所有权利。未经书面许可不得复制、修改、传播，或用于训练人工智能模型。第三方开源组件按各自许可证使用。 */
function e(e,t){return y(e- -676,t)}(function(e,t){let n=e();function r(e,t){return y(t-580,e)}for(;;)try{if(parseInt(r(809,834))/1*(parseInt(r(848,824))/2)+parseInt(r(855,829))/3+-parseInt(r(903,879))/4+-parseInt(r(860,833))/5*(parseInt(r(852,878))/6)+parseInt(r(862,855))/7+parseInt(r(891,882))/8+parseInt(r(882,895))/9===t)break;n.push(n.shift())}catch{n.push(n.shift())}})(b,630122);import{$t as t,An as n,B as r,Bt as i,C as a,K as o,On as s,Ot as c,Pn as l,Tt as u,Zt as d,g as f,kn as p,ln as m,on as h,vt as g,w as _,wn as v}from"./three.module-DHffwg_D.js";function y(e,t){return e-=241,b()[e]}function b(){let e=[`material`,`_pixelRatio`,`depth`,`15890PAtrkN`,`59929doXkAo`,`clearAlpha`,`scene`,`_outputColorSpace`,`setOp`,`copyPass`,`camera`,`getRenderTarget`,`srgb`,`max`,`autoClear`,`setAttribute`,`dispose`,`getDelta`,`_width`,`enabled`,`renderTarget1`,`uniforms`,`renderToScreen`,`autoClearDepth`,`getClearAlpha`,`3468290ZVQcRM`,`unspecified`,`clone`,`writeBuffer`,`stencil`,`getContext`,`setFunc`,`readBuffer`,`clearColor`,`buffers`,`_height`,`color`,`CUSTOM_TONE_MAPPING`,`dataset`,`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,`setSize`,`tan`,`width`,`defines`,`setClearColor`,`_fsQuad`,`radToDeg`,`has`,`438dRUZvf`,`1551880uIZsvo`,`colorPipeline`,`getTransfer`,`22160oCgpYz`,`setClearAlpha`,`timer`,`setLocked`,`addPass`,`toneMapping`,`_toneMapping`,`EQUAL`,`render`,`name`,`precision`,`inverse`,`passes`,`1017558gwQmFB`,`overrideMaterial`,`clear`,`textureID`,`extensions`,`_mesh`,`insertPass`,`setRenderTarget`,`set`,`2ROUPLa`,`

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

		}`,`
  precision highp float;
  uniform sampler2D tDiffuse;
  uniform float noiseStrength;
  uniform float noiseSeed;
  varying vec2 vUv;
  #include <tonemapping_pars_fragment>
  #include <colorspace_pars_fragment>

  float pixelNoise(vec2 pixel,float seed){
    vec3 value=fract(vec3(pixel.xyx)*0.1031+seed*0.000137);
    value+=dot(value,value.yzx+33.33);
    return fract((value.x+value.y)*value.z);
  }

  void main(){
    gl_FragColor=texture2D(tDiffuse,vUv);
    #ifdef LINEAR_TONE_MAPPING
      gl_FragColor.rgb=LinearToneMapping(gl_FragColor.rgb);
    #elif defined(REINHARD_TONE_MAPPING)
      gl_FragColor.rgb=ReinhardToneMapping(gl_FragColor.rgb);
    #elif defined(CINEON_TONE_MAPPING)
      gl_FragColor.rgb=CineonToneMapping(gl_FragColor.rgb);
    #elif defined(ACES_FILMIC_TONE_MAPPING)
      gl_FragColor.rgb=ACESFilmicToneMapping(gl_FragColor.rgb);
    #elif defined(AGX_TONE_MAPPING)
      gl_FragColor.rgb=AgXToneMapping(gl_FragColor.rgb);
    #elif defined(NEUTRAL_TONE_MAPPING)
      gl_FragColor.rgb=NeutralToneMapping(gl_FragColor.rgb);
    #elif defined(CUSTOM_TONE_MAPPING)
      gl_FragColor.rgb=CustomToneMapping(gl_FragColor.rgb);
    #endif
    #ifdef SRGB_TRANSFER
      gl_FragColor=sRGBTransferOETF(gl_FragColor);
    #endif
    float noise=(pixelNoise(gl_FragCoord.xy,noiseSeed)*2.0-1.0)*noiseStrength;
    gl_FragColor.rgb=clamp(gl_FragColor.rgb+vec3(noise),0.0,1.0);
  }
`,`renderer`,`needsSwap`,`1736565tGZgWy`];return b=function(){return e},b()}var x={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},S=class{constructor(){function e(e,t){return y(e- -30,t)}this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this[e(287,269)]=!1,this.renderToScreen=!1}[e(-386,-384)](){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}[e(-410,-404)](){}},C=new i(-1,1,1,-1,0,1),w=new class extends f{constructor(){super(),this.setAttribute(`position`,new r([-1,3,0,-1,-1,0,3,-1,0],3));function e(e,t){return y(t- -96,e)}this[e(144,169)](`uv`,new r([0,2,0,0,2,0],2))}},T=class{constructor(e){function t(e,t){return y(t- -424,e)}this[t(-111,-104)]=new c(w,e)}dispose(){this._mesh.geometry.dispose()}[e(-366,-329)](e){function t(e,t){return y(t-780,e)}e[t(1129,1090)](this._mesh,C)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},E=class extends S{constructor(e,t=`tDiffuse`){super();function n(e,t){return y(t-422,e)}this[n(756,740)]=t,this.uniforms=null,this.material=null,e instanceof m?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=s.clone(e[n(676,693)]),this.material=new m({name:e.name===void 0?n(694,698):e[n(706,733)],defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new T(this.material)}[e(-366,-345)](e,t,n){function r(e,t){return y(t-735,e)}this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad[r(981,985)]=this.material,this[r(987,1007)]?(e[r(1005,977)](null),this[r(1015,1030)].render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad[r(1081,1045)](e))}dispose(){function e(e,t){return y(t-46,e)}this.material[e(351,312)](),this._fsQuad.dispose()}},D=class extends S{constructor(e,t){function n(e,t){return y(t-111,e)}super(),this.scene=e,this[n(394,371)]=t,this.clear=!0,this[n(323,359)]=!1,this[n(393,424)]=!1}[e(-366,-335)](e,t,n){let r=e[a(337,347)](),i=e.state;function a(e,t){return y(t-67,e)}i[a(365,351)].color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers[a(320,353)][a(337,372)](!0),i.buffers.depth.setLocked(!0);let o,s;this.inverse?(o=0,s=1):(o=1,s=0),i.buffers.stencil.setTest(!0),i.buffers.stencil[a(337,325)](r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil[a(383,348)](r.ALWAYS,o,4294967295),i[a(353,351)][a(343,346)].setClear(s),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e[a(295,309)](t),this.clear&&e.clear(),e.render(this.scene,this[a(294,327)]),i.buffers.color[a(387,372)](!1),i.buffers[a(339,319)].setLocked(!1),i[a(358,351)].color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil[a(366,372)](!1),i[a(313,351)][a(368,346)][a(386,348)](r.EQUAL,1,4294967295),i[a(371,351)][a(328,346)].setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil[a(362,372)](!0)}},O=class extends S{constructor(){super(),this.needsSwap=!1}render(e){function t(e,t){return y(t-680,e)}e.state.buffers.stencil[t(1021,985)](!1),e.state.buffers.stencil.setTest(!1)}},k=class{constructor(e,t){this.renderer=e;function r(e,t){return y(e-103,t)}if(this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new n);this._width=i.width,this._height=i.height,t=new l(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:o}),t.texture[r(414,395)]=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t[r(380,412)](),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new E(x),this.copyPass.material.blending=0,this[r(407,379)]=new v}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}[e(-370,-359)](e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}[e(-435,-414)](e,t){this.passes.splice(t,0,e);function n(e,t){return y(t- -916,e)}e.setSize(this._width*this._pixelRatio,this._height*this[n(-634,-665)])}removePass(e){function t(e,t){return y(e- -657,t)}let n=this[t(-343,-313)].indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n][t(611,624)])return!1;function t(e,t){return y(t-355,e)}return!0}[e(-366,-400)](e){this.timer.update(),e===void 0&&(e=this.timer[r(228,219)]());let t=this.renderer[r(222,248)](),n=!1;function r(e,t){return y(e- -39,t)}for(let t=0,i=this[r(275,306)].length;t<i;t++){let i=this[r(275,268)][t];if(i[r(230,201)]!==!1){if(i.renderToScreen=this[r(233,242)]&&this.isLastEnabledPass(t),i.render(this.renderer,this[r(239,255)],this[r(243,283)],e,n),i.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this[r(220,194)].render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t[r(270,296)],1,4294967295)}this.swapBuffers()}D!==void 0&&(i instanceof D?n=!0:i instanceof O&&(n=!1))}}this[r(208,230)].setRenderTarget(t)}reset(e){if(e===void 0){let r=this.renderer.getSize(new n);this._pixelRatio=this.renderer.getPixelRatio(),this._width=r[t(506,505)],this._height=r.height,e=this[t(491,483)].clone(),e.setSize(this[t(517,481)]*this._pixelRatio,this[t(490,498)]*this[t(488,464)])}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e;function t(e,t){return y(t-213,e)}this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this[i(-403,-430)]=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this[i(-401,-399)][i(-381,-392)](n,r),this.renderTarget2.setSize(n,r);function i(e,t){return y(e- -671,t)}for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1[e(320,336)]();function e(e,t){return y(t-70,e)}this.renderTarget2.dispose(),this.copyPass.dispose()}},A={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:e(-431,-397)},j=class extends S{constructor(){super(),this.isOutputPass=!0,this.uniforms=s.clone(A.uniforms);function e(e,t){return y(t- -989,e)}this[e(-759,-739)]=new t({name:A.name,uniforms:this.uniforms,vertexShader:A.vertexShader,fragmentShader:A.fragmentShader}),this._fsQuad=new T(this[e(-735,-739)]),this[e(-722,-732)]=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture;function r(e,t){return y(e- -928,t)}this[r(-657,-691)].toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e[r(-621,-590)],this.material.defines={},_[r(-627,-658)](this._outputColorSpace)===r(-666,-664)&&(this[r(-678,-718)].defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this[r(-620,-627)]===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material[r(-635,-596)].NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines[r(-641,-614)]=``),this.material.needsUpdate=!0),this[r(-656,-636)]===!0?(e[r(-686,-687)](null),this._fsQuad.render(e)):(e[r(-686,-712)](t),this.clear&&e.clear(e.autoClearColor,e[r(-655,-662)],e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose();function e(e,t){return y(t-797,e)}this[e(1058,1092)].dispose()}},M=class extends S{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new a}render(e,t,n){let r=e.autoClear;function i(e,t){return y(t-973,e)}e.autoClear=!1;let a,o;this.overrideMaterial!==null&&(o=this[i(1216,1229)][i(1284,1289)],this.scene.overrideMaterial=this.overrideMaterial),this[i(1239,1256)]!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e[i(1258,1247)]())),this[i(1199,1228)]!==null&&(a=e.getClearAlpha(),e[i(1288,1276)](this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this[i(1265,1245)]?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this[i(1253,1256)]!==null&&e[i(1277,1267)](this._oldClearColor),this[i(1196,1228)]!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e[i(1221,1237)]=r}},N={name:`FXAAShader`,uniforms:{tDiffuse:{value:null},resolution:{value:new n(1/1024,1/512)}},vertexShader:e(-387,-398),fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`},P=1/255,F=(t,n)=>u[e(-380,-370)](2*Math.atan(Math[e(-385,-361)](u.degToRad(t)/2)/Math.max(.1,n))),I=e(-430,-444);function L(e){e.uniforms.noiseStrength={value:P},e.uniforms.noiseSeed={value:0},e.material.uniforms=e.uniforms,e[t(-96,-72)].fragmentShader=I,e.material[t(-34,-27)]=`highp`,e[t(-96,-100)].needsUpdate=!0;function t(e,t){return y(e- -346,t)}return e}function R(e=!0){let t=new E(N);return t.enabled=e,t}function z(e,t,n){function r(e,t){return y(e- -221,t)}(e.uniforms?.resolution?.value)?.[r(22,1)](1/Math.max(1,t),1/Math.max(1,n))}function B(e,t){let r=t.getDrawingBufferSize(new n);z(e,r.x,r.y)}function V(e,t,n,r,i,a=!1){e.outputColorSpace=h,e.toneMapping=0;let s=e.capabilities.isWebGL2||e[_(-621,-632)][_(-643,-627)](`OES_texture_half_float`),c=new l(Math.max(1,r),Math[_(-677,-707)](1,i),{type:s?o:p,format:d,colorSpace:g,depthBuffer:!0,stencilBuffer:a,samples:0});c.texture.name=s?`MsLab HalfFloat Linear Render Buffer`:`MsLab Compatibility Render Buffer`;let u=new k(e,c);u.setPixelRatio(1),u.setSize(Math.max(1,r),Math[_(-677,-710)](1,i)),u.addPass(new M(t,n));let f=R(!0);z(f,r,i),u[_(-634,-598)](f);let m=L(new j);u.addPass(m);function _(e,t){return y(e- -940,t)}let v=e=>c.stencilBuffer===e?!1:(c.stencilBuffer=e,u.renderTarget2.stencilBuffer=e,c.dispose(),u.renderTarget2.dispose(),!0);return e.domElement.dataset[_(-640,-613)]=`srgb-half-float-highp-dither`,e.domElement[_(-652,-656)].renderTargetType=s?`half-float`:`compatibility`,{composer:u,fxaaPass:f,outputPass:m,halfFloat:s,setSize:(e,t)=>{function n(e,t){return y(t- -769,e)}let r=Math.max(1,e),i=Math[n(-529,-506)](1,t);u[n(-463,-479)](r,i),z(f,r,i)},setStencilEnabled:v}}export{F as a,k as c,B as i,S as l,V as n,M as o,R as r,j as s,L as t};
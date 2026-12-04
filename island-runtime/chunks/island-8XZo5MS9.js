const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./pocketOrbitShuttle-BOqqYnOa.js","./three-ChUuVcOU.js","./shared-C-DZESF8.js"])))=>i.map(i=>d[i]);
import{M as D,O as Cs,B as oe,F as N,S as re,U as Je,V as ee,W as $e,H as Qe,N as Ps,T as _s,R as As,C as ks,a as Rs,L as Es,b as Ds,c as Is,A as Xo,d as Bs,e as Fs,f as Os,g as I,h as b,i as Pe,j as J,k as Ls,l as Bt,P as Yo,m as Po,n as Gs,o as _o,p as Vt,q as Ns,r as _e,s as st,t as Ct,u as Oe,v as nt,w as Us,D as at,x as pe,y as yt,z as Ws,E as uo,G as it,I as Gt,J as Hs,K as Vs,Q as Ao,X as qs,Y as qt,Z as ho,_ as js,$ as $o,a0 as j,a1 as Ce,a2 as po,a3 as Qo,a4 as Ko,a5 as Zo,a6 as Ye,a7 as Xs,a8 as ko,a9 as Ys,aa as Nt,ab as $s,ac as Ro,ad as Qs,ae as Ks,af as Zs,ag as Js,ah as en,ai as tn,aj as $t,ak as on,al as sn,am as Qt,an as nn}from"./three-ChUuVcOU.js";import{d as ve,_ as an,r as rn,a as so,c as ln,Q as cn}from"./shared-C-DZESF8.js";const Ft={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class rt{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const dn=new Cs(-1,1,1,-1,0,1);class fn extends oe{constructor(){super(),this.setAttribute("position",new N([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new N([0,2,0,0,2,0],2))}}const un=new fn;class mo{constructor(e){this._mesh=new D(un,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,dn)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class hn extends rt{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof re?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Je.clone(e.uniforms),this.material=new re({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new mo(this.material)}render(e,t,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Eo extends rt{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,o){const a=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let n,r;this.inverse?(n=0,r=1):(n=1,r=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),i.buffers.stencil.setFunc(a.ALWAYS,n,4294967295),i.buffers.stencil.setClear(r),i.buffers.stencil.setLocked(!0),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(a.EQUAL,1,4294967295),i.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),i.buffers.stencil.setLocked(!0)}}class pn extends rt{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class mn{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const o=e.getSize(new ee);this._width=o.width,this._height=o.height,t=new $e(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Qe}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new hn(Ft),this.copyPass.material.blending=Ps,this.timer=new _s}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let o=!1;for(let a=0,i=this.passes.length;a<i;a++){const n=this.passes[a];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,o),n.needsSwap){if(o){const r=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}Eo!==void 0&&(n instanceof Eo?o=!0:n instanceof pn&&(o=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const o=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(o,a),this.renderTarget2.setSize(o,a);for(let i=0;i<this.passes.length;i++)this.passes[i].setSize(o,a)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const At={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class gn extends rt{constructor(){super(),this.isOutputPass=!0,this.uniforms=Je.clone(At.uniforms),this.material=new As({name:At.name,uniforms:this.uniforms,vertexShader:At.vertexShader,fragmentShader:At.fragmentShader}),this._fsQuad=new mo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ks.getTransfer(this._outputColorSpace)===Rs&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Es?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ds?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Is?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Xo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Bs?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Fs?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Os&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class vn extends rt{constructor(e,t,o=null,a=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=o,this.clearColor=a,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new I}render(e,t,o){const a=e.autoClear;e.autoClear=!1;let i,n;this.overrideMaterial!==null&&(n=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:o),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=n),e.autoClear=a}}const wn={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new I(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class et extends rt{constructor(e,t=1,o,a){super(),this.strength=t,this.radius=o,this.threshold=a,this.resolution=e!==void 0?new ee(e.x,e.y):new ee(256,256),this.clearColor=new I(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);this.renderTargetBright=new $e(i,n,{type:Qe,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const l=new $e(i,n,{type:Qe,depthBuffer:!1});l.texture.name="UnrealBloomPass.h"+f,l.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(l);const d=new $e(i,n,{type:Qe,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),i=Math.round(i/2),n=Math.round(n/2)}const r=wn;this.highPassUniforms=Je.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new re({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const c=[6,10,14,18,22];i=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new ee(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new b(1,1,1),new b(1,1,1),new b(1,1,1),new b(1,1,1),new b(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Je.clone(Ft.uniforms),this.blendMaterial=new re({uniforms:this.copyUniforms,vertexShader:Ft.vertexShader,fragmentShader:Ft.fragmentShader,premultipliedAlpha:!0,blending:Pe,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new I,this._oldClearAlpha=1,this._basic=new J,this._fsQuad=new mo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let o=Math.round(e/2),a=Math.round(t/2);this.renderTargetBright.setSize(o,a);for(let i=0;i<this.nMips;i++)this.renderTargetsHorizontal[i].setSize(o,a),this.renderTargetsVertical[i].setSize(o,a),this.separableBlurMaterials[i].uniforms.invSize.value=new ee(1/o,1/a),o=Math.round(o/2),a=Math.round(a/2)}render(e,t,o,a,i){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const n=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),i&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=o.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let r=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[c].uniforms.direction.value=et.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=et.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),r=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,i&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=n}_getSeparableBlurMaterial(e){const t=[],o=e/3;for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(o*o))/o);const a=[],i=[];for(let n=1;n<e;n+=2){const r=t[n],c=n+1<e?t[n+1]:0,u=r+c;a.push((n*r+(n+1)*c)/u),i.push(u)}return new re({defines:{KERNEL_PAIRS:a.length},uniforms:{colorTexture:{value:null},invSize:{value:new ee(.5,.5)},direction:{value:new ee(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:a},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new re({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}et.BlurDirectionX=new ee(1,0);et.BlurDirectionY=new ee(0,1);class xn extends D{constructor(e,t={}){super(e),this.isWater=!0;const o=this,a=t.textureWidth!==void 0?t.textureWidth:512,i=t.textureHeight!==void 0?t.textureHeight:512,n=t.clipBias!==void 0?t.clipBias:0,r=t.alpha!==void 0?t.alpha:1,c=t.time!==void 0?t.time:0,u=t.waterNormals!==void 0?t.waterNormals:null,f=t.sunDirection!==void 0?t.sunDirection:new b(.70707,.70707,0),l=new I(t.sunColor!==void 0?t.sunColor:16777215),d=new I(t.waterColor!==void 0?t.waterColor:8355711),h=t.eye!==void 0?t.eye:new b(0,0,0),m=t.distortionScale!==void 0?t.distortionScale:20,p=t.side!==void 0?t.side:Ls,g=t.fog!==void 0?t.fog:!1,v=new Gs,x=new b,w=new b,z=new b,_=new Bt,S=new b(0,0,-1),M=new _o,T=new b,A=new b,F=new _o,Y=new Bt,R=new Yo,H=new $e(a,i,{type:Qe}),$={name:"MirrorShader",uniforms:Je.merge([Po.fog,Po.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new Bt},sunColor:{value:new I(8355711)},sunDirection:{value:new b(.70707,.70707,0)},eye:{value:new b},waterColor:{value:new I(5592405)}}]),vertexShader:`
				uniform mat4 textureMatrix;
				uniform float time;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				#include <common>
				#include <fog_pars_vertex>
				#include <shadowmap_pars_vertex>
				#include <logdepthbuf_pars_vertex>

				void main() {
					mirrorCoord = modelMatrix * vec4( position, 1.0 );
					worldPosition = mirrorCoord.xyzw;
					mirrorCoord = textureMatrix * mirrorCoord;
					vec4 mvPosition =  modelViewMatrix * vec4( position, 1.0 );
					gl_Position = projectionMatrix * mvPosition;

				#include <beginnormal_vertex>
				#include <defaultnormal_vertex>
				#include <logdepthbuf_vertex>
				#include <fog_vertex>
				#include <shadowmap_vertex>
			}`,fragmentShader:`
				uniform sampler2D mirrorSampler;
				uniform float alpha;
				uniform float time;
				uniform float size;
				uniform float distortionScale;
				uniform sampler2D normalSampler;
				uniform vec3 sunColor;
				uniform vec3 sunDirection;
				uniform vec3 eye;
				uniform vec3 waterColor;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				vec4 getNoise( vec2 uv ) {
					vec2 uv0 = ( uv / 103.0 ) + vec2(time / 17.0, time / 29.0);
					vec2 uv1 = uv / 107.0-vec2( time / -19.0, time / 31.0 );
					vec2 uv2 = uv / vec2( 8907.0, 9803.0 ) + vec2( time / 101.0, time / 97.0 );
					vec2 uv3 = uv / vec2( 1091.0, 1027.0 ) - vec2( time / 109.0, time / -113.0 );
					vec4 noise = texture2D( normalSampler, uv0 ) +
						texture2D( normalSampler, uv1 ) +
						texture2D( normalSampler, uv2 ) +
						texture2D( normalSampler, uv3 );
					return noise * 0.5 - 1.0;
				}

				void sunLight( const vec3 surfaceNormal, const vec3 eyeDirection, float shiny, float spec, float diffuse, inout vec3 diffuseColor, inout vec3 specularColor ) {
					vec3 reflection = normalize( reflect( -sunDirection, surfaceNormal ) );
					float direction = max( 0.0, dot( eyeDirection, reflection ) );
					specularColor += pow( direction, shiny ) * sunColor * spec;
					diffuseColor += max( dot( sunDirection, surfaceNormal ), 0.0 ) * sunColor * diffuse;
				}

				#include <common>
				#include <packing>
				#include <bsdfs>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <lights_pars_begin>
				#include <shadowmap_pars_fragment>
				#include <shadowmask_pars_fragment>

				void main() {

					#include <logdepthbuf_fragment>
					vec4 noise = getNoise( worldPosition.xz * size );
					vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );

					vec3 diffuseLight = vec3(0.0);
					vec3 specularLight = vec3(0.0);

					vec3 worldToEye = eye-worldPosition.xyz;
					vec3 eyeDirection = normalize( worldToEye );
					sunLight( surfaceNormal, eyeDirection, 100.0, 2.0, 0.5, diffuseLight, specularLight );

					float distance = length(worldToEye);

					vec2 distortion = surfaceNormal.xz * ( 0.001 + 1.0 / distance ) * distortionScale;
					vec3 reflectionSample = vec3( texture2D( mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion ) );

					float theta = max( dot( eyeDirection, surfaceNormal ), 0.0 );
					float rf0 = 0.02;
					float reflectance = rf0 + ( 1.0 - rf0 ) * pow( ( 1.0 - theta ), 5.0 );
					vec3 scatter = max( 0.0, dot( surfaceNormal, eyeDirection ) ) * waterColor;
					vec3 albedo = mix( ( sunColor * diffuseLight * 0.3 + scatter ) * getShadowMask(), reflectionSample + specularLight, reflectance );
					vec3 outgoingLight = albedo;
					gl_FragColor = vec4( outgoingLight, alpha );

					#include <tonemapping_fragment>
					#include <colorspace_fragment>
					#include <fog_fragment>	
				}`},C=new re({name:$.name,uniforms:Je.clone($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,lights:!0,side:p,fog:g});C.uniforms.mirrorSampler.value=H.texture,C.uniforms.textureMatrix.value=Y,C.uniforms.alpha.value=r,C.uniforms.time.value=c,C.uniforms.normalSampler.value=u,C.uniforms.sunColor.value=l,C.uniforms.waterColor.value=d,C.uniforms.sunDirection.value=f,C.uniforms.distortionScale.value=m,C.uniforms.eye.value=h,o.material=C,o.onBeforeRender=function(E,O,U){if(w.setFromMatrixPosition(o.matrixWorld),z.setFromMatrixPosition(U.matrixWorld),_.extractRotation(o.matrixWorld),x.set(0,0,1),x.applyMatrix4(_),T.subVectors(w,z),T.dot(x)>0)return;T.reflect(x).negate(),T.add(w),_.extractRotation(U.matrixWorld),S.set(0,0,-1),S.applyMatrix4(_),S.add(z),A.subVectors(w,S),A.reflect(x).negate(),A.add(w),R.position.copy(T),R.up.set(0,1,0),R.up.applyMatrix4(_),R.up.reflect(x),R.lookAt(A),R.far=U.far,R.updateMatrixWorld(),R.projectionMatrix.copy(U.projectionMatrix),Y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),Y.multiply(R.projectionMatrix),Y.multiply(R.matrixWorldInverse),v.setFromNormalAndCoplanarPoint(x,w),v.applyMatrix4(R.matrixWorldInverse),M.set(v.normal.x,v.normal.y,v.normal.z,v.constant);const B=R.projectionMatrix;F.x=(Math.sign(M.x)+B.elements[8])/B.elements[0],F.y=(Math.sign(M.y)+B.elements[9])/B.elements[5],F.z=-1,F.w=(1+B.elements[10])/B.elements[14],M.multiplyScalar(2/M.dot(F)),B.elements[2]=M.x,B.elements[6]=M.y,B.elements[10]=M.z+1-n,B.elements[14]=M.w,h.setFromMatrixPosition(U.matrixWorld);const Q=E.getRenderTarget(),fe=E.xr.enabled,Ae=E.shadowMap.autoUpdate;o.visible=!1,E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(H),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(O,R),o.visible=!0,E.xr.enabled=fe,E.shadowMap.autoUpdate=Ae,E.setRenderTarget(Q);const be=U.viewport;be!==void 0&&E.state.viewport(be)}}}const tt=[26,20],Fe=-42,me=-.45,ie=[-16.4,7.85],Jo=2.41,es=.32;function ge(s){return()=>(s=Math.imul(1664525,s)+1013904223|0,(s>>>0)/4294967296)}function ts(s){return 1+.074*Math.sin(s*3+.7)+.086*Math.cos(s*5-.58)+.031*Math.sin(s*11+.52)+.018*Math.cos(s*19)}function Re(s,e=1){const t=ts(s)*e;return[Math.cos(s)*tt[0]*t,Math.sin(s)*tt[1]*t]}function ye(s,e){const t=s/tt[0],o=e/tt[1];return Math.hypot(t,o)/ts(Math.atan2(o,t))}function ht(s,e,t,o,a){return Math.exp(-(((s-t[0])/o)**2+((e-t[1])/a)**2))}const Ut=Re(Jo),Xe=[Ut[0]-ie[0],Ut[1]-ie[1]];function yn(s,e){const t=Math.max(0,Math.min(1.1,((s-ie[0])*Xe[0]+(e-ie[1])*Xe[1])/(Xe[0]**2+Xe[1]**2))),o=ie[0]+Xe[0]*t,a=ie[1]+Xe[1]*t;return Math.exp(-((s-o)**2+(e-a)**2)/1.16)}function k(s,e){const t=ht(s,e,ve.observatory.landmark,7.1,5.8)*3.7,o=ht(s,e,ve["pocket-orbit"].landmark,5.3,5.9)*1.75,a=ht(s,e,[-19.1,-5.7],7.4,5.5)*1.15,i=ht(s,e,[15.6,10],6.8,5.5)*.61,n=ht(s,e,ie,3.9,3.3)*1.9+yn(s,e)*.92;return .42+Math.sin(s*.19+e*.24)*.29+Math.cos(e*.31-s*.12)*.32+Math.sin(s*.36+e*.18)*.15+t+o+a+i-n}function os(){const s=Math.atan2(-ie[1],-ie[0]);return[-.95,1.05].map(e=>{const t=s+e;for(let o=1.5;o<9;o+=.1){const a=ie[0]+Math.cos(t)*o,i=ie[1]+Math.sin(t)*o;if(k(a,i)>me+.15)return[a+Math.cos(t)*.55,i+Math.sin(t)*.55]}return[ie[0]+Math.cos(t)*4,ie[1]+Math.sin(t)*4]})}const pt={cyan:"#27cfe3",violet:"#676bdb",magenta:"#bd4f91",indigo:"#172b78",gold:"#d6aa63"},bn=()=>`
  uniform vec3 uDreamOceanCyan;
  uniform vec3 uDreamOceanViolet;
  uniform vec3 uDreamOceanMagenta;
  uniform vec3 uDreamOceanIndigo;
  uniform vec3 uDreamOceanGold;
  uniform float uDreamOceanBandScale;
  uniform float uDreamOceanTint;
  uniform float uDreamOceanGlint;
  uniform float clock;
  uniform vec3 uSplash[5];
  ${lt}
  ${go}


  vec3 applyDreamOceanColor(vec3 baseColor, vec3 p, float t) {
    // Meander the currents so their crests curl instead of ruling straight lines across the sea.
    p.xz += (vec2(layers(p.xz * .018 + t * .02), layers(p.xz * .018 - 9.0 - t * .015)) - .5) * 46.0;
    float warp = sin((p.x + p.z) * 0.006 + t * 0.09) * 1.35;
    float a = sin((p.x * 0.018 + p.z * 0.035) * uDreamOceanBandScale + t * 0.31 + warp) * 0.5 + 0.5;
    float b = sin((p.x * -0.041 + p.z * 0.016) * uDreamOceanBandScale + t * 0.23 - warp * 0.7) * 0.5 + 0.5;
    float c = sin((p.x * 0.029 + p.z * -0.052) * uDreamOceanBandScale + t * 0.17 + 1.7 + warp * 0.4) * 0.5 + 0.5;
    float d = sin((p.x * 0.061 + p.z * 0.024) * uDreamOceanBandScale - t * 0.27 + 4.1) * 0.5 + 0.5;
    float grain = sin(p.x * 0.13 - p.z * 0.09 + t * 0.38) * 0.5 + 0.5;
    float glint = smoothstep(0.94, 1.0, a) * 0.18;
    vec3 cool = mix(uDreamOceanCyan, uDreamOceanViolet, smoothstep(0.18, 0.88, b));
    vec3 warm = mix(uDreamOceanMagenta, uDreamOceanGold, smoothstep(0.34, 0.96, a));
    vec3 tint = mix(cool, warm, smoothstep(0.42, 0.94, c));
    tint = mix(tint, mix(uDreamOceanIndigo, uDreamOceanCyan, d), 0.18 + d * 0.14);
    float flow = smoothstep(0.18, 0.92, max(max(a, c), d));
    float wash = uDreamOceanTint * (0.12 + flow * 0.34) * (0.72 + grain * 0.28);
    vec3 color = mix(baseColor, tint, wash);
    color += uDreamOceanGold * glint * uDreamOceanGlint * .35;
    color += uDreamOceanCyan * smoothstep(0.9, 1.0, a) * 0.008;
    color += uDreamOceanMagenta * smoothstep(0.94, 1.0, d) * 0.005;
    return color;
  }
`;function Mn(){const s=document.createElement("canvas");s.width=s.height=64;const e=s.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,.9)"),t.addColorStop(.5,"rgba(255,255,255,.3)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Oe(s)}function Sn(s,e,t,o,a){const i=new Vt().load(new URL("./island-media/water-normals.jpg",document.baseURI).href);i.wrapS=i.wrapT=Ns;const n=new xn(new _e(1400,1400),{textureWidth:t?512:4,textureHeight:t?512:4,waterNormals:i,sunDirection:a.clone().normalize(),sunColor:"#5a66a0",waterColor:"#04122a",distortionScale:3.2,alpha:1,fog:!1});n.name="Dream Ocean",n.rotation.x=-Math.PI/2,n.position.y=Fe,n.receiveShadow=!0;const r=n.material;r.uniforms.size.value=2.6;const c={uDreamOceanCyan:{value:new I(pt.cyan)},uDreamOceanViolet:{value:new I(pt.violet)},uDreamOceanMagenta:{value:new I(pt.magenta)},uDreamOceanIndigo:{value:new I(pt.indigo)},uDreamOceanGold:{value:new I(pt.gold)},uDreamOceanBandScale:{value:3.2},uDreamOceanTint:{value:.46},uDreamOceanGlint:{value:1},clock:e,uSplash:{value:o.slice(0,5)},uReflect:{value:t?1:0}};if(Object.assign(r.uniforms,c),r.fragmentShader=r.fragmentShader.replace("void main() {",`${bn()}
 uniform float uReflect;
 void main() {`).replace("vec3 reflectionSample = vec3(","vec3 reflectionSample = uReflect * vec3(").replace("#include <tonemapping_fragment>",`
      vec3 p = worldPosition.xyz;
      // Lighter devices have no mirror; the night horizon stands in for it.
      vec3 mirrored = reflect(-eyeDirection, surfaceNormal);
      mirrored.y = abs(mirrored.y);
      vec3 sky = nightHorizon(mirrored, clock);
      vec3 base = mix(gl_FragColor.rgb, gl_FragColor.rgb + sky * reflectance * 1.6, 1.0 - uReflect * .6);
      vec3 color = applyDreamOceanColor(base, p + vec3(surfaceNormal.x, 0.0, surfaceNormal.z) * 2.6, time * .55);
      // White water and rings where each waterfall lands.
      float churn = layers(p.xz * .7 + time * .4);
      for (int i = 0; i < 5; i++) {
        float r = length(p.xz - uSplash[i].xz);
        float rings = .5 + .5 * sin(r * 2.6 - time * 3.2 + surfaceNormal.x * 3.0);
        float foam = exp(-r * .42) * (.55 + .45 * rings) * smoothstep(.25, .7, churn + exp(-r * .8));
        color += vec3(.55, .72, .85) * foam * 1.6;
      }
      // Far water melts into the same horizon as the sky.
      float haze = smoothstep(140.0, 560.0, distance);
      color = mix(color, nightHorizon(-eyeDirection, clock), haze);
      // The island's moon shadow lands far below it, which is what shows how high it floats.
      color *= mix(.32, 1.0, getShadowMask());
      gl_FragColor = vec4(color, 1.0);
      #include <tonemapping_fragment>`),r.needsUpdate=!0,s.add(n),t){const l=n.onBeforeRender;let d=0;n.onBeforeRender=function(...h){(d++&1)===0&&l.apply(this,h)}}else n.onBeforeRender=()=>{};const u=Mn(),f=o.flatMap(l=>Array.from({length:9},(d,h)=>{const m=new st(new Ct({map:u,color:"#bcd6ff",transparent:!0,depthWrite:!1,toneMapped:!1,blending:Pe,opacity:0}));return s.add(m),{sprite:m,splash:l,phase:h/9}}));return()=>{r.uniforms.time.value=e.value;const l=e.value;for(const d of f){const h=(l*.22+d.phase)%1,m=d.phase*41.3,p=1+h*5.5;d.sprite.position.set(d.splash.x+Math.cos(m)*p,Fe+.6+h*6.5,d.splash.z+Math.sin(m)*p),d.sprite.scale.setScalar(3+h*9),d.sprite.material.opacity=Math.sin(h*Math.PI)*.2}}}const lt=`
  float hash(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * .1031);
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
  }
  float field(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1,0)), f.x),
      mix(hash(i + vec2(0,1)), hash(i + 1.0), f.x), f.y);
  }
  float layers(vec2 p) {
    float sum = .55 * field(p);
    p = mat2(1.71, 1.18, -1.18, 1.71) * p + 17.3;
    sum += .27 * field(p);
    p = mat2(1.52, 1.35, -1.35, 1.52) * p - 12.7;
    sum += .12 * field(p);
    return sum + .06 * field(p * 2.06 + 7.0);
  }
  float sat(float x) { return clamp(x, 0.0, 1.0); }
`,Ot=`
  varying vec2 coords;
  varying vec3 worldPoint;
  void main() {
    coords = uv;
    vec4 p = modelMatrix * vec4(position, 1.0);
    worldPoint = p.xyz;
    gl_Position = projectionMatrix * viewMatrix * p;
  }
`,go=`
  vec3 nightHorizon(vec3 d, float clock) {
    float elevation = d.y;
    float longitude = atan(d.x, -d.z);
    vec3 zenith = vec3(.0025, .003, .012);
    vec3 upper = vec3(.006, .008, .030);
    vec3 color = mix(upper, zenith, smoothstep(.05, .75, elevation));
    // The afterglow changes hue around the horizon: violet, magenta, rose behind the planet, teal.
    float hue = .5 + .5 * sin(longitude * 1.3 + .4);
    float hue2 = .5 + .5 * sin(longitude * 2.1 - 1.7);
    vec3 glow = mix(vec3(.10, .045, .22), vec3(.30, .085, .24), hue);
    glow = mix(glow, vec3(.035, .16, .22), hue2 * .55);
    float band = exp(-abs(elevation + .01) * 15.0);
    color += glow * band * .2;
    color += vec3(.42, .16, .30) * exp(-abs(elevation + .004) * 46.0) * (.06 + .09 * hue);

    vec2 cloudUV = vec2(longitude * 8.0 - clock * .009, elevation * 36.0);
    float fronts = layers(cloudUV + vec2(3.4, 1.4));
    float filaments = layers(cloudUV * vec2(.81, 1.38) + vec2(6.0, 4.4));
    float shelf = exp(-pow(abs(elevation + .016) / .084, 2.0));
    float distant = smoothstep(.37, .76, fronts) * shelf;
    float sheer = smoothstep(.54, .80, filaments) * exp(-pow(abs(elevation - .015) / .16, 2.0));
    vec3 cloudBody = vec3(.020, .022, .062);
    vec3 cloudRim = mix(glow, vec3(.20, .15, .30), .4);
    vec3 cloud = mix(cloudBody, cloudRim, smoothstep(.55, .92, fronts) * .6 + .08);
    return mix(color, cloud, distant * .62 + sheer * .12);
  }
`,zn=`
  float nsHash(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  vec3 nsHash3(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
  float nsNoise(vec3 p) {
    vec3 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(nsHash(i), nsHash(i + vec3(1, 0, 0)), f.x), mix(nsHash(i + vec3(0, 1, 0)), nsHash(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(nsHash(i + vec3(0, 0, 1)), nsHash(i + vec3(1, 0, 1)), f.x), mix(nsHash(i + vec3(0, 1, 1)), nsHash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
  }
  float nsFbm(vec3 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { v += nsNoise(p) * a; p = p * 2.03 + vec3(17.2, 11.3, 7.1); a *= 0.5; }
    return v;
  }
  vec3 nsPalette(float h) {
    h = fract(h) * 8.0;
    vec3 c0 = vec3(1.0, 0.66, 0.2), c1 = vec3(1.0, 0.38, 0.14), c2 = vec3(0.92, 0.25, 0.38), c3 = vec3(0.72, 0.18, 0.62);
    vec3 c4 = vec3(0.42, 0.2, 0.82), c5 = vec3(0.16, 0.36, 0.98), c6 = vec3(0.14, 0.7, 0.86), c7 = vec3(0.4, 0.92, 0.55);
    float f = fract(h);
    f = f * f * (3.0 - 2.0 * f);
    int k = int(floor(h));
    vec3 a = k == 0 ? c0 : k == 1 ? c1 : k == 2 ? c2 : k == 3 ? c3 : k == 4 ? c4 : k == 5 ? c5 : k == 6 ? c6 : c7;
    vec3 b = k == 0 ? c1 : k == 1 ? c2 : k == 2 ? c3 : k == 3 ? c4 : k == 4 ? c5 : k == 5 ? c6 : k == 6 ? c7 : c0;
    return mix(a, b, f);
  }
  float nsDust;
  float nsBody;
  vec3 nebulaGlow(vec3 d) {
    // River A arcs from high on the left down to the right horizon behind the island; river B
    // crosses it from the right, so the overview frames both.
    vec3 A = normalize(vec3(-.17, -.978, -.116)), B = normalize(vec3(.257, -.965, -.058));
    // Finer than Pocket Orbit's full-sky version: the overview frames only a strip of sky.
    vec3 g = d * 2.3;
    vec3 q = vec3(nsFbm(g * 1.7), nsFbm(g * 1.7 + vec3(5.2, 1.3, 2.8)), nsFbm(g * 1.7 + vec3(1.7, 9.2, 4.4)));
    float w = nsFbm(g * 2.2 + q * 1.8);
    float latA = dot(d, A) + (q.x - 0.5) * 0.7 + (w - 0.5) * 0.35;
    float latB = dot(d, B) + (q.y - 0.5) * 0.6;
    float riverA = exp(-latA * latA * 22.0);
    float riverB = exp(-latB * latB * 34.0) * 0.85;
    nsBody = max(riverA, riverB);
    float clouds = smoothstep(0.32, 0.76, w);
    float density = nsBody * clouds;
    float ridge = 1.0 - abs(2.0 * nsFbm(g * 5.5 + q * 2.4) - 1.0);
    float filaments = pow(ridge, 6.0) * nsBody;
    float dust = smoothstep(0.48, 0.74, nsFbm(g * 3.6 + q * 1.6 + 9.0)) * nsBody;
    nsDust = dust;
    vec3 e1 = normalize(cross(A, vec3(0.0, 0.0, 1.0))), e2 = cross(A, e1);
    float along = atan(dot(d, e2), dot(d, e1)) / 6.2832;
    vec3 f1 = normalize(cross(B, vec3(0.0, 1.0, 0.0))), f2 = cross(B, f1);
    float alongB = atan(dot(d, f2), dot(d, f1)) / 6.2832;
    vec3 colA = nsPalette(along * 5.0 + .1 + (q.z - 0.5) * 1.3 + (w - 0.5) * 0.6);
    vec3 colB = nsPalette(alongB * 4.0 + 0.45 + (q.x - 0.5) * 1.2);
    vec3 col = mix(colB, colA, smoothstep(0.0, 1.0, riverA / max(1e-3, riverA + riverB)));
    col = max(vec3(0.0), mix(vec3(dot(col, vec3(0.3, 0.59, 0.11))), col, 1.35));
    vec3 gas = col * (density * density * 0.85 + density * 0.1 + filaments * 0.26);
    gas += mix(col, vec3(1.0, 0.92, 0.78), 0.4) * pow(density, 3.0) * 0.8;
    gas += vec3(0.012, 0.007, 0.03) * exp(-latA * latA * 4.0) + vec3(0.003, 0.007, 0.018) * exp(-latB * latB * 6.0);
    return gas * (1.0 - dust * 0.85);
  }
  vec3 nsStarLayer(vec3 d, float scale, float density, float size, float t) {
    vec3 sp = d * scale;
    vec3 cell = floor(sp);
    float r = nsHash(cell);
    float lit = step(1.0 - density * (1.0 + nsBody * 2.2), r);
    vec3 jitter = nsHash3(cell) * 0.7 + 0.15;
    float dist = length(sp - (cell + jitter));
    float s = size * (0.55 + nsHash(cell + 3.1) * 0.9);
    float core = smoothstep(s, 0.0, dist);
    float temp = nsHash(cell + 7.7);
    vec3 tint = temp < 0.25 ? vec3(0.7, 0.82, 1.0) : temp < 0.7 ? vec3(1.0, 0.98, 0.95) : temp < 0.9 ? vec3(1.0, 0.86, 0.6) : vec3(1.0, 0.62, 0.45);
    float tw = 0.7 + 0.3 * sin(t * (0.8 + r * 2.0) + r * 40.0);
    return tint * lit * core * core * tw;
  }
  vec3 nebulaStars(vec3 d, float t) {
    vec3 stars = nsStarLayer(d, 140.0, 0.10, 0.36, t) * 1.8 + nsStarLayer(d, 300.0, 0.12, 0.36, t) * 1.1
      + nsStarLayer(d, 620.0, 0.14, 0.42, t) * 0.7;
    vec3 sp = d * 46.0;
    vec3 cell = floor(sp);
    if (nsHash(cell + 1.3) > 0.955) {
      vec3 c = cell + nsHash3(cell + 2.1) * 0.6 + 0.2;
      vec3 off = sp - c;
      float dist = length(off);
      vec3 up = abs(d.y) < 0.95 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
      vec3 ax = normalize(cross(d, up)), ay = cross(d, ax);
      float x = dot(off, ax), y = dot(off, ay);
      float spikes = (exp(-abs(x) * 70.0) * exp(-abs(y) * 7.0) + exp(-abs(y) * 70.0) * exp(-abs(x) * 7.0)) * 0.35;
      float glow = exp(-dist * 9.0) * 0.5 + exp(-dist * 34.0);
      float temp = nsHash(cell + 4.4);
      vec3 tint = temp < 0.4 ? vec3(0.75, 0.86, 1.0) : temp < 0.8 ? vec3(1.0, 0.97, 0.9) : vec3(1.0, 0.8, 0.55);
      stars += tint * (glow + spikes) * 1.4 * (0.85 + 0.15 * sin(t * 1.3 + temp * 20.0));
    }
    return stars * (1.0 - nsDust * 0.75);
  }
`,Tn=`
  #include <common>
  uniform float clock;
  varying vec3 worldPoint;
  ${lt}
  ${go}
  ${zn}

  // Occasional meteors: each slot fires once per period somewhere in the upper sky.
  float meteor(vec2 sky, float clock, float slot) {
    float period = 9.0 + slot * 4.7;
    float shift = clock / period + slot * .37;
    float id = floor(shift);
    float age = fract(shift) * period;
    float life = .85;
    if (age > life) return 0.0;
    vec2 seed = vec2(id, slot * 13.1);
    vec2 start = vec2(hash(seed) * 2.6 - 1.3, .24 + hash(seed + 4.2) * .34);
    vec2 heading = normalize(vec2(hash(seed + 7.7) > .5 ? 1.0 : -1.0, -.42 - hash(seed + 2.9) * .3));
    float progress = age / life;
    vec2 head = start + heading * progress * .42;
    vec2 rel = sky - head;
    float along = dot(rel, -heading);
    float across = abs(rel.x * heading.y - rel.y * heading.x);
    float trail = smoothstep(.16, 0.0, along) * step(0.0, along) * exp(-across * 900.0);
    float spark = exp(-length(rel) * 260.0);
    return (trail + spark) * sin(progress * 3.1416);
  }

  void main() {
    vec3 d = normalize(worldPoint - cameraPosition);
    float elevation = d.y;
    float longitude = atan(d.x, -d.z);
    vec3 color = nightHorizon(d, clock);

    // The gas and stars thin into the brighter horizon air.
    float air = smoothstep(-.02, .07, elevation);
    float starAir = smoothstep(-.01, .05, elevation);
    vec3 gas = nebulaGlow(d) * air * 2.1;
    // Roll off the densest cores so they stay coloured instead of clipping to white.
    gas /= 1.0 + max(gas.r, max(gas.g, gas.b)) * .75;
    color = color * (1.0 - nsDust * .35 * air) + gas;
    color += nebulaStars(d, clock) * starAir;
    vec2 sky = vec2(longitude, elevation);
    color += vec3(.85, .92, 1.0) * (meteor(sky, clock, 0.0) + meteor(sky, clock, 1.0)) * 2.2 * starAir;

    vec3 planetDirection = normalize(vec3(.026, .036, -1.0));
    vec3 right = normalize(vec3(1.0, 0.0, .026));
    vec3 up = normalize(cross(right, planetDirection));
    vec2 p = vec2(dot(d, right), dot(d, up)) / .078;
    if (dot(d, planetDirection) > .87 && length(p) < 2.45) {
      float radius = length(p);
      vec2 r = mat2(.956, -.293, .293, .956) * p;
      float ringRadius = length(vec2(r.x, r.y * 3.55));
      float ringBands = smoothstep(1.15, 1.23, ringRadius) * (1.0 - smoothstep(1.90, 2.17, ringRadius));
      ringBands *= .54 + .22 * sin(ringRadius * 31.0) + .17 * sin(ringRadius * 57.0);
      float ringLight = .45 + .35 * sat(.5 - p.x);
      vec3 ringTint = vec3(.26, .20, .34);
      color = mix(color, ringTint, ringBands * ringLight * .85);
      // A thin violet-teal atmosphere halo.
      color += vec3(.06, .16, .30) * exp(-abs(radius - 1.0) * 16.0) * .8;
      float globe = 1.0 - smoothstep(.98, 1.006, radius);
      vec3 normal = vec3(p, sqrt(max(0.0, 1.0 - dot(p, p))));
      float day = smoothstep(-.12, .9, dot(normal, normalize(vec3(-.89, .15, .43))));
      float band = .5 + .5 * sin(r.y * 22.0 + 3.1 * layers(p * vec2(1.9, 5.4)) + p.x * .9);
      vec3 night = vec3(.028, .032, .085);
      vec3 lit = mix(vec3(.10, .17, .40), vec3(.42, .27, .44), band);
      vec3 planet = mix(night, lit, day * day);
      planet *= .82 + band * .22 + layers(p * vec2(2.3, 5.4)) * .2;
      float limb = pow(1.0 - normal.z, 3.0);
      planet += vec3(.10, .26, .48) * limb * (.30 + day * .8);
      color = mix(color, planet, globe * .97);
      color = mix(color, ringTint, ringBands * ringLight * (1.0 - smoothstep(-.17, -.04, r.y)) * globe * .85);
    }
    color += (hash(gl_FragCoord.xy) - .5) * .004;

    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,Cn=`
  #include <common>
  uniform float clock;
  uniform float isPool;
  varying vec3 worldPoint;
  #ifdef POOL_LAMPS
  uniform vec3 lampPos[3];
  uniform vec3 lampTint[3];
  #endif
  ${lt}
  ${go}

  void main() {
    vec2 p = worldPoint.xz;
    vec3 view = normalize(cameraPosition - worldPoint);
    float distanceToEye = length(cameraPosition - worldPoint);
    vec2 drift = vec2(clock * .15, -clock * .12);
    float granule = layers(p * vec2(.22, .21) + drift * .38);
    float swell = sin(dot(p, vec2(.20, .55)) + granule * 4.3 - clock * .46);
    float crossSea = sin(dot(p, vec2(-.54, .386)) + clock * .68 + granule * 3.0);
    float swash = sin(dot(p, vec2(1.10, .91)) + clock * .93 + swell * .73);
    float ripples = (.5 + swash * .5) * (.6 * granule + swell * .10);
    float glint = smoothstep(.27, .55, ripples) * (1.0 - smoothstep(.12, 1.14, fwidth(p.x) + fwidth(p.y)));
    vec3 n = normalize(vec3(crossSea * .055 + swash * .024, 1.0, swell * .08));
    float fresnel = pow(1.0 - max(0.0, dot(n, view)), 3.1);
    vec3 deep = mix(vec3(.010, .020, .055), vec3(.012, .060, .085), isPool);
    vec3 shallows = mix(vec3(.040, .060, .150), vec3(.05, .26, .30), isPool);
    vec3 color = mix(deep, shallows, sat(fresnel * .6 + swell * .05 + granule * .2));
    // Mirror the night horizon, and catch starlight and lantern light in the ripples.
    vec3 mirrored = reflect(-view, n);
    mirrored.y = abs(mirrored.y);
    color = mix(color, nightHorizon(mirrored, clock), fresnel * .7);
    color += mix(vec3(.10, .12, .32), vec3(.20, .62, .62), isPool) * glint * (.18 + isPool * .5);
    #ifdef POOL_LAMPS
    // Lantern light broken into shimmering streaks by the ripples.
    for (int i = 0; i < 3; i++) {
      vec3 toLamp = lampPos[i] - worldPoint;
      float d = length(toLamp);
      vec3 h = normalize(toLamp / d + view);
      float spec = pow(max(dot(n, h), 0.0), 70.0);
      color += lampTint[i] * (spec * 2.4 + .05 / (1.0 + d * d * .35)) / (1.0 + d * d * .045);
    }
    #endif
    float haze = smoothstep(76.0, 370.0, distanceToEye) * (1.0 - isPool);
    color = mix(color, nightHorizon(-view, clock), haze);
    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,Pn=`
  #include <common>
  uniform float clock;
  varying vec3 worldPoint;
  ${lt}
  void main() {
    vec2 p = worldPoint.xz;
    float banks = layers(p * vec2(.048, .072) + vec2(clock * -.023, 3.7));
    float frays = layers(p * .17 + vec2(clock * .036, 2.4));
    float fog = smoothstep(.53, .76, banks + frays * .13) * .62;
    float distanceToEye = distance(worldPoint, cameraPosition);
    float nearFade = smoothstep(21.0, 45.0, distanceToEye);
    float edgeFade = 1.0 - smoothstep(68.0, 230.0, length(p));
    // Moonlit cloud tops: indigo in the folds, lilac and a hint of teal on the crests.
    vec3 color = mix(vec3(.022, .026, .075), vec3(.10, .095, .20), smoothstep(.46, .80, banks));
    color += vec3(.012, .05, .06) * smoothstep(.6, .9, frays);
    gl_FragColor = vec4(color, fog * nearFade * edgeFade);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function _n(s,e,t,o,a,i,n){const r=new D(new _e(e,t),n);return r.rotation.x=-Math.PI/2,r.position.set(o,a,i),s.add(r),r}function An(s,e){const t=[],o=[],a=[],n=(c,u)=>{const f=Ut[0]-2.2+c*.21,l=ie[1]-4.8+u*.21;return ye(f,l)<=1.002&&k(f,l)<me+.43};for(let c=0;c<=70;c++)for(let u=0;u<=70;u++){if(t.push(Ut[0]-2.2+u*.21,me,ie[1]-4.8+c*.21),o.push(u/70,c/70),!c||!u||!n(u,c)||!n(u-1,c-1))continue;const f=c*71+u,l=f-70-2;n(u-1,c)&&a.push(l,f-1,f),n(u,c-1)&&a.push(l,f,f-70-1)}const r=new oe;r.setAttribute("position",new N(t,3)),r.setAttribute("uv",new N(o,2)),r.setIndex(a),s.add(new D(r,e))}function kn(s){return new re({uniforms:{clock:s},transparent:!0,depthWrite:!1,side:at,toneMapped:!1,vertexShader:Ot,fragmentShader:`
      uniform float clock;
      varying vec2 coords;
      ${lt}
      void main() {
        vec2 p = vec2(coords.x * 17.0, coords.y * 26.0 - clock * 4.4);
        float film = layers(p) * .45 + .55 * field(p * vec2(1.85, .33) + 6.0);
        float ribbons = smoothstep(.39, .77, film);
        float edge = smoothstep(0.0, .16, coords.x) * (1.0 - smoothstep(.84, 1.0, coords.x));
        float alpha = edge * (1.0 - smoothstep(.985, 1.0, coords.y)) * (.42 + .53 * ribbons);
        vec3 color = mix(vec3(.22, .42, .58), vec3(.66, .84, .95), ribbons);
        gl_FragColor = vec4(color * color, alpha);
        #include <colorspace_fragment>
      }
    `})}function ss(s,e,t,o=60,a=15){const i=[],n=[],r=[];for(let l=0;l<=o;l++){const d=l/o;for(let h=0;h<=a;h++){const m=h/a;if(i.push(...t(m,d)),n.push(m,d),l===0||h===0)continue;const p=l*(a+1)+h,g=p-a-1;r.push(g-1,g,p,g-1,p,p-1)}}const c=new oe;c.setAttribute("position",new N(i,3)),c.setAttribute("uv",new N(n,2)),c.setIndex(r),s.add(new D(c,e));const[u,,f]=t(.5,1);return new b(u,Fe,f)}function Rn(s,e){return ss(s,e,(t,o)=>{const a=Jo+(t-.5)*(.109+.07*o),[i,n]=Re(a,1.003+Math.sin(o*2.1)*.057),r=Math.max(me+.06,k(i,n)+.02);return[i-o*.19,r+(Fe-r)*o,n+Math.sin(o*2.5)*.71]})}function En(s){const e=(t,o,a)=>{const i=Math.sin(s*5+t*.59)*.67+Math.cos(s*13-.9)*.22,n=Math.sin(s*39+.4)*.2+Math.cos(s*49)*.12,r=(i+n)*(.031+t*.003),[c,u]=Re(s,o+r),[f,l]=Re(s),d=Math.sin(s*4+.6)*.55+i*.44;return new b(c-t*t*.025,a+k(f,l)/(1+t*.18)+d,u+t*t*.022)};return e(2,.96,-2.1).lerp(e(3,.985,-3.05),.5)}const Dn=[1.22,.3,3.55,4.95];function In(s,e){const t=new J({color:"#05040c"}),o=new pe({color:"#5d5163",roughness:.9,flatShading:!0}),a=new yt(1,0),i=ge(4411);return Dn.map(n=>{const r=En(n),c=new b(r.x/tt[0]**2,0,r.z/tt[1]**2).normalize(),u=new b(-c.z,0,c.x),f=r.clone().addScaledVector(c,.12),l=new D(new Ws(1,20),t);l.scale.set(.95,.72,1),l.position.copy(f).addScaledVector(c,-.05).add(new b(0,.35,0)),l.lookAt(l.position.clone().add(c)),s.add(l);for(let h=0;h<9;h++){const m=h/9*Math.PI*2,p=new D(a,o);p.position.copy(f).addScaledVector(u,Math.cos(m)*1.05).add(new b(0,.35+Math.sin(m)*.8,0)).addScaledVector(c,.1+i()*.12),p.scale.setScalar(.28+i()*.2),p.rotation.set(i()*6,i()*6,i()*6),s.add(p)}const d=f.clone().add(new b(0,-.12,0));return ss(s,e,(h,m)=>{const p=1.5*Math.sqrt(m)+m*.8,g=.55+m*1.6;return[d.x+c.x*p+u.x*(h-.5)*g,d.y+(Fe-d.y)*m*m*.35+(Fe-d.y)*m*.65,d.z+c.z*p+u.z*(h-.5)*g]},70,12)})}function Bn(s,e){const t={value:0},o=new Vt().load("./island-media/dream-ocean-reflections.webp",()=>{t.value=1,e()});return o.colorSpace=it,o.magFilter=Gt,o.minFilter=Gt,o.generateMipmaps=!1,new re({uniforms:{clock:s,heroes:{value:o},reflectionReady:t},toneMapped:!1,side:at,vertexShader:`
      varying vec2 coords;
      varying vec3 mirrorView;
      void main() {
        coords = uv;
        vec4 view = modelViewMatrix * vec4(position, 1.0);
        mirrorView = -(view.xyz * normalMatrix);
        gl_Position = projectionMatrix * view;
      }
    `,fragmentShader:`
      uniform float clock;
      uniform sampler2D heroes;
      uniform float reflectionReady;
      varying vec2 coords;
      varying vec3 mirrorView;
      ${lt}
      vec4 reflectParty(vec2 p, float layer) {
        p = clamp(p, vec2(.004), vec2(.996));
        return texture2D(heroes, vec2((p.x + layer) * .5, p.y));
      }
      void main() {
        vec2 p = coords * vec2(.30, .20) + vec2(.50, .0);
        float drift = layers(vec2(p.x * 2.6 - clock * .18, p.y * 4.7 + clock * .09));
        float horizon = sin(p.x * 5.0 + .7) * .11 + .46;
        float band = exp(-abs(p.y - horizon - drift * .22) * 9.4);
        float contour = pow(.5 + .5 * sin((p.y + drift * .17) * 92.0 - clock * 1.1), 7.0);
        float rim = pow(abs(p.x - .5) * 1.45, 2.6);
        float light = sat(.23 + drift * .49 + band * .38 + contour * .13 + rim * .2);
        vec3 color = mix(vec3(.10, .20, .33), vec3(.68, .80, .96), light);
        color += pow(band, 13.0) * vec3(.12, .13, .11);
        vec3 surface = color * color;
        if (reflectionReady > .5) {
          float distanceToPane = max(length(mirrorView), .01);
          float facing = smoothstep(.16, .68, abs(mirrorView.z) / distanceToPane);
          float strength = mix(1.0, .38, smoothstep(13., 53., distanceToPane)) * facing;
          vec2 viewSlide = clamp(mirrorView.xy / max(abs(mirrorView.z), 5.), vec2(-1.), vec2(1.));
          vec2 ripple = vec2(sin(p.y * 47. + drift * 3. - clock * 1.3) * .0038,
            sin(p.x * 34. + p.y * 12. + clock * .82) * .0021);
          vec4 distant = reflectParty(p + ripple - viewSlide * .092, 0.0);
          vec4 foreground = reflectParty(p + ripple - viewSlide * .042, 1.0);
          float recess = smoothstep(.08, .23, p.y) * (1.0 - smoothstep(.73, .95, p.y));
          surface = mix(surface, vec3(.030, .061, .118) + surface * .28, strength * recess * .73);
          surface = mix(surface, distant.rgb * vec3(.67, .77, .91) + vec3(.021, .037, .060),
            distant.a * strength * .69);
          surface = mix(surface, foreground.rgb * vec3(.94, .96, 1.0) + vec3(.012, .023, .036),
            foreground.a * strength * .89);
          surface += vec3(.018, .032, .058) * contour * strength;
        }
        gl_FragColor = vec4(surface, 1.0);
        #include <colorspace_fragment>
      }
    `})}function Fn(s,e,t){const o=ge(6067),a=[],i=[],n=[];for(let u=0;u<t;u++){const f=(o()-.5)*48,l=(o()-.5)*34;a.push(f,k(f,l)+o()*5+.35,l),i.push(o()*6.283),n.push(o())}const r=new oe;r.setAttribute("position",new N(a,3)),r.setAttribute("phase",new N(i,1)),r.setAttribute("hue",new N(n,1));const c=new re({uniforms:{clock:e},transparent:!0,depthWrite:!1,toneMapped:!1,blending:Pe,vertexShader:`
      uniform float clock;
      attribute float phase;
      attribute float hue;
      varying float brightness;
      varying vec3 tint;
      void main() {
        vec3 p = position;
        p.x += sin(phase + clock * .48) * .7;
        p.z += cos(phase + clock * .36) * .4;
        p.y += sin(phase + clock * .63) * .32;
        vec4 view = modelViewMatrix * vec4(p, 1.0);
        float pulse = pow(.5 + .5 * sin(phase * 3.0 + clock * (.9 + hue * .6)), 3.0);
        brightness = (.18 + .95 * pulse) * (1.0 - smoothstep(58.0, 90.0, -view.z));
        // Warm fireflies with a few teal and rose spirits among them.
        tint = hue < .62 ? vec3(1.0, .72, .32) : hue < .84 ? vec3(.35, 1.0, .86) : vec3(1.0, .48, .82);
        gl_PointSize = clamp(120.0 / max(1.0, -view.z), 1.8, 8.0);
        gl_Position = projectionMatrix * view;
      }
    `,fragmentShader:`
      varying float brightness;
      varying vec3 tint;
      void main() {
        float r = length(gl_PointCoord - .5);
        float core = exp(-r * r * 60.0) + exp(-r * 9.0) * .35;
        gl_FragColor = vec4(tint * core * brightness * 1.6, 1.0);
        #include <colorspace_fragment>
      }
    `});s.add(new uo(r,c))}function On(s,e,t,o){const a=new D(new nt(510,32,20),new re({uniforms:{clock:e},vertexShader:Ot,fragmentShader:Tn,side:Us,depthWrite:!1,fog:!1}));a.renderOrder=-10,a.frustumCulled=!1,s.add(a);const n=(f=>new re({uniforms:{clock:e,isPool:{value:f}},vertexShader:Ot,fragmentShader:Cn}))(1),r=[...os().map(([f,l])=>new b(f,k(f,l)+.78,l)),new b(-15.2,k(-15.2,-1.4)+2.4,-1.4)];n.defines={POOL_LAMPS:""},n.uniforms.lampPos={value:r},n.uniforms.lampTint={value:[new I(1,.62,.26),new I(1,.62,.26),new I(.4,.66,1)]},An(s,n),_n(s,830,830,0,Fe+3.5,0,new re({uniforms:{clock:e},vertexShader:Ot,fragmentShader:Pn,transparent:!0,depthWrite:!1}));const c=kn(e),u=[Rn(s,c),...In(s,c)];return Fn(s,e,t?90:240),Sn(s,e,!t,u,o)}class Ln{obstacles=[];add(e,t,o,a,i,n,r=0){this.obstacles.push({x:e,z:t,halfWidth:o/2,halfDepth:a/2,bottom:i,top:i+n,cosine:Math.cos(r),sine:Math.sin(r)})}solid(e,t,o,a,i){return this.obstacles.some(n=>{if(a>=n.top||i<=n.bottom)return!1;const r=e-n.x,c=t-n.z,u=Math.abs(r*n.cosine-c*n.sine)-n.halfWidth,f=Math.abs(r*n.sine+c*n.cosine)-n.halfDepth,l=Math.max(u,0),d=Math.max(f,0);return l*l+d*d<o*o})}canStand(e,t,o=0){const a=k(e,t);return ye(e,t)<.994-o&&a>me-.18&&!this.solid(e,t,es,a+.06,a+1.52)}clearPath(e,t,o,a){const i=Math.max(1,Math.ceil(Math.hypot(o-e,a-t)/.28));let n=k(e,t);for(let r=1;r<=i;r++){const c=e+(o-e)*r/i,u=t+(a-t)*r/i,f=k(c,u);if(Math.abs(f-n)>.28||!this.canStand(c,u,.022))return!1;n=f}return!0}}function wt(s,e=!1){const t=s[0].index!==null,o=new Set(Object.keys(s[0].attributes)),a=new Set(Object.keys(s[0].morphAttributes)),i={},n={},r=s[0].morphTargetsRelative,c=new oe;c.morphTargetsRelative=r;let u=0;for(let f=0;f<s.length;++f){const l=s[f];let d=0,h=0;if(t!==(l.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in l.attributes){if(!o.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;i[m]===void 0&&(i[m]=[]),i[m].push(l.attributes[m]),d++}if(d!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(r!==l.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in l.morphAttributes){if(!a.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(l.morphAttributes[m].length!==s[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;n[m]===void 0&&(n[m]=[]),n[m].push(l.morphAttributes[m]),h++}if(h!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=l.index.count;else if(l.attributes.position!==void 0)m=l.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(u,m,f),u+=m}}if(t){let f=0;const l=[];for(let d=0;d<s.length;++d){const h=s[d].index;for(let m=0;m<h.count;++m)l.push(h.getX(m)+f);f+=s[d].attributes.position.count}c.setIndex(l)}for(const f in i){const l=Do(i[f]);if(!l)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,l)}for(const f in n){const l=n[f][0].length;if(l!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let d=0;d<l;++d){const h=[];for(let p=0;p<n[f].length;++p)h.push(n[f][p][d]);const m=Do(h);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(m)}}}return c}function Do(s){let e,t,o,a=-1,i=0;for(let u=0;u<s.length;++u){const f=s[u];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(o===void 0&&(o=f.normalized),o!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=f.gpuType),a!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;i+=f.count*t}const n=new e(i),r=new Hs(n,t,o);let c=0;for(let u=0;u<s.length;++u){const f=s[u];if(f.isInterleavedBufferAttribute){const l=c/t;for(let d=0,h=f.count;d<h;d++)for(let m=0;m<t;m++){const p=f.getComponent(d,m);r.setComponent(d+l,m,p)}}else n.set(f.array,c);c+=f.count*t}return a!==void 0&&(r.gpuType=a),r}function Ci(s,e){if(e===Vs)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ao||e===qs){let t=s.getIndex();if(t===null){const i=[],n=s.getAttribute("position");if(n!==void 0){for(let r=0;r<n.count;r++)i.push(r);s.setIndex(i),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const o=t.count-2,a=[];if(e===Ao)for(let i=1;i<=o;i++)a.push(t.getX(0)),a.push(t.getX(i)),a.push(t.getX(i+1));else for(let i=0;i<o;i++)i%2===0?(a.push(t.getX(i)),a.push(t.getX(i+1)),a.push(t.getX(i+2))):(a.push(t.getX(i+2)),a.push(t.getX(i+1)),a.push(t.getX(i)));return a.length/3!==o&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(a),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}const L=(s,e=.83,t=0)=>new pe({color:s,roughness:e,metalness:t});function de(s,e=.75){return new pe({color:s,emissive:s,emissiveIntensity:e,roughness:.52})}function W(s,e,t,o=0,a=0,i=0){const n=new D(e,t);return n.position.set(o,a,i),n.castShadow=!0,n.receiveShadow=!0,n.userData.bake=!0,s.add(n),n}function y(s,e,t,o,a,i,n,r){return W(s,new js(t,o,a),e,i,n,r)}function P(s,e,t,o,a,i,n,r,c=10){return W(s,new $o(t,o,a,c),e,i,n,r)}function ne(s,e,t,o,a=0,i=0,n=0,r=0){const c=new qt;t.forEach(([f,l],d)=>d?c.lineTo(f,l):c.moveTo(f,l)),c.closePath();const u=new ho(c,{depth:o,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelSegments:1,steps:1});return W(s,u,e,a,i,n-o/2)}const vo=s=>new N(s.flatMap(e=>[e.r,e.g,e.b]),3);function Gn(s){s.updateMatrixWorld(!0);const e=new Map;s.traverse(t=>{if(!(t instanceof D)||!t.userData.bake||Array.isArray(t.material))return;const o=t.material,a=o.uuid;e.has(a)||e.set(a,{material:o,sources:[],geometries:[]});const i=e.get(a),n=t.geometry.index?t.geometry.toNonIndexed():t.geometry.clone();n.applyMatrix4(t.matrixWorld),i.sources.push(t),i.geometries.push(n)});for(const{material:t,sources:o,geometries:a}of e.values()){const i=wt(a);for(const r of a)r.dispose();if(!i)continue;for(const r of o)r.geometry.dispose(),r.removeFromParent();const n=new D(i,t);n.castShadow=!0,n.receiveShadow=!0,s.add(n)}}const te=L("#25384b",.64,.22),X=L("#49586c",.56,.24),no=L("#557c88",.54,.15),Me=L("#131c2b",.79),le=L("#b47b57",.54,.26),ce=new J({color:"#6aefeb",toneMapped:!1}),ot=de(16756065,2.2),wo=new J({color:"#f589bc",toneMapped:!1}),ns="#13cbb7",ze=(s,e)=>[(s-497)/436,(502-e)/436],as=new qt().moveTo(...ze(487,114)).quadraticCurveTo(...ze(498,105),...ze(510,114)).lineTo(...ze(715,293)).lineTo(...ze(715,724)).lineTo(...ze(510,890)).quadraticCurveTo(...ze(498,900),...ze(486,890)).lineTo(...ze(279,724)).lineTo(...ze(279,293)).closePath(),Ge=0,Ne=0;function Nn(){const s=document.createElement("canvas");s.width=512,s.height=112;const e=s.getContext("2d");e.fillStyle="#1c2735",e.fillRect(0,0,512,112),e.fillStyle=ns,e.save(),e.translate(48,56),e.scale(43,-43),e.beginPath(),as.getPoints(6).forEach(({x:o,y:a},i)=>i?e.lineTo(o,a):e.moveTo(o,a)),e.closePath(),e.fill(),e.restore(),e.fillStyle="#ebeeef",e.font="750 48px system-ui, sans-serif",e.textBaseline="middle",e.fillText("ALHUISSI",83,54),e.fillStyle="#f4b674";for(let o=0;o<3;o++)e.fillRect(457+o*13,49,5,14);const t=new Oe(s);return t.colorSpace=it,new J({map:t,toneMapped:!1})}function Un(s){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d"),o=t.createRadialGradient(64,64,0,64,64,63);o.addColorStop(0,"rgba(255,255,255,.8)"),o.addColorStop(.4,"rgba(255,255,255,.32)"),o.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=o,t.fillRect(0,0,128,128);const a=new Oe(e),i=(c,u,f,l)=>new D(new _e(u,f),new J({map:a,color:c,opacity:l,transparent:!0,blending:Pe,depthWrite:!1,toneMapped:!1})),n=i(4708838,3.6,1.8,.55);n.rotation.x=-Math.PI/2,n.position.set(.53,.217,2.83);const r=i(16357197,4.2,1.6,.5);r.rotation.x=-Math.PI/2,r.position.set(-2.04,.205,2.72),s.add(n,r)}function Wn(s,e){const t=new j;t.position.set(Ge,5.15,Ne),t.rotation.set(-.14,.27,-.17),s.add(t),P(s,te,.99,1.3,.37,Ge,3.5,Ne,8),P(s,le,.95,.99,.105,Ge,3.72,Ne,8),P(s,Me,.73,.95,.31,Ge,3.89,Ne,10);for(const n of[-1,1]){const r=[[0,0],[n*.49,.03],[n*.55,.82],[n*.88,1.46],[n*.57,1.59],[n*.09,1.04]];ne(s,X,r,.47,Ge+n*.85,3.57,Ne,.045),ne(s,le,r,.071,Ge+n*.85,3.57,Ne+.27,.014)}W(t,new Ce(1.57,.147,8,64),te),W(t,new Ce(1.64,.051,5,54),X,0,0,-.15),W(t,new Ce(1.43,.044,6,56),le,0,0,.073);for(let n=0;n<8;n++){const r=n*Math.PI/4;W(t,new Ce(1.57,.041,5,9,.66),n===5?ot:ce,0,0,.144).rotation.z=r+.065;const c=y(t,X,.255,.28,.33,Math.cos(r)*1.58,Math.sin(r)*1.58,.047);c.rotation.z=r;const u=y(t,le,.155,.072,.04,c.position.x,c.position.y,.23);u.rotation.z=r}const o=new j;o.rotation.set(.69,-.69,.36),t.add(o),W(o,new Ce(1.2,.069,6,48),X);for(const n of[.18,Math.PI+.18])W(o,new Ce(1.2,.033,5,20,2.2),wo,0,0,.053).rotation.z=n;for(const n of o.children)n.userData.bake=!1,n.castShadow=!1;const a=new ho(as,{depth:.12,bevelEnabled:!1,curveSegments:8});a.translate(0,0,-.06);const i=new D(a,new J({color:ns,toneMapped:!1,fog:!1}));return i.position.set(Ge,5.15,Ne),s.add(i),()=>{o.rotation.x=.69+.26*Math.sin(e.value*.73),o.rotation.y=-.69+.53*Math.sin(e.value*.51),o.rotation.z=.36-e.value*.22,i.rotation.y=.21*Math.sin(e.value*.55)}}function Hn(s){const e=new J({color:"#ffca92",toneMapped:!1}),t=de(10510658,.9);y(s,t,3.41,1.79,.095,-2.16,1.66,1.16),y(s,Me,3.4,.13,.94,-2.16,2.62,1.7),y(s,le,3.4,.13,.9,-2.16,.84,1.67),y(s,te,2.91,.144,.62,-2.14,1.24,1.63),y(s,ot,2.89,.051,.045,-2.14,1.17,1.94);for(const a of[-3.27,-2.47,-1.5]){y(s,Me,.59,.44,.13,a,1.68,1.32),y(s,a===-2.47?ce:e,.51,.35,.027,a,1.69,1.397),y(s,te,.066,.19,.1,a,1.4,1.42);for(let i=0;i<8;i++){const n=.035+.11*Math.abs(Math.sin(i*.82+a));y(s,Me,.017,n,.009,a-.177+i*.05,1.7,1.417)}}y(s,Me,.9,.143,.31,-2.72,1.366,1.79);for(let a=0;a<12;a++)y(s,a%3===2?X:e,.054,.022,.15,-3.073+a*.065,1.45,1.826);for(const[a,i]of[-1.87,-1.73,-1.59,-1.45,-1.31].entries())P(s,te,.036,.042,.048,i,1.38,1.74,8),y(s,a%2===0?ce:ot,.048,.019,.031,i,1.36,1.83);const o=new D(new _e(3.47,1.78),new J({color:"#7dc6d4",transparent:!0,opacity:.13,depthWrite:!1,side:at}));o.position.set(-2.16,1.68,2.24),s.add(o);for(const a of[-3.91,-2.63,-1.55,-.5])y(s,X,.1,1.81,.18,a,1.67,2.23);for(const a of[.82,2.58])y(s,te,3.58,.15,.27,-2.16,a,2.22);ne(s,X,[[-3.99,2.44],[-.46,2.44],[-.68,2.72],[-3.59,2.83]],.58,0,0,2.19,.034),y(s,le,2.88,.049,.058,-2.08,2.59,2.52).rotation.z=-.029}function Vn(s){const e=[[-1.1,.48],[.91,.48],[1.19,.75],[1.19,2.1],[.86,2.46],[-.84,2.46],[-1.1,2.18]];ne(s,X,e,.45,2.77,0,2.24,.055),ne(s,Me,e,.06,2.77,.14,2.494).scale.set(.91,.91,1),y(s,no,1.97,.19,.35,2.78,.71,2.57),y(s,te,1.94,.31,.35,2.76,2.21,2.57);for(const[t,o]of[2.1,2.7,3.3].entries()){P(s,t===1?wo:ce,.091,.091,1.32,o,1.45,2.64,12);for(const a of[.78,1.11,1.82,2.09])P(s,a===1.11||a===1.82?le:X,.15,.15,.096,o,a,2.64,10);y(s,t===1?ot:ce,.065,.036,.021,o,2.22,2.758)}y(s,le,.081,1.08,.16,3.68,1.49,2.56);for(let t=0;t<5;t++)y(s,X,.13,.041,.16,3.64,.96+t*.21,2.62)}function qn(s){const t=new j;t.position.set(1.85,3.31,-.7),s.add(t);const o=de(16758903,1.6),a=8.1-3.31,i=.42,n=a-i,r=i+n/2;P(t,te,1.18,1.3,.24,0,.12,0,8),P(t,X,.98,1.08,.2,0,.33,0,8),P(t,ce,1.1,1.1,.025,0,.245,0,24),P(t,te,.66,.84,n,0,r,0,8);const c=d=>.84-(d-i)/n*.18;for(const d of[1.05,2.15,3.25,4.25]){const h=c(d);P(t,o,h+.012,h+.016,.32,0,d,0,8),P(t,le,h+.05,h+.05,.05,0,d+.19,0,8),P(t,le,h+.05,h+.05,.05,0,d-.19,0,8)}const u=Math.atan(.18/n);for(let d=0;d<8;d++){const h=(d+.5)*Math.PI/4,m=c(r)-.02,p=y(t,X,.08,n-.1,.11,Math.sin(h)*m,r,Math.cos(h)*m);p.rotation.y=h,p.rotation.x=-u*Math.cos(h),p.rotation.z=u*Math.sin(h)}for(const d of[-.39,.39]){const h=c(r)-.03,m=y(t,ce,.03,n-.4,.03,Math.sin(d)*h,r,Math.cos(d)*h);m.rotation.y=d,m.rotation.x=-u*Math.cos(d),m.rotation.z=u*Math.sin(d)}P(t,X,1.45,.68,.5,0,a+.25,0,8),P(t,le,1.5,1.5,.1,0,a+.55,0,16),P(t,ce,1.52,1.52,.03,0,a+.47,0,24);const f=W(t,new Ce(1.46,.03,5,40),le,0,a+.95,0);f.rotation.x=Math.PI/2;for(let d=0;d<16;d++){const h=d*Math.PI/8;P(t,X,.02,.02,.38,Math.sin(h)*1.46,a+.77,Math.cos(h)*1.46,5)}const l=new j;return l.position.set(0,a+.6-3.31,0),t.add(l),l}function jn(s){const e=new J({color:"#7ff6f0",toneMapped:!1}),t=new J({color:"#ffc58a",toneMapped:!1}),o=new J({color:"#b48cff",toneMapped:!1}),a=de(6543078,.9);for(const r of[-1,1]){y(s,Me,.06,.82,1.5,r*4.02,1.5,1.45),y(s,t,.03,.66,1.32,r*4.055,1.5,1.45);for(const c of[-.33,.33])y(s,X,.05,.7,.05,r*4.07,1.5,1.45+c);y(s,X,.05,.05,1.36,r*4.07,1.5,1.45)}y(s,o,8.05,.035,.04,.035,3.09,2.79),y(s,e,4.3,.03,.04,-1.31,3.67,2.79);for(const r of[-1,1])y(s,o,.04,.035,5.2,r*4.13,3.09,-.05);for(let r=0;r<3;r++)y(s,te,.82,.08,.62,-1.25+r*.02,3.69,1.55-r*.78),y(s,a,.7,.04,.5,-1.25+r*.02,3.74,1.55-r*.78);const i=new j;i.position.set(-.35,3.74,-1.75),s.add(i),P(i,X,.05,.08,.55,0,.27,0,8),W(i,new nt(.42,14,6,0,Math.PI*2,0,Math.PI/2.6),le,0,.72,0).rotation.set(Math.PI+.7,0,.35),P(i,e,.03,.03,.07,-.14,.95,.2,6),y(s,e,7.7,.025,.03,.09,.14,2.53);for(const r of[-1,1])y(s,e,.03,.025,4.9,r*3.98,.14,.02)}function Xn(s,e,t,o,a,i){const n=L("#d9884a",.86),r=L("#a85a2c",.88),c=L("#f2d6b0",.88),u=new J({color:"#c8ff7a",toneMapped:!1}),f=new nt(1,14,10),l=new j;l.name="Workshop cat",l.position.set(e,t,o),l.rotation.y=a,l.scale.setScalar(1.35),s.add(l);const d=(g,v,x,w,z,_,S,M)=>{const T=new D(f,v);return T.scale.set(x,w,z),T.position.set(_,S,M),T.castShadow=v!==u,g.add(T),T};d(l,n,.15,.12,.18,0,.1,-.04),d(l,n,.105,.16,.1,0,.21,.06),d(l,c,.07,.1,.05,0,.2,.13);for(const g of[-1,1])d(l,c,.04,.03,.055,g*.055,.025,.16),d(l,r,.03,.07,.1,g*.135,.12,-.05);const h=new j;h.position.set(0,.38,.09),l.add(h),d(h,n,.105,.09,.095,0,0,0),d(h,r,.06,.02,.06,0,.075,-.01),d(h,c,.05,.036,.04,0,-.028,.075);for(const g of[-1,1])d(h,u,.016,.019,.01,g*.042,.012,.088);const m=[-1,1].map(g=>{const v=new D(new po(.042,.085,4),n);return v.position.set(g*.058,.085,-.005),v.rotation.set(-.12,Math.PI/4,g*-.32),v.castShadow=!0,h.add(v),v}),p=new j;p.position.set(.06,.04,-.2),l.add(p);for(let g=0;g<7;g++){const v=g/6,x=v*2.1;d(p,g%2?r:n,.036-v*.008,.036-v*.008,.05,Math.sin(x)*.22,.01+v*.03,-Math.cos(x)*.1+.1-v*.02)}return()=>{const g=i.value;p.rotation.y=Math.sin(g*1.1)*.28,p.rotation.z=Math.sin(g*.7+1)*.08,h.rotation.y=Math.sin(g*.23)*.35+Math.sin(g*.061)*.2,h.rotation.x=Math.sin(g*.31)*.06;const v=Math.max(0,Math.sin(g*.9)-.94)*6;m[0].rotation.z=.32+v*.35}}function Yn(s,e,t){const[o,a]=ve.workshop.landmark,i=k(o,a),n=new j;n.position.set(o,i,a),n.rotation.y=-.095,s.add(n),y(n,Me,8.05,.46,5.26,.09,-.12,-.12),ne(n,X,[[-3.94,0],[3.94,0],[3.94,.13],[3.74,.23],[-3.74,.23],[-3.94,.13]],5.2,.09,-.035,.1,.035),y(n,te,7.81,3,.41,.025,1.54,-2.43),y(n,te,.41,2.81,4.72,-3.81,1.51,-.17),y(n,te,.41,2.81,4.72,3.81,1.51,-.17),y(n,Me,7.58,2.9,.28,.03,1.51,.9),y(n,te,7.72,.65,.31,.02,.51,2.15);const r=[[-4.05,2.76],[4.12,2.76],[4.12,3.07],[3.77,3.31],[1.27,3.31],[.87,3.65],[-3.49,3.65],[-4.05,3.18]];ne(n,te,r,5.4,0,0,-.05,.05),ne(n,no,r,.21,0,.015,2.61,.037),ne(n,X,[[-1.16,2.79],[1.21,2.79],[1.04,3.05],[-.92,3.05]],1.11,.54,0,2.49,.025),y(n,le,4.63,.078,.1,-1.45,3.49,2.735),y(n,ce,3.45,.058,.08,-2.02,2.89,2.762),y(n,ce,1.77,.058,.08,2.81,2.89,2.762);for(const x of[-3.92,1.42,3.91])ne(n,X,[[-.18,.12],[.18,.12],[.14,2.53],[-.05,2.81],[-.18,2.66]],.25,x,0,2.21,.023);Hn(n);const c=[[-.9,0],[.9,0],[.9,1.84],[.58,2.18],[-.66,2.18],[-.9,1.94]];ne(n,X,c,.23,.53,.18,2.2,.042),ne(n,ce,c,.033,.53,.224,2.33).scale.set(.916,.94,1),ne(n,Me,c,.035,.53,.247,2.36).scale.set(.851,.91,1);for(const x of[-1,1])y(n,te,.64,1.57,.035,.53+x*.362,1.13,2.39),y(n,X,.04,.66,.046,.53+x*.124,1.01,2.399);y(n,ce,.99,.07,.05,.53,1.58,2.424),y(n,ot,.14,.088,.056,1.68,1.2,2.33),y(n,X,2.55,.13,.79,.53,.147,2.77);for(const x of[-1,1])y(n,ce,.12,.024,.54,.53+x*1.02,.221,2.86);Vn(n),y(n,te,1.96,.447,.12,.54,2.61,2.64);const u=new D(new _e(1.86,.407),Nn());u.position.set(.54,2.61,2.706),n.add(u);for(const x of[-1,1]){for(let w=0;w<5;w++)y(n,X,.16,1.27,.28,x*4.03,1.78,-.89+w*.43);y(n,le,.11,.105,3.38,x*4.07,2.52,.04),y(n,ce,.11,.065,2.2,x*4.08,2.78,.34),y(n,Me,1.48,1.1,.11,2.22*x,1.61,-2.677),y(n,ot,1.29,.075,.042,2.22*x,2.07,-2.746)}for(let x=0;x<4;x++)y(n,X,3.23,.12,.16,-1.1,3.72,-2.06+x*.42);for(const[x,w]of[[-.2,1.2],[.22,.8]])P(n,X,.03,.06,w,-2.97+x,3.7+w/2,-1.29,8),P(n,x>0?ce:wo,.04,.05,.09,-2.97+x,3.7+w,-1.29,8);const f=qn(n);jn(n),Un(n);const l=n.localToWorld(new b(2.37,0,4.04)),d=k(l.x,l.z);y(s,no,1.29,.11,.41,l.x,d+.46,l.z).rotation.y=n.rotation.y;for(const x of[-.45,.45])y(s,te,.13,.46,.35,l.x+x,d+.22,l.z);y(s,le,1.04,.045,.037,l.x,d+.45,l.z+.21),e.add(l.x,l.z,1.26,.4,d-.07,.61,n.rotation.y);const h=n.localToWorld(new b(0,-.4,-.15));e.add(h.x,h.z,8.07,4.94,h.y,4.1,n.rotation.y);const m=n.localToWorld(new b(2.77,.41,2.44));e.add(m.x,m.z,2.3,.62,m.y,2.09,n.rotation.y);const p=n.localToWorld(new b(2.72,0,4.04)),g=Xn(s,p.x,d+.515,p.z,n.rotation.y,t),v=Wn(f,t);return()=>{v(),g()}}const We=L("#374b54"),Ke=L("#4c3435"),Lt=L("#775342"),bt=L("#c6a580"),xo=L("#edd0a9"),Mt=L("#3f444b",.59,.3),He=L("#b27656",.49,.24),xe=L("#d9aa67",.5,.15),is=de(15309381,1.35),ao=de(16761976,2.2);function jt(s,e,t){const[o,a]=ve[e].landmark,i=new j;return i.position.set(o,k(o,a),a),i.rotation.y=t,s.add(i),i}function $n(s,e,t,o,a,i=a){const n=o.clone().sub(t),r=t.clone().lerp(o,.5);y(s,e,a,n.length(),i,r.x,r.y,r.z).quaternion.setFromUnitVectors(new b(0,1,0),n.normalize())}function rs(s,e){const t=e-s;return new qt().moveTo(-s,0).lineTo(s,0).lineTo(s,t).quadraticCurveTo(s,e,0,e).quadraticCurveTo(-s,e,-s,t).lineTo(-s,0)}function io(s,e,t,o,a,i,n){return W(s,new Ko(rs(i,n),12),e,t,o,a)}function Qn(s,e,t,o,a,i){io(s,Ke,e,t-.05,o,a*.57,i+.11),io(s,is,e,t,o+.018,a*.43,i),y(s,Lt,a*1.26,.108,.24,e,t-.045,o+.056),y(s,Ke,.06,i*.87,.044,e,t+i*.43,o+.047),y(s,Ke,a*.93,.05,.044,e,t+i*.48,o+.047)}function Kn(s,e,t,o){const i=jt(s,"dream-ocean",.29),[n,r,c]=i.position,u=[L("#606f81"),L("#7a8499"),L("#8b9ba6"),L("#707787")],f=L("#3b586a"),l=L("#a1b4c3"),d=de(10017008,.45),h=P(i,f,2.97,3.3,.33,0,-.06,.03,12);h.scale.z=.59;const m=P(i,u[1],2.53,2.86,.2,0,.2,.16,14);m.scale.z=.55;const p=y(i,l,3.15,.16,1.25,0,.14,1.13);p.rotation.y=-.03;const g=1.61,v=2.61,w=new qt().moveTo(-g,.25).lineTo(g,.25).lineTo(g,v).quadraticCurveTo(g,v+1.2,0,v+2.2).quadraticCurveTo(-g,v+1.2,-g,v).closePath(),z=new D(new Ko(w,36),Bn(e,o));z.position.z=.17,i.add(z);for(const S of[-1,1])for(let M=0;M<4;M++){const T=.84-.044*M,A=y(i,u[(M+1)%u.length],T,.58,.94-M*.057,S*(g+T/2-.04),.49+M*.61,.03);A.rotation.z=(M%2-.5)*.035,y(i,l,.036,.45,.05,S*1.72,.51+M*.61,.55-M*.025)}const _=(S,M)=>{const T=Math.sign(1-S*2),A=1-Math.abs(1-S*2);return[T*((1-A*A)*(g+M)),v+(2.4*A-.2*A*A)*(1+M*.44)]};for(let S=0;S<15;S++){const M=(S+.031)/15,T=(S+.969)/15,A=S===7,F=[_(M,-.075),_(T,-.075),_(T,A?.73:.61),_(M,A?.73:.61)];if(ne(i,u[S%u.length],F,A?.91:.7,0,0,0,.035),S%2===0){const[Y,R]=_((M+T)/2,.18),H=y(i,d,.044,.18,.02,Y,R,A?.491:.394);H.rotation.z=(S-7)*-.11}}for(const[S,M,T,A]of[[-3.62,-.68,1,-.24],[3.18,-.63,.84,.29],[-4.2,1.23,.61,-.3],[3.72,1,.45,.32],[1.56,-2.95,.57,-.21]]){const F=W(i,new yt(1,0),u[Math.round(T*3)],S,1.22*T,M);F.scale.set(.66*T,2.33*T,.61*T),F.rotation.z=A,F.rotation.y=M,W(i,new yt(.21,0),d,S,.7*T,M+.42*T).scale.set(.34,1.9,.49)}for(const S of[-2.85,2.82])P(i,f,.24,.32,.62,S,.32,1.6,7),W(i,new yt(.21,0),d,S,.76,1.6).scale.y=1.35;t.add(n,c,5.4,1.75,r-.5,5.65,.29)}function Zn(s,e,t){const o=jt(s,"pocket-orbit",.15),[a,i,n]=o.position,r=L("#8c857d"),c=L("#646b6b"),u=L("#c78d50");P(o,bt,3.38,3.68,.52,0,-.3,0,12),P(o,We,3.31,3.51,.25,0,-.01,0,12),P(o,r,3.19,3.33,.13,0,.162,0,12),P(o,c,2.85,2.85,.03,0,.237,0,30);const f=W(o,new Ce(2.42,.035,4,64),xo,0,.26,0);f.rotation.x=-Math.PI/2;for(let l=0;l<12;l++){const d=l*Math.PI/6,h=Math.cos(d)*3.07,m=Math.sin(d)*3.07,p=y(o,l%3===0?ao:u,.25,.074,.14,h,.247,m);p.rotation.y=-d}y(o,bt,1.69,.22,.73,-.08,.04,3.45);for(const l of[-2.56,2.56])P(o,Mt,.095,.14,1.42,l,.68,-2.12),P(o,ao,.15,.15,.2,l,1.43,-2.12,11),P(o,xe,.16,.18,.07,l,1.57,-2.12);for(const l of[-1.9,-.91,1.93])y(o,Mt,.56,.41,.73,-3.54,.04,l),y(o,He,.58,.1,.75,-3.54,.28,l),y(o,We,.26,.162,.022,-3.54,.1,l+.37);an(async()=>{const{addPocketOrbitShuttle:l}=await import("./pocketOrbitShuttle-BOqqYnOa.js");return{addPocketOrbitShuttle:l}},__vite__mapDeps([0,1,2]),import.meta.url).then(({addPocketOrbitShuttle:l})=>l(o,t)),e.add(a,n,5.3,5.25,i-.42,3.4,.15)}function Io(s,e,t,o,a,i){const n=c=>a*(1-Math.abs(c/t))**1.55+Math.abs(c/t)**11*.24,r=[];for(let c=0;c<=20;c++){const u=-t+c*t/10;r.push([u,n(u)])}for(let c=20;c>=0;c--){const u=-t+c*t/10;r.push([u,n(u)-.17])}ne(s,i,r,o,0,e,0,.015);for(let c=0;c<=22;c++){const u=-t+c*t/11,f=P(s,c%3===0?He:i,.06,.06,o+.05,u,e+n(u)+.02,0,7);f.rotation.x=Math.PI/2}for(const c of[-o/2-.012,o/2+.012])for(let u=0;u<14;u++){const f=-t+u*t/7,l=f+t/7;$n(s,xe,new b(f,e+n(f)-.043,c),new b(l,e+n(l)-.043,c),.075)}}function Bo(s,e,t){const o=new j;o.position.set(e,.2,.55),s.add(o);const a=[[-.61,0],[.63,0],[.63,.92],[.34,1.26],[.39,1.98],[.12,2.19],[-.61,2.19]];ne(o,t,a,.94,0,0,0,.042).rotation.y=-Math.PI/2,y(o,We,.89,.83,.078,0,1.59,.348).rotation.x=-.09,y(o,de(9753296,.36),.73,.57,.025,0,1.61,.402).rotation.x=-.09;const i=new j;i.position.set(0,1.61,.436),o.add(i);for(let n=0;n<4;n++)y(i,t,.116,.106,.012,(n%2-.5)*.18,(Math.floor(n/2)-.5)*.15,0);y(o,He,.99,.14,.46,0,1.06,.45),P(o,Mt,.039,.041,.14,-.28,1.19,.49,10),W(o,new nt(.071,10,7),is,-.28,1.28,.49);for(const n of[.08,.23])P(o,xe,.06,.052,.048,n,1.16,.5,10);y(o,xo,.69,.16,.036,0,2.01,.388)}function Jn(s,e){const o=jt(s,"hanzizap",-.17),[a,i,n]=o.position,r=L("#a75f4a"),c=L("#426564"),u=L("#d9a34f");y(o,bt,5.57,.37,3.9,0,-.07,.17),y(o,Lt,5.44,.12,3.8,0,.145,.17),y(o,r,4.8,2.57,.24,0,1.36,-1.39);for(const l of[-2.23,2.23]){for(const d of[-1.31,1.39])P(o,r,.115,.15,2.95,l,1.53,d),P(o,Mt,.19,.21,.21,l,.22,d),P(o,xe,.155,.156,.15,l,2.67,d);y(o,c,.119,1.43,2.81,l,.85,0);for(let d=0;d<6;d++)y(o,u,.037,.94,.089,l+Math.sign(l)*.074,.91,-1.13+d*.448)}for(const l of[-1.42,1.42])y(o,Lt,5.11,.24,.23,0,2.88,l);Io(o,3.08,2.99,3.89,.99,c),y(o,c,2.82,.57,1.98,0,3.96,0),y(o,Lt,2.96,.105,2.04,0,4.21,0);for(let l=0;l<9;l++)y(o,xe,.045,.3,.034,(l-4)*.265,3.99,1.005);Io(o,3.97,1.88,2.64,.61,c),y(o,xe,.19,.17,2.7,0,4.64,0),y(o,Ke,2.77,.28,.13,0,2.66,1.49),y(o,xe,2.46,.055,.05,0,2.66,1.58);for(const l of[-1.95,1.95]){const d=W(o,new nt(.222,12,9),ao,l,2.49,1.72);d.scale.y=1.19,P(o,He,.18,.16,.08,l,2.76,1.72),P(o,He,.15,.18,.08,l,2.22,1.72),y(o,r,.031,.15,.031,l,2.12,1.72)}Bo(o,-.93,u),Bo(o,.76,r);const f=y(o,r,3.5,.037,.61,0,.071,2.01);f.rotation.y=.022;for(const l of[-1.58,1.58])y(o,xe,.042,.04,.52,l,.085,2.01);e.add(a,n,5.13,3.63,i-.42,4.8,-.17)}function ea(s,e){const o=jt(s,"observatory",.34),[a,i,n]=o.position,r=[L("#64928d",.48,.25),L("#588682",.45,.26),L("#7a9e92",.45,.25)],c=L("#c2b3a2");P(o,Mt,2.1,2.37,.35,0,.04,0,12),P(o,c,1.84,1.95,2.78,0,1.45,0,15),P(o,xo,1.98,1.91,.21,0,2.81,0,15),P(o,We,2.02,1.997,.29,0,3.058,0,16);for(let d=0;d<12;d++){const h=new nt(1.98,6,11,d*Math.PI/6,Math.PI/6,0,Math.PI/2),m=W(o,h,r[d%3],0,3.18,0);m.scale.y=.83;const p=W(o,new Ce(1.975,.028,5,22,Math.PI/2),He,0,3.19,0);p.rotation.y=d*Math.PI/6,p.scale.y=.83}const u=W(o,new Ce(2.11,.062,6,40),xe,0,3.04,0);u.rotation.x=Math.PI/2;const f=new ho(rs(.59,1.75),{depth:.26,bevelEnabled:!0,bevelSize:.035,bevelThickness:.034,bevelSegments:1,curveSegments:12});W(o,f,Ke,0,.16,1.76),io(o,We,0,.204,2.055,.47,1.58);for(const d of[-.24,0,.24])y(o,Ke,.025,1.17,.032,d,.81,2.063);y(o,xe,.08,.11,.056,.27,.75,2.082);for(const d of[-1,1]){const h=new j;h.rotation.y=d*.78,o.add(h),Qn(h,0,1.27,1.86,.47,1.04)}const l=new j;l.position.set(.56,4.32,.23),l.rotation.z=-.85,l.rotation.x=.26,o.add(l),P(l,We,.48,.39,2.23,0,.82,0,18),P(l,He,.58,.52,.24,0,2.04,0,18),P(l,L("#a4c8c8",.23,.41),.442,.452,.041,0,2.17,0,18),P(l,xe,.47,.49,.12,0,1.58,0,18),P(l,xe,.44,.44,.1,0,.19,0,16),P(l,We,.17,.15,.56,0,-.51,0,12),y(o,bt,1.2,.26,.76,0,.1,2.07).rotation.x=-.13,y(o,bt,1.32,.19,.65,0,-.07,2.56).rotation.x=-.2,e.add(a,n,3.57,3.63,i-.61,5.3,.34)}function ta(s,e,t,o){const a=Yn(s,e,t);return Kn(s,t,e,o),Zn(s,e,o),Jn(s,e),ea(s,e),a}let kt=null;function ls(){if(kt)return kt;const s=document.createElement("canvas");s.width=s.height=128;const e=s.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,63);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.42)"),t.addColorStop(.6,"rgba(255,255,255,.1)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),kt=new Oe(s),kt}function Rt(s,e,t,o,a,i){const n=new D(new _e(a,a),new J({map:ls(),color:e,opacity:i,transparent:!0,blending:Pe,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-4}));n.rotation.x=-Math.PI/2,n.position.set(t,k(t,o)+.09,o),n.renderOrder=2,s.add(n)}function oa(s,e,t,o,a,i,n){const r=new st(new Ct({map:ls(),color:e,opacity:n,transparent:!0,blending:Pe,depthWrite:!1,toneMapped:!1}));r.position.set(t,o,a),r.scale.setScalar(i),s.add(r)}function sa(s,e,t){const o=ge(5521),a=[],i=[],n=[];for(const u of e)for(let f=0;f<3;f++)a.push(u.x,u.y,u.z),i.push(o()*6.283),n.push(.17+o()*.22);const r=new oe;r.setAttribute("position",new N(a,3)),r.setAttribute("phase",new N(i,1)),r.setAttribute("radius",new N(n,1));const c=new uo(r,new re({uniforms:{clock:t},transparent:!0,depthWrite:!1,toneMapped:!1,blending:Pe,vertexShader:`
      uniform float clock;
      attribute float phase;
      attribute float radius;
      varying float fade;
      void main() {
        float t = clock * (2.4 + fract(phase * 7.13) * 2.2) + phase;
        vec3 p = position + vec3(cos(t) * radius, sin(t * 1.7 + phase) * .13 + .06, sin(t * 1.3) * radius);
        p += vec3(sin(t * 9.1), cos(t * 11.3), sin(t * 8.7)) * .03;
        vec4 view = modelViewMatrix * vec4(p, 1.0);
        fade = 1.0 - smoothstep(30.0, 48.0, -view.z);
        gl_PointSize = clamp(34.0 / max(1.0, -view.z), 1.2, 3.6);
        gl_Position = projectionMatrix * view;
      }
    `,fragmentShader:`
      varying float fade;
      void main() {
        float r = length(gl_PointCoord - .5);
        gl_FragColor = vec4(vec3(1.0, .9, .74) * exp(-r * r * 24.0) * .85 * fade, 1.0);
        #include <colorspace_fragment>
      }
    `}));c.frustumCulled=!1,s.add(c)}function na(s,e,t,o){const a=L("#3c3a44",.6,.35),i=de(16762482,2.4),n=[[2.9,17.6],[.25,14.7],[2.45,10.7],[-1.4,8.35],[-4.88,5.6],[-8.52,3.55],[-12.32,2.31],[6.28,5.4],[9.2,2.73],[11.55,-.85],[7.3,11.5],[10.1,14.65],[-7.98,-.65],[-8.35,-5.9],[-6.55,-9.09]],r=ge(71893),c=[],u=os();for(const[l,d]of[...n,...u]){const h=k(l,d),m=.64+r()*.22;P(s,a,.055,.08,m,l,h+m*.5,d,7),P(s,a,.12,.1,.13,l,h+.06,d,7),P(s,i,.081,.11,.19,l,h+m,d,8),P(s,a,.041,.15,.107,l,h+m+.102,d,8);const p=y(s,a,.19,.041,.19,l,h+m-.088,d);p.rotation.y=Math.PI/4,oa(s,16757340,l,h+m,d,1.05,.55),Rt(s,16752714,l,d,3.4,.34),c.push(new b(l,h+m,d))}for(const[l,d]of[...n,...u])o.add(l,d,.3,.3,k(l,d),1.1,0);sa(s,c,t);const f=[[.4,1.7,3.6,4645103,14,11],[-2.3,1.8,3.1,16751186,10,9],[-15.2,2.4,-1.4,8370431,16,12],[13.2,2.6,11.8,16757854,14,10],[-3.6,2,-11.4,16761466,7,8],[12.4,2.2,-4.2,9427199,10,10]];for(const[l,d,h,m,p,g]of e?f:f.slice(0,3)){const v=new Qo(m,p,g,1.6);v.position.set(l,k(l,h)+d,h),s.add(v)}Rt(s,8370431,-15.2,-.6,7.5,.26),Rt(s,16757854,13.2,12.6,6.5,.22),Rt(s,4645103,.5,4.6,5.5,.18)}const aa=[{id:"dream-ocean",logo:"dream-ocean-logo.webp",aspect:680/277,x:-11.86,z:-.78,yaw:.3,width:3.46,height:1.63,lift:.65,frame:"#677d8e",panel:"#cadde5",lamp:10212583,category:"game"},{id:"pocket-orbit",logo:"pocket-orbit-logo.webp",aspect:680/375,x:9.14,z:-3.09,yaw:-.19,width:3.16,height:1.85,lift:.57,frame:"#a69c8b",panel:"#272a42",lamp:15969383,category:"game"},{id:"hanzizap",logo:"hanzizap-logo.svg",aspect:290/69,x:10.02,z:12.03,yaw:.13,width:3.44,height:1.01,lift:.79,frame:"#b4814c",panel:"#4c3435",lamp:16761976,category:"app"}],Fo={game:{label:"VIDEO GAME",paths:["M7.5 7h9a5 5 0 0 1 4.9 6l-.8 3.8a2.4 2.4 0 0 1-4.1 1.1L14.6 16H9.4l-1.9 1.9a2.4 2.4 0 0 1-4.1-1.1L2.6 13a5 5 0 0 1 4.9-6Z","M7.5 10v4M5.5 12h4M15.5 11.2h.01M17.8 13h.01"]},app:{label:"iOS APP",paths:["M9.1 2.5h5.8a2.6 2.6 0 0 1 2.6 2.6v13.8a2.6 2.6 0 0 1-2.6 2.6H9.1a2.6 2.6 0 0 1-2.6-2.6V5.1a2.6 2.6 0 0 1 2.6-2.6Z","M10.5 18.5h3"]}};function ia(s,e){const t=document.createElement("canvas");t.width=512,t.height=160;const o=t.getContext("2d");o.fillStyle="#16202c",o.beginPath(),o.roundRect(6,6,500,148,30),o.fill(),o.lineWidth=6,o.strokeStyle=e,o.stroke(),o.save(),o.translate(40,26),o.scale(4.4,4.4),o.lineWidth=1.6,o.lineCap="round",o.lineJoin="round",o.strokeStyle="#e9e1cf";for(const i of Fo[s].paths)o.stroke(new Path2D(i));o.restore(),o.fillStyle="#e9e1cf",o.font="700 52px Geist, system-ui, sans-serif",o.textBaseline="middle",o.fillText(Fo[s].label,168,84,310);const a=new Oe(t);return a.colorSpace=it,a.anisotropy=4,a}function ra(s,e,t){const o=new Vt;return aa.map(({id:a,logo:i,aspect:n,x:r,z:c,yaw:u,width:f,height:l,lift:d,frame:h,panel:m,lamp:p,category:g})=>{const v=new j,x=k(r,c);v.position.set(r,x,c),v.rotation.y=u,s.add(v);const w=L(h,.65,.16),z=L(m,.81),_=de(p,.52),S=d+l*.5,M=f*.5,T=l*.5,A=.15;ne(v,w,[[-M+A,-T],[M-A,-T],[M,-T+A],[M,T-A],[M-A,T],[-M+A,T],[-M,T-A],[-M,-T+A]],.24,0,S,0,.027),y(v,z,f-.22,l-.2,.31,0,S,0);for(const B of[-1,1])y(v,w,.2,d+.31,.25,B*f*.34,d*.4,0),y(v,z,.39,.15,.49,B*f*.34,.035,0),y(v,_,.4,.035,.055,B*(M-.39),d+.071,.164),y(v,_,.4,.035,.055,B*(M-.39),d+.071,-.164);const F=Math.min(f-.5,(l-.34)*n),Y=new _e(F,F/n),R=o.load(`./island-media/${i}`,t);R.colorSpace=it,R.anisotropy=4;const H=new J({map:R,transparent:!0,depthWrite:!1,toneMapped:!1});a==="hanzizap"&&H.color.setScalar(.8);for(const B of[-1,1]){const Q=new D(Y,H);Q.position.set(0,S,B*.166),Q.rotation.y=B<0?Math.PI:0,v.add(Q)}const $=new J({map:ia(g,h),toneMapped:!1});$.color.setScalar(.82);const C=.44,E=C*512/160,O=d-.3;y(v,w,E+.08,C+.08,.06,0,O,0);for(const B of[-1,1])y(v,w,.025,.14,.025,B*E*.32,O+C*.5+.1,0);const U=new _e(E,C);for(const B of[-1,1]){const Q=new D(U,$);Q.position.set(0,O,B*.032),Q.rotation.y=B<0?Math.PI:0,v.add(Q)}return e.add(r,c,f,.38,x-.2,l+d+.28,u),{id:a,box:new Zo().setFromObject(v)}})}const cs=Math.PI*2,la=new I("#2e7255"),ca=new I("#7d9e58"),da=new I("#41747a"),fa=new I("#8d8052"),ua=new I("#74654f");function St(s,e,t){const o=k(s,e),a=.41+Math.sin(s*1.37+e*.64)*.07+Math.cos(s*.43-e*.77)*.15;return t.copy(la).lerp(ca,a+Math.max(0,o)*.062),t.lerp(da,Math.exp(-((s+15)**2+(e+1)**2)/54)*.59),t.lerp(fa,Math.exp(-((s-13)**2+(e+4)**2)/39)*.77),t.lerp(ua,Math.max(0,(ye(s,e)-.83)*3.4)+Math.max(0,-.5-o)*.21),t}function Kt(s,e,t){s.onBeforeCompile=o=>{o.vertexShader=`varying vec3 terrainPoint;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
terrainPoint = position;`),o.fragmentShader=`
      varying vec3 terrainPoint;
      float earthHash(vec2 p) {
        vec3 q = fract(vec3(p.xyx) * .1031);
        q += dot(q, q.yzx + 33.33);
        return fract((q.x + q.y) * q.z);
      }
      float earthShade(vec2 p) {
        vec2 cell = floor(p);
        vec2 f = fract(p);
        f *= f * (3.0 - 2.0 * f);
        return mix(mix(earthHash(cell), earthHash(cell + vec2(1,0)), f.x),
          mix(earthHash(cell + vec2(0,1)), earthHash(cell + 1.0), f.x), f.y);
      }
    `+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 groundUV = terrainPoint.xz + terrainPoint.y * vec2(.42, .86);
      vec2 gritUV = groundUV * ${t.toFixed(2)};
      float sharpness = 1.0 - smoothstep(.42, 1.32, length(fwidth(gritUV)));
      float grit = (earthShade(gritUV) - .5) * sharpness;
      float coarse = earthShade(groundUV * .83 + 4.0) - .5;
      diffuseColor.rgb *= 1.0 + grit * ${e.toFixed(2)} + coarse * .18;`)},s.customProgramCacheKey=()=>`ground-${e}-${t}`}function ha(){const t=[0,k(0,0),0],o=[St(0,0,new I)],a=[];for(let n=1;n<=37;n++)for(let r=0;r<144;r++){const c=Re((r+n%2*.5*(n<37?1:0))/144*cs,n/37),[u,f]=c;t.push(u,k(u,f),f),o.push(St(u,f,new I));const l=1+(n-1)*144+r,d=1+(n-1)*144+(r+1)%144;n===1?a.push(0,d,l):a.push(l-144,d,l,l-144,d-144,d)}const i=new oe;return i.setAttribute("position",new N(t,3)),i.setAttribute("color",vo(o)),i.setIndex(a),i.computeVertexNormals(),i}function Oo(s,e,t,o,a){const i=[1,1,.96,.985,.83,.765,.63,.34,.035,0],n=[0,-.65,-2.1,-3.05,-4.65,-6.6,-8.65,-11.9,-13.3,-13.82],r=["#746e56","#695451","#635569","#937364","#594e66","#484656","#63536b","#45415a","#4b4357","#3c384e"].map(h=>new I(h)),c=[],u=[],f=[];for(let h=0;h<n.length;h++)for(let m=0;m<s;m++){const p=m/s*cs,g=Math.sin(p*5+h*.59)*.67+Math.cos(p*13-.9)*.22,v=Math.sin(p*39+.4)*.2+Math.cos(p*49)*.12,x=h>0&&h<9?(g+v)*(.031+h*.003):0,[w,z]=Re(p,i[h]+x),[_,S]=Re(p),M=h>0?Math.sin(p*4+.6)*.55+g*.44:0;if(c.push(t+(w-h*h*.025)*e,o+(n[h]+k(_,S)/(1+h*.18)+M)*e,a+(z+h*h*.022)*e),u.push(r[h].clone().multiplyScalar(.87+g*.1+v*.44)),h>0){const T=h*s+m,A=h*s+(m+1)%s;f.push(T-s,A,T,T-s,A-s,A)}}const l=new oe;l.setAttribute("position",new N(c,3)),l.setAttribute("color",vo(u)),l.setIndex(f);const d=l.toNonIndexed();return l.dispose(),d.computeVertexNormals(),d}function pa(s){const e=[];for(let t=0;t<s.length-1;t++){const[o,a]=s[Math.max(0,t-1)],[i,n]=s[t],[r,c]=s[t+1],[u,f]=s[Math.min(s.length-1,t+2)],l=Math.ceil(Math.hypot(r-i,c-n)*4);for(let d=0;d<l;d++){const h=d/l,m=(p,g,v,x)=>.5*(2*g+(-p+v)*h+(2*p-5*g+4*v-x)*h*h+(-p+3*g-3*v+x)*h*h*h);e.push(new ee(m(o,i,r,u),m(a,n,c,f)))}}return e.push(new ee(...s[s.length-1])),e}const ds=rn.map(pa),ma=new I("#b89f71"),ga=new I("#c7af84");function va(){const s=[],e=[],t=[],o=[-1,-.79,-.32,.19,.8,1],a=ge(19309);for(const[n,r]of ds.entries()){const c=s.length/3,u=n===0?.94:.66;for(const[f,l]of r.entries()){const d=r[Math.max(0,f-1)],h=r[Math.min(r.length-1,f+1)],m=new ee(h.y-d.y,d.x-h.x).normalize(),p=u*(.9+.11*Math.sin(f*.32)+.13*a()),g=Math.min(1,(f+2)/5,(r.length-f)/7);for(const[v,x]of o.entries()){const w=l.x+m.x*x*p,z=l.y+m.y*x*p;s.push(w,k(w,z)+.041+.003*n,z);const _=Math.abs(x)>.99?.02:Math.min(1,(1-Math.abs(x))*1.95);e.push(St(w,z,new I).lerp(v%2===0?ma:ga,_*g).multiplyScalar(.9+a()*.2))}if(f!==0)for(let v=1;v<o.length;v++){const x=c+f*o.length+v,w=x-o.length;t.push(w-1,x-1,x,w-1,x,w)}}}const i=new oe;return i.setAttribute("position",new N(s,3)),i.setAttribute("color",vo(e)),i.setIndex(t),i.computeVertexNormals(),i}function wa(s){const e=new pe({vertexColors:!0,roughness:1});Kt(e,.23,6.2);const t=new D(ha(),e);t.receiveShadow=!0,t.castShadow=!0,s.add(t);const o=new pe({vertexColors:!0,roughness:.96});Kt(o,.31,3.6);const a=new D(Oo(144,1,0,0,0),o);a.receiveShadow=!0,a.castShadow=!0,s.add(a);const i=new pe({vertexColors:!0,roughness:.92});Kt(i,.39,15.6);const n=new D(va(),i);n.receiveShadow=!0,s.add(n);for(const[r,c,u,f]of[[-72,-3,-90,.38],[-46,-6,-84,.22],[49,-4,-93,.32],[75,-1.5,-138,.44],[89,-7,-67,.17],[-89,-5.2,-65,.29]]){s.add(new D(Oo(48,f,r,c,u),o));const l=new D(t.geometry,e);l.position.set(r,c,u),l.scale.setScalar(f),s.add(l)}}const Zt=8,Jt=8,xa=64,Wt=2.23,ya=Math.SQRT2-1,ba=4,Lo=1.8,Ma=2.0625;function Sa(s,e,t,o){const a=t.matrixWorld.elements,i=s*a[0]+e*a[2],n=-s*a[2]+e*a[0],r=Math.abs(i),c=Math.abs(n),u=ya*(o%2===1?.72:1);return Math.min(r,c)>=Math.max(r,c)*u?n<0?i<0?3:5:i<0?1:7:r>c?i<0?2:6:n<0?4:0}function Go(s,e,t,o){let a=!1;const i=s.load(new URL(`./island-media/andi/${e}.webp`,document.baseURI).href,()=>{a=!0,o()});i.colorSpace=it,i.magFilter=Gt,i.minFilter=Gt,i.generateMipmaps=!1,i.repeat.set(1/t,1/Zt);const n=new st(new Ct({map:i,transparent:!1,alphaTest:.5,toneMapped:!1}));return n.name=`Andi ${e}`,n.scale.set(Wt,Wt,1),n.center.set(.5,1/xa),n.position.y=.044,n.visible=!1,{sprite:n,get loaded(){return a},pose(r,c){i.offset.set(c/t,(Zt-1-r)/Zt)}}}function za(){const s=document.createElement("canvas");s.width=s.height=64;const e=s.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.45,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);const o=new Oe(s),a=new j;a.name="Footstep dust";const i=.75,n=Array.from({length:14},()=>{const c=new st(new Ct({map:o,color:"#a99fc8",transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0}));return c.visible=!1,a.add(c),{sprite:c,age:i,drift:new b}});let r=0;return{group:a,spawn(c,u,f,l){const d=n[r];r=(r+1)%n.length,d.age=0,d.sprite.position.set(c-f*.25+(Math.random()-.5)*.2,k(c,u)+.12,u-l*.25),d.drift.set(-f*.35+(Math.random()-.5)*.3,.32,-l*.35+(Math.random()-.5)*.3),d.sprite.visible=!0},update(c){for(const u of n){if(u.age>=i)continue;u.age=Math.min(i,u.age+c);const f=u.age/i;u.sprite.position.addScaledVector(u.drift,c*(1-f)),u.sprite.scale.setScalar(.28+f*.75),u.sprite.material.opacity=.34*(1-f)*Math.min(1,f*6),u.sprite.visible=u.age<i}}}}function Ta(s,e){const t=new j;t.name="Andi";const o=new Vt,a=Go(o,"walk",Jt+1,e),i=Go(o,"sprint",Jt,e);t.add(a.sprite,i.sprite);const n=new D(new _e(1.62,1.38),new re({uniforms:{tint:{value:new I("#201c28")}},transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
      varying vec2 coords;
      void main() {
        coords = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 tint;
      varying vec2 coords;
      void main() {
        float radius = length((coords - .5) * vec2(2.2, 2.6));
        gl_FragColor = vec4(tint, .57 * (1.0 - smoothstep(.09, .91, radius)));
        #include <colorspace_fragment>
      }
    `}));n.position.y=.049,t.add(n);const r=za(),c=new b(0,0,1),u=new b,f=new b,l=ba/s;let d=4,h="idle",m=0,p=!1,g=-1;return{root:t,dust:r.group,get ready(){return a.loaded},update(v,x,w,z,_,S,M){const T=v.x-t.position.x,A=v.z-t.position.z;t.position.copy(v),u.copy(z.position).sub(v),u.y-=.044;const F=u.length(),Y=Math.min(.75,F*.25);u.multiplyScalar(Y/Math.max(F,.001));const R=(F-Y)/Math.max(F,.001);for(const fe of[a.sprite,i.sprite])fe.position.set(u.x,.044+u.y,u.z),fe.scale.set(Wt*R,Wt*R,1);const H=p&&!M&&!S?Math.hypot(T,A):0,$=H/w;p=!0;const C=$>.015;d=Sa(C?T:Math.sin(x),C?A:Math.cos(x),z,d);const E=s*(h==="sprint"?1.035:1.075);if(h=C?_||$<E?"walk":"sprint":"idle",h==="idle")m=0;else{const fe=$*l/(2*Lo),Ae=Ye.clamp(Math.sqrt(fe),.7,2.2),be=Ma*Lo*Ae;m=(m+H*l/be)%1}const O=h==="sprint"&&i.loaded,U=Math.floor(m*Jt);O&&U!==g&&(U===1||U===5)&&!so.matches&&H>0&&r.spawn(v.x,v.z,T/H,A/H),g=O?U:-1,r.update(w),a.sprite.visible=a.loaded&&!O,i.sprite.visible=O,O?i.pose(d,U):a.pose(d,h==="idle"?0:U+1),n.visible=a.loaded&&!S;const{x:B,z:Q}=v;f.set(k(B-.29,Q)-k(B+.29,Q),.58,k(B,Q-.29)-k(B,Q+.29)).normalize(),n.quaternion.setFromUnitVectors(c,f)}}}const eo=[.25,.35,.28],No=[1.04,1.1,.94],to=[1.66,1.52,.98],Uo=(s,e,t)=>[s[0]+(e[0]-s[0])*t,s[1]+(e[1]-s[1])*t,s[2]+(e[2]-s[2])*t];function Ca(s,e,t){return s<.45?Uo(e,No,Math.pow(s/.45,.8)):Uo(No,t,Math.pow((s-.45)/.55,1.4))}const Et=new b,Pa=new b,_a=new b(0,1,0);function Aa(s,e){const t=Math.cos(e.angle),o=Math.sin(e.angle),a=l=>{const d=e.lean*l*l,h=e.height*(2*l*(1-l)*.82+l*l*(1-e.droop*.75));return[e.x+t*d,h,e.z+o*d]},i=l=>e.width*Math.pow(Math.max(0,1-Math.pow(l,1.6)),.9),n={positions:[],normals:[],shade:[],sway:[],phase:[],indices:[],heart:e.heart},r=(l,d)=>{n.positions.push(l[0],l[1],l[2]);const h=a(Math.max(0,d-.05)),m=a(Math.min(1,d+.05)),p=(m[0]-h[0])*t+(m[2]-h[2])*o,g=m[1]-h[1],v=Math.max(1e-5,Math.hypot(p,g));Et.set(-t*g/v,p/v,-o*g/v).multiplyScalar(.6).addScaledVector(_a,.75).addScaledVector(Pa.set(t,0,o),.3).normalize(),n.normals.push(Et.x,Et.y,Et.z);const x=Ca(d,e.root,e.tip),w=e.value*(1-e.inner*.26*Math.pow(1-d,1.5));return n.shade.push(x[0]*w,x[1]*w,x[2]*w),n.sway.push(d),n.phase.push(e.phase),n.sway.length-1},c=[];for(let l=0;l<e.segments;l++){const d=l/e.segments,h=a(d),m=e.angle+Math.PI*.5+e.twist*d,p=i(d),g=Math.cos(m)*p,v=Math.sin(m)*p;c.push([r([h[0]-g,h[1],h[2]-v],d),r([h[0]+g,h[1],h[2]+v],d)])}for(let l=0;l<c.length-1;l++){const[d,h]=c[l],[m,p]=c[l+1];n.indices.push(d,h,p,d,p,m)}const[u,f]=c[c.length-1];n.indices.push(u,f,r(a(1),1)),s.push(n)}function fs(s){let e=s;return()=>(e=e*16807%2147483647,(e-1)/2147483646)}function us(s,e,t){const o=t()*Math.PI*2;for(let a=0;a<e.blades;a++){const i=e.blades>1?a/(e.blades-1):0,n=o+a*2.39996+(t()-.5)*.4,r=e.spread*Math.sqrt(i)*(.7+t()*.3);Aa(s,{x:e.x+Math.cos(n)*r,z:e.z+Math.sin(n)*r,angle:n+(t()-.5)*.5,height:e.height*(1-i*e.fall)*(.88+t()*.24),width:e.width*(.85+t()*.3)*(1-i*.15),lean:e.lean*(.25+i*.95)*(.8+t()*.4),droop:e.droop*Math.pow(i,.8)+t()*.08,twist:(t()-.5)*.9,phase:t(),segments:a<e.curved?3:2,value:e.value*(.93+t()*.14),inner:1-i,heart:[e.x,e.z],root:[eo[0]*e.tint[0],eo[1]*e.tint[1],eo[2]*e.tint[2]],tip:[to[0]*e.tint[0],to[1]*e.tint[1],to[2]*e.tint[2]]})}}const ka=s=>s<.28?[1.05,1.03,.88]:s>.74?[.92,1,1.05]:[1,1,1];function Ra(s,e,t){return Array.from({length:s},(o,a)=>{const i=e*Math.sqrt((a+.5)/s),n=a*2.39996+t()*.6;return[Math.cos(n)*i+(t()-.5)*.08,Math.sin(n)*i+(t()-.5)*.08]})}function hs(s,e){const t=[],o=[],a=[],i=[],n=[],r=[],c=new b;for(const f of s){for(let d=0;d<f.sway.length;d++){const h=f.positions[d*3]-f.heart[0],m=f.positions[d*3+2]-f.heart[1],p=Math.hypot(h,m);c.set(h,0,m).multiplyScalar(p>1e-4?1/p:0).multiplyScalar(e*(.35+.65*f.sway[d])),c.x+=f.normals[d*3],c.y+=f.normals[d*3+1],c.z+=f.normals[d*3+2],c.normalize(),f.normals[d*3]=c.x,f.normals[d*3+1]=c.y,f.normals[d*3+2]=c.z}const l=i.length;t.push(...f.positions),o.push(...f.normals),a.push(...f.shade),i.push(...f.sway),n.push(...f.phase);for(const d of f.indices)r.push(l+d)}const u=new oe;return u.setIndex(r),u.setAttribute("position",new N(t,3)),u.setAttribute("normal",new N(o,3)),u.setAttribute("color",new N(a,3)),u.setAttribute("aSway",new N(i,1)),u.setAttribute("aPhase",new N(n,1)),u.computeBoundingSphere(),u}function Ea(s){const e=[],t=fs(2711),o=s?5:7;for(const[a,i]of Ra(6,.55,t)){const n=.82+t()*.36;us(e,{x:a,z:i,blades:o,height:.7*n,fall:.4,spread:.3,lean:.44,droop:.5,width:s?.052:.046,curved:s?0:2,tint:ka(t()),value:.9+t()*.2},t)}return hs(e,.45)}function Da(){const s=[];return us(s,{x:0,z:0,blades:13,height:1,fall:.38,spread:.12,lean:.44,droop:.85,width:.042,curved:13,tint:[1,1,1],value:1},fs(9127)),hs(s,.85)}const Ia=`
float meadowGust;
vec3 meadowWind(vec3 root, vec3 up, float t, float phase) {
  vec3 dir = uWindDir - up * dot(uWindDir, up);
  dir = dir / max(length(dir), 1e-4);
  float g1 = sin(dot(root, uWindDir * 0.085 + vec3(0.031, -0.047, 0.022)) - uTime * 0.7);
  float g2 = sin(dot(root, uWindDir * 0.06 + vec3(-0.052, 0.018, 0.041)) - uTime * 0.43 + 1.7);
  float g3 = sin(dot(root, vec3(0.017, 0.029, -0.023)) + uTime * 0.11);
  meadowGust = smoothstep(0.35, 1.0, (g1 + g2) * 0.5 + g3 * 0.35);
  float along = dot(root, uWindDir);
  float wave = sin(along * 0.42 - uTime * 1.9 + sin(dot(root, vec3(0.13, 0.07, -0.11))) * 1.6) * 0.5 + 0.5;
  float clump = fract(sin(dot(root, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
  float stiff = 0.75 + clump * 0.5;
  float flutter = sin(uTime * (2.6 + phase * 1.9) + phase * 6.2832 + clump * 6.2832);
  float strength = 0.25 + uWind * 1.1;
  float push = strength * stiff * (0.18 + wave * 0.32 + meadowGust * 0.75) + flutter * 0.07 * strength;
  vec3 side = cross(up, dir);
  float sway = sin(uTime * 0.83 + clump * 4.0 + along * 0.15) * 0.12 * strength;
  return (dir * push + side * sway) * t * t;
}
vec3 meadowComb(vec3 p, vec3 up) {
  vec3 comb = vec3(sin(dot(p, vec3(0.071, 0.043, -0.052)) + 0.7), sin(dot(p, vec3(-0.038, 0.066, 0.049)) + 2.1), sin(dot(p, vec3(0.057, -0.061, 0.035)) + 4.4))
    + 0.6 * vec3(sin(dot(p, vec3(0.31, -0.22, 0.17)) + 1.3), sin(dot(p, vec3(0.19, 0.27, -0.33)) + 3.7), sin(dot(p, vec3(-0.26, 0.21, 0.29)) + 5.9))
    + 0.55 * vec3(sin(dot(p, vec3(0.83, 0.61, -0.52)) + 0.4), sin(dot(p, vec3(-0.57, 0.94, 0.41)) + 2.6), sin(dot(p, vec3(0.66, -0.48, 0.97)) + 4.8));
  return comb - up * dot(comb, up);
}
`;function Ba(s){const e=new Ys({vertexColors:!0,side:at}),t={value:.35},o={value:new b(.8,.15,.55).normalize()};return e.onBeforeCompile=a=>{a.uniforms.uTime=s,a.uniforms.uWind=t,a.uniforms.uWindDir=o,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute float aSway;
attribute float aPhase;
uniform float uTime;
uniform float uWind;
uniform vec3 uWindDir;
varying float vTip;
${Ia}`).replace("#include <begin_vertex>",`#include <begin_vertex>
{
  mat4 plant = modelMatrix * instanceMatrix;
  mat3 basis = mat3(plant);
  vec3 root = (plant * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  vec3 up = vec3(0.0, 1.0, 0.0);
  vec3 axisScale = vec3(dot(basis[0], basis[0]), dot(basis[1], basis[1]), dot(basis[2], basis[2]));
  float seed = fract(sin(dot(root, vec3(7.13, 157.1, 113.7))) * 43758.5453);
  // Low sweeps between taller heads, so the meadow reads in masses.
  float swale = 0.5 + 0.25 * (sin(dot(root, vec3(0.41, -0.25, 0.33)) + 1.3) + sin(dot(root, vec3(-0.22, 0.38, 0.29)) + 4.1));
  transformed.y *= mix(.62, 1.10, smoothstep(.20, .74, swale));
  // No two clumps alike: each squashed along its own axis.
  float sa = seed * 12.566;
  vec2 axis = vec2(cos(sa), sin(sa));
  transformed.xz += axis * dot(transformed.xz, axis) * (seed - 0.5) * 0.6;
  // Wind and the combed flow in world space, carried back into the plant's frame; a bent blade
  // dips so its length is kept.
  float heightHere = max(transformed.y, 0.0) * sqrt(axisScale.y);
  vec3 push = meadowWind(root, up, aSway, aPhase) * heightHere * 0.5;
  push += meadowComb(root, up) * 0.68 * aSway * aSway * heightHere;
  vec3 local = (transpose(basis) * push) / axisScale;
  transformed.xz += local.xz;
  float lateral = length(local.xz);
  transformed.y = transformed.y * transformed.y / sqrt(transformed.y * transformed.y + lateral * lateral + 1e-6);
  vTip = aSway;
  // The meadow's colour field: cool teal, fresh green, warm olive-gold and a faint plum, in
  // rolling patches; a passing gust lights the tips it bends.
  float w2 = 0.5 + 0.25 * (sin(dot(root, vec3(-0.3, 0.18, 0.39)) + 2.2) + sin(dot(root, vec3(0.26, 0.34, -0.21)) + 5.3));
  vec3 tint = mix(vec3(0.72, 0.88, 0.98), vec3(1.0, 1.04, 0.95), smoothstep(0.28, 0.65, swale));
  tint = mix(tint, vec3(1.06, 1.0, 0.88), smoothstep(0.58, 0.82, swale * 0.8 + seed * 0.2));
  tint = mix(tint, vec3(1.04, 0.9, 1.0), smoothstep(0.74, 0.9, w2) * 0.45);
  vColor.rgb *= tint * (1.0 + meadowGust * aSway * (0.14 + uWind * 0.18));
  vColor.rgb = mix(vec3(dot(vColor.rgb, vec3(0.3, 0.59, 0.11))), vColor.rgb, 0.88);
}`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying float vTip;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize( vNormal );`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * (0.05 + 0.16 * vTip * vTip) * vec3(0.8, 0.9, 1.15);`)},e.customProgramCacheKey=()=>"pocket-orbit-meadow",e}function Fa(s,e,t,o,a){const i=Ba(t),n=ge(31337),r=new Xs,c=new I,u=new I,f=(g,v,x,w)=>ye(g,v)<.965&&x>me+.05&&!a(g,v,w)&&!e.solid(g,v,.3,x,x+.6),l=o?1.15:.82,d=[];for(let g=-28;g<=28;g+=l)for(let v=-22;v<=22;v+=l){const x=g+(n()-.5)*l*.8,w=v+(n()-.5)*l*.8,z=k(x,w);f(x,w,z,1.02)&&d.push([x,z,w])}const h=new ko(Ea(o),i,d.length);d.forEach(([g,v,x],w)=>{const z=(o?.72:.6)+n()*.2;r.position.set(g,v-.03,x),r.rotation.set(0,n()*Math.PI*2,0),r.scale.set(z,(.5+n()*.3)*1,z),r.updateMatrix(),h.setMatrixAt(w,r.matrix),St(g,x,u),c.copy(u).multiplyScalar(1.12+n()*.1),h.setColorAt(w,c)}),h.receiveShadow=!0,h.layers.set(1),s.add(h);const m=[];for(let g=0;g<(o?900:1800)&&m.length<(o?110:240);g++){const v=(n()-.5)*54,x=(n()-.5)*42,w=k(v,x);ye(v,x)<.8&&n()>.25||!f(v,x,w,1.3)||m.push([v,w,x])}const p=new ko(Da(),i,m.length);m.forEach(([g,v,x],w)=>{const z=.45+n()*.3;r.position.set(g,v-.03,x),r.rotation.set(0,n()*Math.PI*2,0),r.scale.set(z,z*(.8+n()*.4),z),r.updateMatrix(),p.setMatrixAt(w,r.matrix),St(g,x,u),c.copy(u).multiplyScalar(1.05+n()*.12),p.setColorAt(w,c)}),p.receiveShadow=!0,p.layers.set(1),s.add(p)}const Ze=L("#4a3c3a"),zt=L("#6a5548");let ps={value:0},mt=null;function Oa(){if(mt)return mt;const s=256,e=document.createElement("canvas");e.width=e.height=s;const t=e.getContext("2d");t.fillStyle="#ffffff";const o=ge(1337),a=(n,r,c,u,f)=>{t.save(),t.translate(n,r),t.rotate(f),t.beginPath(),t.moveTo(0,-c/2),t.quadraticCurveTo(u,-c*.1,0,c/2),t.quadraticCurveTo(-u,-c*.1,0,-c/2),t.fill(),t.restore()},i=s/2;for(let n=0;n<70;n++){const r=Math.sqrt(o())*s*.36,c=o()*Math.PI*2,u=i+Math.cos(c)*r,f=i+Math.sin(c)*r*.9;a(u,f,30+o()*26,11+o()*6,c+Math.PI/2+(o()-.5)*.9)}return t.beginPath(),t.arc(i,i,s*.2,0,Math.PI*2),t.fill(),mt=new Oe(e),mt.colorSpace=it,mt}function Ve(s,e=0,t=!1){const o=new pe({color:s,roughness:.8});return e&&(o.emissive=new I(s),o.emissiveIntensity=e),t&&(o.map=Oa(),o.alphaTest=.5,o.side=at),o.onBeforeCompile=a=>{a.uniforms.uLeafTime=ps,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform float uLeafTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      float leafLift = max(0.0, transformed.y - 1.2);
      float leafWave = sin(uLeafTime * .9 + transformed.x * .35 + transformed.z * .22);
      transformed.x += leafWave * .011 * leafLift;
      transformed.z += cos(uLeafTime * .7 + transformed.z * .31) * .008 * leafLift;`),a.fragmentShader=a.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
      ${t?"normal = normalize( vNormal );":""}`).replace("#include <emissivemap_fragment>",`
      #include <emissivemap_fragment>
      float leafRim = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), 2.4);
      vec3 leafRimColor = mix(vec3(.10, .32, .34), vec3(.34, .30, .62), clamp(normal.y * .5 + .5, 0.0, 1.0));
      totalEmissiveRadiance += leafRimColor * leafRim * .42 * diffuseColor.rgb * 3.0;
    `)},o.customProgramCacheKey=()=>`foliage-${e}-${t}`,o}const ms=["#2f6a52","#43805a","#5a9064","#3f7a63","#6f9768"],gs=["#2f5f74","#3f7a8c","#4f8e90","#4a7894","#6a9aa2"],vs=["#c66fae","#9a6fd6","#e38bb8","#7d8de6"],La=ms.map(s=>Ve(s)),Ga=gs.map(s=>Ve(s)),yo=(s,e)=>`#${new I(s).offsetHSL(0,-.02,e).getHexString()}`,Na=ms.map(s=>Ve(yo(s,.09),0,!0)),Ua=gs.map(s=>Ve(yo(s,.09),0,!0)),Wo=["#1f4d48","#285c50","#2f6a5a","#234f5a"].map(s=>Ve(s)),Dt=vs.map(s=>Ve(s,.32)),Ho=vs.map(s=>Ve(yo(s,.06),.38,!0)),Wa=de(16766704,2.2);function ro(s,e,t){const o=new Nt(s,e),a=ge(t),i=o.attributes.position,n=o.attributes.normal,r=new Map;for(let c=0;c<i.count;c++){const u=`${i.getX(c).toFixed(3)},${i.getY(c).toFixed(3)},${i.getZ(c).toFixed(3)}`;r.has(u)||r.set(u,.84+a()*.3);const f=r.get(u),l=i.getX(c),d=i.getY(c),h=i.getZ(c),m=Math.hypot(l,d,h)||1;n.setXYZ(c,l/m,d/m,h/m),i.setXYZ(c,l*f,d*f,h*f)}return o}function Be(s,e,t,o,a,i){const n=t.clone().sub(e),r=e.clone().lerp(t,.5);W(s,new $o(a,o,n.length()*1.05,7),i,r.x,r.y,r.z).quaternion.setFromUnitVectors(new b(0,1,0),n.normalize())}function Ha(s,e,t,o,a,i,n,r=!1){const c=k(t,o),u=r?Ga:La,f=r?Ua:Na,l=ge(n),d=new j;d.position.set(t,c-.18,o),d.rotation.y=i,d.scale.setScalar(a),s.add(d);const h=[new b(0,-.02,0),new b(-.11,.96,.09),new b(.055,1.88,.16),new b(.49,2.68,.2),new b(.75,3.3,.14)],m=[.238,.174,.118,.071,.023];for(let p=1;p<h.length;p++)Be(d,h[p-1],h[p],m[p-1],m[p],p%2===0?Ze:zt);for(let p=0;p<5;p++){const g=p*Math.PI*.4+l()*.31;Be(d,new b(-.02,.31,.03),new b(Math.cos(g)*.62,-.02,Math.sin(g)*.6),.12,.036,Ze)}for(let p=0;p<10;p++){const g=p/10,v=p*2.4+l()*.41,x=new b(Math.cos(v),0,Math.sin(v)),w=h[1].clone().lerp(h[4],.25+.67*g),z=(1-g*.69)*(1.32+l()*.51),_=w.clone().addScaledVector(x,z);_.y+=.31+l()*.19;const S=w.clone().lerp(_,.53);S.y-=.14,Be(d,w,S,.079-g*.033,.049,Ze),Be(d,S,_,.052,.017,zt);for(let M=0;M<3;M++){const T=S.clone().lerp(_,.22+M*.32),A=(1-g*.54)*(1-M*.18),F=W(d,ro(1,1,n+p*7+M),u[(p+M+1)%u.length],T.x,T.y+.1,T.z);F.scale.set((.9+l()*.25)*A,(.46+l()*.16)*A,(.86+l()*.22)*A),F.rotation.y=p*.94,F.rotation.z=-.16+l()*.35,lo(d,f[(p+M+1)%f.length],F.position,F.scale.x,F.scale.y,F.scale.z,M===0?6:4,l)}}for(let p=0;p<3;p++){const g=W(d,ro(.56-p*.09,1,n+91+p),u[2+p],.62+.139*p,3.07+.2*p,.14);g.scale.set(1.22,.57,.92),lo(d,f[2+p],g.position,.68-p*.1,.32-p*.05,.5-p*.08,4,l)}e.add(t,o,a*.43,a*.43,c-.2,a*1.8)}const Va=new b(0,0,1),gt=new b;function lo(s,e,t,o,a,i,n,r){for(let c=0;c<n;c++){const u=r()*Math.PI*2,f=-.25+r()*1.15;gt.set(Math.cos(u),f,Math.sin(u)).normalize();const l=(o+i)*(.62+r()*.26),d=W(s,new _e(l,l*(.8+r()*.3)),e,t.x+gt.x*o*.82,t.y+gt.y*a*.9,t.z+gt.z*i*.82);d.quaternion.setFromUnitVectors(Va,gt),d.rotateZ(r()*Math.PI*2)}}function qa(s,e,t,o,a,i){const n=ge(i),r=k(t,o),c=new j;c.position.set(t,r-.1,o),c.rotation.y=n()*6.28,c.scale.setScalar(a),s.add(c),P(c,Ze,.07,.14,1.3,0,.62,0,6);const u=4+Math.floor(n()*2);for(let f=0;f<u;f++){const l=f/u,d=(1-l*.72)*(.95+n()*.14),h=.95-l*.25,m=new po(d,h,7,1),p=m.attributes.position;for(let v=0;v<p.count;v++)p.getY(v)<0&&(p.setY(v,p.getY(v)-.08+n()*.05),p.setX(v,p.getX(v)*(.9+n()*.2)),p.setZ(v,p.getZ(v)*(.9+n()*.2)));m.computeVertexNormals();const g=W(c,m,Wo[(f+i)%Wo.length],(n()-.5)*.05,.9+f*.52,(n()-.5)*.05);g.rotation.y=n()*6.28}e.add(t,o,a*.5,a*.5,r-.2,a*3)}function ja(s,e,t,o,a,i){const n=ge(i),r=k(t,o),c=new j;c.position.set(t,r-.1,o),c.rotation.y=n()*6.28,c.scale.setScalar(a),s.add(c);const u=[new b(0,0,0),new b(.12,.8,.05),new b(-.05,1.55,.1),new b(.15,2.1,0)],f=[.17,.12,.08,.05];for(let h=1;h<u.length;h++)Be(c,u[h-1],u[h],f[h-1],f[h],zt);const l=Dt[i%Dt.length],d=Dt[(i+1)%Dt.length];for(let h=0;h<7;h++){const m=h*2.4+n()*.5,p=h===0?0:.55+n()*.45,g=u[3].x+Math.cos(m)*p,v=u[3].z+Math.sin(m)*p,x=u[3].y+.1+(h===0?.35:n()*.3-.1);h&&Be(c,u[2],new b(g,x-.1,v),.05,.02,zt);const w=W(c,ro(.5+n()*.2,1,i+h),h%3?l:d,g,x,v);if(w.scale.y=.7,lo(c,Ho[(i+(h%3?0:1))%Ho.length],w.position,.6,.38,.6,5,n),h&&n()>.35){const z=W(c,new Nt(.055,0),Wa,g*1.08,x-.42,v*1.08);z.castShadow=!1}}e.add(t,o,a*.4,a*.4,r-.2,a*2.5)}const Xa=[[-12.9,9.6,.95],[-19.4,10.9,.85],[-11.4,-4.6,.8],[-19.6,1.1,.78],[6.9,15.1,.82],[17.7,4.2,.74]];function Ya(s,e,t){const o=ge(48151);let a=0;const i=t?22:38;for(let n=0;n<900&&a<i;n++){const r=o()*Math.PI*2,c=.74+o()*.17,[u,f]=Re(r,c),l=k(u,f);f>12.5&&Math.abs(u-2)<9||l<me+.25||Tt(u,f,1.7)||e.solid(u,f,1.1,l-.5,l+3)||(qa(s,e,u,f,.8+o()*.65,3001+n),a++)}}const $a=[[-21.4,-1.2,1.22,.75,1],[-17.1,-7.15,1.32,.12,1],[-12.35,-5.4,.94,-1.2,1],[-17.95,2.62,.83,.68,1],[-22.2,5.9,.83,.24,1],[-8.15,-12.3,1.13,.28,0],[-.42,-16.85,1.12,-.43,0],[-9.65,-14.48,.78,1.1,0],[4.35,-15.45,1.29,.12,0],[8.67,-12.66,.88,1.68,0],[16.7,-10.47,1.01,-.29,0],[19.55,-6.5,1.03,.52,0],[22.02,-1.73,.79,-1,0],[20.45,5.3,1.26,.98,0],[18.05,10.94,1.12,-.4,0],[16.43,13.64,.66,2.12,0],[-7.15,13.7,1.13,.8,0],[-8.9,10.6,.86,1.46,0],[-3.2,14.32,.72,1.24,0],[-2.75,-6.9,.72,.26,0],[5.9,-.96,.78,-.46,0],[-10.5,-2.3,.72,.89,1],[-5.5,-4.75,.73,-.89,0]];function Tt(s,e,t){const o=t*t;return ds.some(a=>a.some(i=>(i.x-s)**2+(i.y-e)**2<o))}function Qa(s,e,t){const o=["#6f7073","#827263","#697b77","#9d8a76","#51636a"].map(r=>L(r)),a=["#49694f","#5d805f","#798b61"].map(r=>L(r)),i=[de(10466559,.9),de(16757611,.8),de(16744383,.9),de(16773280,.7)],n=ge(5256);for(let r=0;r<(t?290:505);r++){const c=(n()-.5)*56,u=(n()-.5)*42,f=k(c,u),l=ye(c,u);if(l>.995||f<me-.12||e.solid(c,u,.15,f,f+.3))continue;const h=l>.82?.23+n()**2*.79:.06+n()**2*.26;if(Tt(c,u,.89)&&h>.12)continue;const m=W(s,new yt(h,0),o[r%o.length],c,f-h*.06,u);if(m.scale.set(.98+n()*.52,.35+n()*.43,.75+n()*.39),m.rotation.set(.25,n()*6.28,(n()-.5)*.43),h>.64&&e.add(c,u,h*1.15,h*1.17,f-.3,h*.75),!(l>.91||h<.16||r%4!==0))for(let p=0;p<4;p++)W(s,new Nt(.2+n()*.25,0),a[p%a.length],c+(n()-.5)*.85,f+.132,u+(n()-.5)*.62).scale.set(1.22,.65+n()*.3,.78)}for(const[r,c,u]of[[-10.7,6.35,0],[-17.8,4.45,0],[-2.8,6.8,2],[3.5,3.84,1],[9.77,10.8,1],[15.76,11.53,3],[-5.4,-9.9,0],[15.2,-3.56,1],[3.12,14.72,3],[-4.88,11.4,2]])for(let f=0;f<(t?14:28);f++){const l=r+(n()-.5)*2.4,d=c+(n()-.5)*1.55,h=k(l,d),m=.19+n()*.31;if(Tt(l,d,.69)||h<me||e.solid(l,d,.1,h,h+.3))continue;P(s,a[f%3],.011,.018,m,l,h+m/2,d,5);const p=W(s,new Nt(.069+n()*.045,0),i[u],l,h+m,d);p.scale.y=.59}for(const[r,c]of[[-12.4,6.9],[-16.7,5.08],[-19.6,7.05],[-17.1,10.55]])if(!(k(r,c)<me-.2))for(let u=0;u<13;u++){const f=(n()-.5)*.92,l=(n()-.5)*.67,d=.21+n()*.62,h=P(s,a[u%3],.012,.023,d,r+f,k(r+f,c+l)+d/2,c+l,5);h.rotation.z=f*.22}}function Ka(s){const e=L("#a68c67");for(const[t,o]of[[[.565,.64,.715,.79],.895],[[1.881,1.954,2.027],.925]]){let a;for(const i of t){const[n,r]=Re(i,o),c=k(n,r);P(s,zt,.086,.11,1.04,n,c+.43,r,7),y(s,Ze,.235,.145,.235,n,c+.965,r).rotation.y=i;const u=new b(n,c+.73,r);if(a){const f=a.clone().lerp(u,.5);f.y-=.15,Be(s,a,f,.025,.023,e),Be(s,f,u,.023,.025,e)}a=u}}}function Za(s,e,t,o){ps=t,$a.forEach(([i,n,r,c,u],f)=>Ha(s,e,i,n,r,c,772+f*331,!!u)),Xa.forEach(([i,n,r],c)=>{const u=k(i,n);u>me+.2&&!Tt(i,n,1.2)&&!e.solid(i,n,.9,u-.5,u+2)&&ja(s,e,i,n,r,61+c*17)}),Ya(s,e,o),Qa(s,e,o),Fa(s,e,t,o,Tt),Ka(s),[-15,-1.02,10.5].forEach((i,n)=>{const[r,c]=n===0?ie:[i,15.65],u=k(r,c);u>me&&(y(s,Ze,.28,.14,.83,r,u+.04,c).rotation.y=n*.27)})}class Ja{constructor(e){this.land=e,this.camera.layers.enable(1)}camera=new Yo(48,1,.18,700);yaw=.19;pitch=.415;aspect=1;position=new b;aim=new b;target=new b;sample=new b;initialized=!1;intro=0;resize(e,t){this.aspect=e/Math.max(1,t),this.camera.aspect=this.aspect,this.camera.updateProjectionMatrix()}turn(e,t){this.yaw=(this.yaw-e*.0078)%(Math.PI*2),this.pitch=Ye.clamp(this.pitch+t*.0057,.16,1.08)}arrive(){this.intro=1}recenter(){this.yaw=.19,this.pitch=.415}update(e,t,o,a,i,n=!1){const r=this.aspect<.76,c=o?r?58:52:48;if(o)this.walkPose(t,r);else{const l=67.5/Math.max(.32,this.aspect),d=r?Math.max(82,l):63+Math.max(0,1.28-this.aspect)*28,h=i?0:Math.sin(a*.16)*1.5;if(this.position.set(12.9+h,r?38.5:24.6,d),this.aim.set(r?-.25:-9.75*Math.min(1,this.aspect/1.46),r?d*.229:7.9,0),this.intro>0&&!i){this.intro=Math.max(0,this.intro-e/4.6);const m=this.intro,p=m*m*(3-2*m),g=-.38*p,v=this.position.x-this.aim.x,x=this.position.z-this.aim.z,w=1+.14*p;this.position.set(this.aim.x+(v*Math.cos(g)-x*Math.sin(g))*w,this.position.y+10*p,this.aim.z+(v*Math.sin(g)+x*Math.cos(g))*w),this.aim.y+=3.5*p}}(o||i)&&(this.intro=0);const f=!this.initialized||n||i||this.intro>0?1:1-Math.exp(-e*(o?9:3.5));this.camera.position.lerp(this.position,f),this.target.lerp(this.aim,o?Math.min(1,f*1.22):f),this.camera.fov=Ye.lerp(this.camera.fov,c,f),this.camera.updateProjectionMatrix(),this.camera.lookAt(this.target),this.camera.updateMatrixWorld(),this.initialized=!0}walkPose(e,t){const o=Math.sin(this.yaw),a=Math.cos(this.yaw),i=t?8.9:9.3,n=i*Math.cos(this.pitch);this.aim.set(e.x-o*1.6,Math.max(-2,e.y)+1.78,e.z-a*1.6),this.position.set(e.x+o*n+a*.5,Math.max(-.5,e.y)+1.17+i*Math.sin(this.pitch),e.z+a*n-o*.5),this.sample.set(e.x,Math.max(-2,e.y)+1.5,e.z);for(let r=1;r<=20;r++){const c=r/20,u=Ye.lerp(this.sample.x,this.position.x,c),f=Ye.lerp(this.sample.y,this.position.y,c),l=Ye.lerp(this.sample.z,this.position.z,c);if(this.land.solid(u,l,.42,f-.39,f+.38)||ye(u,l)<1&&k(u,l)>f-.45){this.position.lerp(this.sample,1-Math.max(.2,(r-1)/20));break}}}}const ei=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowDown","ArrowRight"]),ti=new Set(["ShiftLeft","ShiftRight"]),oi=new Set(["KeyQ","KeyE"]),si=new Set(["Space","Enter","NumpadEnter"]);class ni{constructor(e,t,o,a){this.stick=t,this.paceButton=o;const i={signal:this.events.signal},n=(...p)=>p.some(g=>this.held.has(g)),r=()=>{const p=Number(n("KeyD","ArrowRight"))-Number(n("KeyA","ArrowLeft")),g=Number(n("KeyS","ArrowDown"))-Number(n("KeyW","ArrowUp"));this.axes.set(p+this.joystick.x,g+this.joystick.y),this.axes.lengthSq()>1&&this.axes.normalize(),a.invalidate()};e.addEventListener("keydown",p=>{p.altKey||p.ctrlKey||p.metaKey||p.isComposing||!a.active()||(ei.has(p.code)||ti.has(p.code)||oi.has(p.code)?(p.preventDefault(),this.held.add(p.code),r()):!p.repeat&&si.has(p.code)?(p.preventDefault(),a.inspect()):!p.repeat&&p.code==="KeyR"&&(p.preventDefault(),a.reset()))},i),window.addEventListener("keyup",p=>{this.held.delete(p.code)&&r()},i),e.addEventListener("blur",()=>{this.held.clear(),r()},i),window.addEventListener("blur",()=>this.clear(),i),o.addEventListener("pointerdown",p=>{p.button!==0||this.pacePointer!==null||!a.active()||(p.preventDefault(),this.pacePointer=p.pointerId,o.setPointerCapture(p.pointerId),o.setAttribute("data-held",""),a.invalidate())},i);const c=p=>{this.pacePointer===p.pointerId&&(this.pacePointer=null,o.removeAttribute("data-held"),a.invalidate())};o.addEventListener("pointerup",c,i),o.addEventListener("pointercancel",c,i),o.addEventListener("lostpointercapture",c,i);let u=null;e.addEventListener("pointerdown",p=>{p.button!==0||u||!a.active()||(u={id:p.pointerId,startX:p.clientX,startY:p.clientY,lastX:p.clientX,lastY:p.clientY,moving:!1},e.setPointerCapture(p.pointerId))},i),e.addEventListener("pointermove",p=>{if(a.active()){if(!u){p.pointerType==="mouse"&&a.hover(p.clientX,p.clientY);return}u.id===p.pointerId&&(!u.moving&&Math.hypot(u.startX-p.clientX,u.startY-p.clientY)<5||(u.moving=!0,a.look(p.clientX-u.lastX,p.clientY-u.lastY),u.lastX=p.clientX,u.lastY=p.clientY))}},i),e.addEventListener("pointerup",p=>{!u||u.id!==p.pointerId||(!u.moving&&a.active()&&a.pick(p.clientX,p.clientY),u=null)},i);const f=p=>{u?.id===p.pointerId&&(u=null)};e.addEventListener("pointercancel",f,i),e.addEventListener("lostpointercapture",f,i),e.addEventListener("pointerleave",()=>e.removeAttribute("data-inspectable"),i);const l=t.querySelector("span");let d=-1;const h=p=>{const g=t.getBoundingClientRect(),v=g.width*.32;this.joystick.set((p.clientX-g.left-g.width/2)/v,(p.clientY-g.top-g.height/2)/v),this.joystick.lengthSq()>1&&this.joystick.normalize(),l.style.transform=`translate(${this.joystick.x*v}px, ${this.joystick.y*v}px)`,r()};t.addEventListener("pointerdown",p=>{d!==-1||!a.active()||(p.preventDefault(),d=p.pointerId,t.setPointerCapture(d),h(p))},i),t.addEventListener("pointermove",p=>{p.pointerId===d&&a.active()&&h(p)},i);const m=p=>{d===p.pointerId&&(d=-1,this.joystick.set(0,0),l.style.removeProperty("transform"),r())};t.addEventListener("pointerup",m,i),t.addEventListener("pointercancel",m,i),t.addEventListener("lostpointercapture",m,i)}axes=new ee;held=new Set;joystick=new ee;events=new AbortController;pacePointer=null;get turn(){return Number(this.held.has("KeyE"))-Number(this.held.has("KeyQ"))}get walkHeld(){return this.pacePointer!==null||this.held.has("ShiftLeft")||this.held.has("ShiftRight")}clear(){this.held.clear(),this.joystick.set(0,0),this.axes.set(0,0),this.stick.querySelector("span").style.removeProperty("transform");const e=this.pacePointer;this.pacePointer=null,this.paceButton.removeAttribute("data-held"),e!==null&&this.paceButton.hasPointerCapture(e)&&this.paceButton.releasePointerCapture(e)}dispose(){this.events.abort()}}function ai(s){const e=new Set,t=new Set,o=new Set;s.traverse(a=>{if("geometry"in a&&a.geometry instanceof oe&&e.add(a.geometry),a instanceof D&&"instanceMatrix"in a&&"dispose"in a&&typeof a.dispose=="function"&&a.dispose(),!("material"in a))return;const i=Array.isArray(a.material)?a.material:[a.material];for(const n of i)if(n instanceof $s){t.add(n);for(const r of Object.values(n))r instanceof Ro&&o.add(r);if(n instanceof re)for(const r of Object.values(n.uniforms))r.value instanceof Ro&&o.add(r.value)}});for(const a of o)a.dispose();for(const a of e)a.dispose();for(const a of t)a.dispose();s.clear()}const bo=3.5,ii=bo*1.6,Te=.9,ri=[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[-1,1],[1,-1],[1,1]];function li(s,e,t,o){if(s.clearPath(e,t,...o))return[o];const a=(l,d)=>{const h=Math.round(l/Te),m=Math.round(d/Te);let p=null,g=1/0;for(let v=-2;v<=2;v++)for(let x=-2;x<=2;x++){const w=h+v,z=m+x,_=w*Te,S=z*Te,M=Math.hypot(_-l,S-d);M<g&&s.canStand(_,S,.025)&&s.clearPath(l,d,_,S)&&(p=[w,z],g=M)}return p},i=a(e,t),n=a(...o);if(!i||!n)return[];const r=(l,d)=>Math.hypot(n[0]-l,n[1]-d),c={x:i[0],z:i[1],cost:0,estimate:r(...i),last:null,checked:!1},u=[c],f=new Map([[i.join(","),c]]);for(;u.length;){let l=0;for(let h=1;h<u.length;h++)u[h].estimate<u[l].estimate&&(l=h);const d=u.splice(l,1)[0];if(d.x===n[0]&&d.z===n[1]){const h=[o];for(let g=d;g;g=g.last)h.push([g.x*Te,g.z*Te]);h.reverse();const m=[];let p=[e,t];for(let g=0;g<h.length;g++){for(;g+1<h.length&&s.clearPath(...p,...h[g+1]);)g++;p=h[g],m.push(p)}return m}d.checked=!0;for(const[h,m]of ri){const p=d.x+h,g=d.z+m,v=`${p},${g}`,x=f.get(v),w=d.cost+Math.hypot(h,m);if(x&&(x.checked||w>=x.cost)||!s.clearPath(d.x*Te,d.z*Te,p*Te,g*Te))continue;const z=w+r(p,g);if(x)Object.assign(x,{cost:w,estimate:z,last:d});else{const _={x:p,z:g,cost:w,estimate:z,last:d,checked:!1};f.set(v,_),u.push(_)}}}return[]}class ci{constructor(e){this.land=e,this.reset()}position=new b;velocity=new ee;heading=Math.PI;falling=!1;gravity=0;path=[];brisk=!1;lastRange=1/0;obstruction=0;desired=new ee;get walkingRoute(){return this.path.length>0}get moving(){return this.velocity.lengthSq()>0}reset(){const[e,t]=ln;this.position.set(e,k(e,t),t),this.velocity.set(0,0),this.heading=Math.PI,this.falling=!1,this.gravity=0,this.cancel()}cancel(){this.path.length=0,this.lastRange=1/0,this.obstruction=0}guide(e,t=!1){this.cancel(),this.brisk=t;const{x:o,z:a}=this.position;return this.falling||(this.path=li(this.land,o,a,e)),this.walkingRoute}update(e,t,o,a){if(t.lengthSq()>.001){this.cancel();const h=Math.cos(o),m=Math.sin(o);this.desired.set(t.x*h+t.y*m,-t.x*m+t.y*h)}else if(this.path.length){const[h,m]=this.path[0];this.desired.set(h-this.position.x,m-this.position.z);const p=this.desired.length();p<.32?(this.path.shift(),this.lastRange=1/0,this.obstruction=0):(this.obstruction=p+.005<this.lastRange?0:this.obstruction+e,this.lastRange=p,this.obstruction>1.35&&this.cancel()),this.desired.multiplyScalar(1/Math.max(1,p)),this.path.length||this.desired.set(0,0)}else this.desired.set(0,0);const i=this.walkingRoute&&!this.brisk||a?bo:ii;if(this.desired.multiplyScalar(i),this.falling)return this.gravity-=14.3*e,this.position.y+=this.gravity*e,this.position.x+=this.velocity.x*e,this.position.z+=this.velocity.y*e,this.position.y<-7.7?(this.reset(),!0):!1;const n=this.desired.lengthSq()>.04?12.4:15.1;this.velocity.lerp(this.desired,1-Math.exp(-n*e)),this.velocity.lengthSq()<.001&&this.velocity.set(0,0);const r=this.position.x,c=this.position.z,u=r+this.velocity.x*e,f=c+this.velocity.y*e;this.canMove(u,f)?(this.position.x=u,this.position.z=f):(this.canMove(u,c)&&(this.position.x=u),this.canMove(this.position.x,f)&&(this.position.z=f));const l=this.position.x-r,d=this.position.z-c;if(Math.abs(l)+Math.abs(d)>4e-4){const h=Math.atan2(l,d),m=Math.atan2(Math.sin(h-this.heading),Math.cos(h-this.heading));this.heading+=m*(1-Math.exp(-e*14))}else this.desired.lengthSq()>.04&&this.velocity.multiplyScalar(.55);return ye(this.position.x,this.position.z)>1.003?(this.falling=!0,this.cancel()):this.position.y=k(this.position.x,this.position.z),!1}canMove(e,t){if(ye(e,t)>.975)return!1;const o=k(e,t);return o>me-.19&&o-this.position.y<.27&&!this.land.solid(e,t,es,o+.04,o+1.57)}}const Ht={rings:96,sides:24,length:96},di=1.15,co=11/Ht.length,we={jade:"#597d68",dark:"#334e47",belly:"#deca9f",mane:"#b45a30",maneLight:"#e88b40",horn:"#eee0bc",eye:"#ecb84c"};function Vo(s){const e=Math.min(1,Math.max(0,s/co));return Math.max(.035,1.9*Math.pow(1-Math.min(1,s),.72)*(1+.12*Math.sin(s*Math.PI))*(.72+.28*e*e*(3-2*e)))}function fi(){const{rings:s,sides:e}=Ht,t=(s+1)*(e+1),o=new oe,a=new Float32Array(t*3),i=new Float32Array(t*2),n=[],r=new I(we.jade),c=new I(we.belly),u=new I(we.dark),f=new I;for(let l=0;l<=s;l++)for(let d=0;d<=e;d++){const h=l*(e+1)+d,m=-Math.cos(d/e*Math.PI*2);if(f.copy(r).lerp(u,Math.max(0,m)*.24).lerp(c,Math.max(0,Math.min(1,(m-.06)*5))),f.toArray(a,h*3),i[h*2]=d/e,i[h*2+1]=l/s,l<s&&d<e){const p=h+e+1;n.push(h,h+1,p,h+1,p+1,p)}}return o.setAttribute("position",new N(new Float32Array(t*3),3)),o.setAttribute("normal",new N(new Float32Array(t*3),3)),o.setAttribute("color",new N(a,3)),o.setAttribute("uv",new N(i,2)),o.setIndex(n),o}function ws(s,e=24){const t=new oe,o=[],a=[],i=[];s.forEach(([n,r,c,u],f)=>{for(let l=0;l<=e;l++){const d=l/e*Math.PI*2,h=Math.sin(d),m=Math.cos(d);if(o.push(Math.sign(h)*Math.pow(Math.abs(h),.82)*r,u+Math.sign(m)*Math.pow(Math.abs(m),.88)*c,n),a.push(l/e,f/(s.length-1)),f<s.length-1&&l<e){const p=f*(e+1)+l,g=p+e+1;i.push(p,g,p+1,p+1,g,g+1)}}});for(const n of[0,s.length-1]){const r=o.length/3,c=s[n];o.push(0,c[3],c[0]),a.push(.5,n===0?0:1);for(let u=0;u<e;u++){const f=n*(e+1)+u;n===0?i.push(r,f,f+1):i.push(r,f+1,f)}}return t.setAttribute("position",new N(o,3)),t.setAttribute("uv",new N(a,2)),t.setIndex(i),t.computeVertexNormals(),t}const xt=[[-1.85,.06,.1,.45],[-1.45,1.3,1.03,.5],[-.5,1.85,1.25,.57],[.55,2.12,1.32,.59],[1.45,2.01,1.18,.5],[2.15,1.72,.92,.34],[2.95,1.36,.67,.18],[3.8,1.12,.52,.08],[4.6,.96,.42,.035],[5.18,.91,.37,.02],[5.48,.99,.36,.03],[5.67,.77,.3,.03],[5.8,.015,.025,.03]],ui=[[-.65,.03,.03,.03],[0,.98,.17,-.06],[1,1.05,.18,-.04],[2.2,.92,.16,-.04],[3.25,.84,.15,-.12],[3.9,.7,.12,-.15],[4.2,.33,.08,-.14],[4.28,.015,.015,-.12]];function xs(s){const e=Math.max(0,Math.min(1,(s-2.5)/1.5)),t=e*e*(3-2*e);return[.82-t*.08,.88-t*.26]}function fo(s){const e=xt,t=(o,a)=>{const i=c=>(e[c+1][a]-e[c][a])/(e[c+1][0]-e[c][0]);if(o===0)return i(0);if(o===e.length-1)return i(o-1);const n=i(o-1),r=i(o);return n*r<=0?0:2*n*r/(n+r)};for(let o=1;o<e.length;o++){if(s>e[o][0])continue;const a=Math.max(0,(s-e[o-1][0])/(e[o][0]-e[o-1][0])),i=e[o-1],n=e[o],r=n[0]-i[0],c=u=>(2*a*a*a-3*a*a+1)*i[u]+(a*a*a-2*a*a+a)*r*t(o-1,u)+(-2*a*a*a+3*a*a)*n[u]+(a*a*a-a*a)*r*t(o,u);return[s,c(1),c(2),c(3)]}return e[e.length-1]}function hi(s,e,t){const o=Math.max(0,Math.min(1,(t-5.12)/.4)),a=o*o*(3-2*o),i=(c,u,f,l)=>Math.exp(-Math.pow((Math.abs(s)-c)/f,2)-Math.pow((e-u)/l,2)),n=a*(i(.67,.12,.25,.2)*.11+i(.34,-.18,.28,.16)*.025+i(0,.26,.24,.2)*.035-i(.54,.16,.15,.07)*.105-i(0,-.12,.075,.18)*.045-i(.86,-.02,.065,.18)*.028);if(n<=0)return n;const r=Math.max(0,5.8-t);return r>1e-5?r*(1-Math.exp(-n/r)):0}function pi(){const s=[];xt.slice(1).forEach((a,i)=>{const n=xt[i][0],r=a[0]>=3.5?12:6;for(let c=0;c<r;c++)s.push(fo(n+(a[0]-n)*c/r))}),s.push(xt[xt.length-1]);const e=ws(s,80),t=e.getAttribute("position"),o=e.getAttribute("uv");for(let a=0;a<t.count;a++){const i=t.getZ(a),[,n,r,c]=fo(i),[u,f]=xs(i),l=o.getX(a)*Math.PI*2,d=Math.sign(Math.sin(l))*Math.pow(Math.abs(Math.sin(l)),u)*n,h=c+Math.sign(Math.cos(l))*Math.pow(Math.abs(Math.cos(l)),f)*r;if(a>=s.length*81)continue;o.setY(a,(i+1.85)/7.65),t.setX(a,d);const m=Math.max(0,Math.min(1,(h-c)/r)),p=Math.max(0,Math.min(1,(i+.7)/1.2))*Math.max(0,Math.min(1,(3.6-i)/1.2));t.setY(a,h+Math.exp(-d*d*3.5)*m*m*p*.11),t.setZ(a,i+hi(d,h,i))}return e.computeVertexNormals(),e}function ys(s,e){const[,t,o,a]=fo(e),[i,n]=xs(e),r=Math.pow(Math.min(1,Math.abs((s-a)/o)),1/n);return t*Math.pow(Math.sqrt(Math.max(0,1-r*r)),i)}const mi={z:1.85,y:.76,length:.62,height:.31,tilt:-.24};function Mo(s,e,t,o=0){const a=mi,i=a.z+s*a.length,n=a.y+a.tilt*s+e*(e>0?.86-s*.24:.82*(1-s*.16))*Math.pow(Math.max(0,1-s*s),.75)*a.height;return t.set(ys(n,i)+.065+.075*(1-s*s)*(1-e*e)+o,n,i)}function gi(){const s=[],e=[],t=[],o=new b,a=32,i=16;for(let r=0;r<=a;r++)for(let c=0;c<=i;c++)if(Mo(r/a*2-1,c/i*2-1,o),s.push(o.x,o.y,o.z),e.push(r/a,c/i),r<a&&c<i){const u=r*(i+1)+c,f=u+i+1;t.push(u,u+1,f,u+1,f+1,f)}const n=new oe;return n.setAttribute("position",new N(s,3)),n.setAttribute("uv",new N(e,2)),n.setIndex(t),n.computeVertexNormals(),n}function vi(){const s=[],e=[],t=new b,o=32,a=6;for(let n=0;n<=o;n++)for(let r=0;r<=a;r++){const c=n/o*2.8-1.75,u=r/a,f=Math.pow(Math.sin(n/o*Math.PI),.6);Mo(c,1,t);const l=t.x;if(t.y+=Math.max(0,-c-.45)*.27+u*.23*f*(.9-c*.24),t.z-=u*.16*f,t.x=Math.max(l-.14*u,ys(t.y,t.z)+.025)+Math.sin(u*Math.PI)*.09*f,s.push(t.x,t.y,t.z),n<o&&r<a){const d=n*(a+1)+r,h=d+a+1;e.push(d,d+1,h,d+1,h+1,h)}}const i=new oe;return i.setAttribute("position",new N(s,3)),i.setIndex(e),i.computeVertexNormals(),i}function wi(s,e){const t=Math.max(0,Math.min(1,e))*(s.length-1),o=Math.min(s.length-2,Math.floor(t)),a=t-o;return s[o]*(1-a)+s[o+1]*a}function Ue(s,e,t=22,o=8,a){const i=new Qs(s.map(l=>new b(...l))),n=i.computeFrenetFrames(t,!1),r=[],c=[],u=[];for(let l=0;l<=t;l++){const d=l/t,h=i.getPointAt(d),m=a?e*wi(a,d):e*Math.pow(1-d,.72)+.008;for(let p=0;p<=o;p++){c.push(p/o,l/t);const g=p/o*Math.PI*2,v=n.normals[l],x=n.binormals[l];if(r.push(h.x+m*(v.x*Math.cos(g)+x.x*Math.sin(g)),h.y+m*(v.y*Math.cos(g)+x.y*Math.sin(g)),h.z+m*(v.z*Math.cos(g)+x.z*Math.sin(g))),l<t&&p<o){const w=l*(o+1)+p,z=w+o+1;u.push(w,z,w+1,w+1,z,z+1)}}}const f=new oe;return f.setAttribute("position",new N(r,3)),f.setAttribute("uv",new N(c,2)),f.setIndex(u),f.computeVertexNormals(),f}function oo(s,e,t){const o=e.clone().sub(s),a=new b().crossVectors(o,new b(0,0,1)).normalize();a.lengthSq()<.01&&a.set(1,0,0);const i=new b().crossVectors(a,o).normalize(),n=[];for(let d=0;d<=10;d++){const h=d/10,m=s.clone().addScaledVector(o,h).addScaledVector(i,Math.sin(h*Math.PI)*t*.42),p=t*(.16*(1-h)+Math.pow(Math.sin(h*Math.PI),.75)*Math.pow(1-h,.35));n.push([-1,0,1,0].map((g,v)=>m.clone().addScaledVector(a,g*p*(g<0&&d===6?.67:g>0&&d===8?.48:1)).addScaledVector(i,v===1?p*.1:v===3?-p*.025:0)))}const r=[],c=[],u=[],f=[new I(we.maneLight),new I(we.mane),new I("#853f27"),new I(we.mane)];for(let d=0;d<4;d++){const h=r.length/3;for(let m=0;m<n.length;m++)for(const p of[d,(d+1)%4]){const g=n[m][p];if(r.push(g.x,g.y,g.z),f[d].toArray(c,c.length),m<n.length-1&&p===d){const v=h+m*2;u.push(v,v+1,v+2,v+1,v+3,v+2)}}}const l=new oe;return l.setAttribute("position",new N(r,3)),l.setAttribute("color",new N(c,3)),l.setIndex(u),l.computeVertexNormals(),l}const vt=.15;function xi(){const s=[];for(const a of[-1,1])for(let i=0;i<2;i++)for(let n=0;n<(i?7:9);n++){const r=(i?-.64:-.74)+n*(i?.33:.29),c=(i?1.36:1.72)+n%3*.13;s.push(oo(new b(a*(1.22+Math.cos(r)*.8),.36+Math.sin(r)*1.34,i?.15:-.85),new b(a*(1.25+Math.cos(r)*c),.45+Math.sin(r)*(i?1.8:2.3),(i?-1.55:-2.7)-n%3*.27),i?.3+n%2*.04:.42+n%3*.035))}for(let a=0;a<3;a++)s.push(oo(new b(0,1.8,-.3-a*.7),new b(0,2.8+a%2*.4,-2.3-a*.6),.6));const e=[];for(let a=0;a<9;a++){const i=(a/8-.5)*1.5,n=3.4-Math.abs(a-4)*.42;e.push(oo(new b(Math.sin(i)*.05,0,.25),new b(Math.sin(i)*n*.55,.25-Math.abs(i)*.35,-n),.34-Math.abs(a-4)*.03))}const t=[-1,1].map(a=>Ue(Array.from({length:25},(i,n)=>Mo(n/12-1,a,new b,.012).toArray()),a>0?.035:.04,28,6,[.1,1,1,.1])),o={body:fi(),head:pi(),jaw:ws(ui),eye:gi(),brow:vi(),lids:wt(t),mane:wt(s),tail:wt(e),horn:wt([Ue([[1.42,1.5,-.7],[1.74,2.7,-1.13],[1.97,3.8,-1.62],[1.75,4.45,-2.5]],.27,28,12),Ue([[1.74,2.7,-1.13],[2.35,3.05,-1.48],[2.72,3.66,-2.02]],.15,24,10),Ue([[1.91,3.63,-1.52],[2.35,3.85,-1.91],[2.51,4.2,-2.45]],.105,22,10)]),whisker:Ue([[1,-.24,5.12],[2.6,-.4,5.3],[4.5,.05,4.3],[4.8,.82,2.2],[4.3,1.38,.55]],.03,36,6),arm:Ue([[0,0,0],[.85,-.55,-.72],[1.25,-1.35,-.4],[1.02,-2.25,.6]],.6,22,12,[1,.98,.65,.6]),finger:Ue([[0,0,0],[0,-.12,.24],[0,-.38,.45],[0,-.56,.39]],.17,12,8,[1,.95,.7,.5]),spike:new po(.32,1.1,5)};for(const a of[...s,...e,...t])a.dispose();return o}function yi(s,e,t){const o=xi(),a=new pe({color:we.jade,roughness:.5,emissive:"#2f8a6a",emissiveIntensity:.7}),i={body:new pe({vertexColors:!0,roughness:.48,emissive:"#2f8a6a",emissiveIntensity:.6}),mane:new pe({vertexColors:!0,roughness:.6,emissive:we.maneLight,emissiveIntensity:.35,side:at}),horn:new pe({color:we.horn,roughness:.45}),belly:new pe({color:we.belly,roughness:.6}),dark:new pe({color:we.dark,roughness:.7}),eye:new J({color:new I(we.eye).multiplyScalar(2.2),toneMapped:!1})},n=new j;n.name="Pocket Orbit dragon",n.scale.setScalar(vt),n.position.set(t[0],k(t[0],t[1]),t[1]),s.add(n);const r=new D(o.body,i.body);r.frustumCulled=!1,r.castShadow=!0,n.add(r);const c=new j;c.scale.setScalar(di),n.add(c);const u=new D(o.head,a);u.castShadow=!0,c.add(u,new D(o.mane,i.mane));const f=new j;f.position.set(0,-.26,1.4),f.scale.set(.9,1,1),f.add(new D(o.jaw,i.belly)),c.add(f);for(const C of[-1,1]){const E=new j;E.scale.set(C,1,1),E.add(new D(o.eye,i.eye),new D(o.brow,i.dark),new D(o.lids,i.dark),new D(o.horn,i.horn),new D(o.whisker,i.horn)),c.add(E)}const l=[-1,1].map(C=>{const E=new j,O=new j;O.position.set(C*1.48,-.45,0),O.scale.set(C,1,1),O.add(new D(o.arm,a));for(const U of[-.28,0,.28]){const B=new D(o.finger,a);B.position.set(1.02+U,-2.39,1.02),B.rotation.y=U*.7,O.add(B)}return E.add(O),n.add(E),{mount:E,limb:O,side:C}}),d=Array.from({length:22},()=>{const C=new D(o.spike,i.mane);return n.add(C),C}),h=new D(o.tail,i.mane);h.scale.setScalar(2.3),n.add(h);const m=10.5/vt,p=.16,g=7/vt,v=new b,x=new b,w=new b,z=new b,_=new b,S=new b(0,1,0),M=new Bt;let T=0;const A=(C,E)=>{const O=T*p-C/m,U=m*(1+.14*Math.sin(O*2+1));return E.set(Math.cos(O)*U,g+Math.sin(O*3)*1.6/vt+Math.sin(O*1.3)*.8/vt,Math.sin(O)*U)},F=C=>{const E=C*Ht.length;A(E,v),A(E+.35,x),w.subVectors(v,x).normalize(),z.crossVectors(S,w).normalize(),_.crossVectors(w,z).normalize(),v.addScaledVector(z,Math.sin(T*1.15-C*8.5)*(.15+C*1.5)).addScaledVector(_,Math.sin(T*.8-C*6)*(.1+C*.7)),M.makeBasis(z,_,w)},Y=o.body.getAttribute("position"),R=o.body.getAttribute("normal"),{rings:H,sides:$}=Ht;return()=>{T=e.value;for(let C=0;C<=H;C++){const E=C/H,O=Vo(E);F(E);for(let U=0;U<=$;U++){const B=U/$*Math.PI*2,Q=Math.sin(B),fe=Math.cos(B),Ae=z.x*Q+_.x*fe,be=z.y*Q+_.y*fe,ct=z.z*Q+_.z*fe,ke=C*($+1)+U;Y.setXYZ(ke,v.x+Ae*O,v.y+be*O*.92,v.z+ct*O),R.setXYZ(ke,Ae,be,ct)}}Y.needsUpdate=!0,R.needsUpdate=!0,F(0),c.position.copy(v),c.quaternion.setFromRotationMatrix(M),f.rotation.x=.08+Math.max(0,Math.sin(T*.7))*.2,F(co);for(const C of l){C.mount.position.copy(v),C.mount.quaternion.setFromRotationMatrix(M);const E=Math.sin(T*.85-co*7);C.limb.rotation.x=.05+E*.09,C.limb.rotation.z=C.side*(.1+E*.05)}d.forEach((C,E)=>{const O=(E+1)/(d.length+3),U=Vo(O);F(O),C.position.copy(v).addScaledVector(_,U*.9),C.quaternion.setFromRotationMatrix(M),C.rotateX(-.5),C.scale.setScalar(Math.max(.25,U/1.9)*1.6)}),F(.985),h.position.copy(v),h.quaternion.setFromRotationMatrix(M),h.rotateY(Math.sin(T*1.9)*.22)}}function bi(){const s=document.createElement("canvas");s.width=s.height=128;const e=s.getContext("2d");for(let t=0;t<9;t++){const o=30+Math.random()*68,a=34+Math.random()*60,i=22+Math.random()*26,n=e.createRadialGradient(o,a,0,o,a,i);n.addColorStop(0,"rgba(255,255,255,.55)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,128,128)}return new Oe(s)}function qo(s,e,t){let o=[s.clone(),e.clone()],a=s.distanceTo(e)*t;for(let i=0;i<6;i++){const n=[o[0]];for(let r=1;r<o.length;r++){const c=o[r-1],u=o[r],f=c.clone().lerp(u,.5);f.x+=(Math.random()-.5)*a,f.z+=(Math.random()-.5)*a,f.y+=(Math.random()-.5)*a*.3,n.push(f,u)}o=n,a*=.55}return o}function It(s,e,t){const o=[],a=[],i=new b,n=new b,r=new b;s.forEach((u,f)=>{r.subVectors(s[Math.min(s.length-1,f+1)],s[Math.max(0,f-1)]).normalize(),n.subVectors(t,u).normalize(),i.crossVectors(r,n).normalize();const l=e*(1-f/s.length*.6);if(o.push(u.x-i.x*l,u.y-i.y*l,u.z-i.z*l,u.x+i.x*l,u.y+i.y*l,u.z+i.z*l),f<s.length-1){const d=f*2;a.push(d,d+1,d+2,d+1,d+3,d+2)}});const c=new oe;return c.setAttribute("position",new N(o,3)),c.setIndex(a),c}function Mi(s,e){const t=e[0]-9,o=e[1]-3.5,a=k(e[0],e[1]),i=a+6.5,n=new j;n.name="Dream Ocean thunderhead",s.add(n);const r=bi(),c=Array.from({length:14},(w,z)=>{const _=new Ct({map:r,color:"#2b2446",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),S=new st(_),M=z/14*Math.PI*2,T=3+z%3*3.2;return S.position.set(t+Math.cos(M)*T,i+z%4*1.1,o+Math.sin(M)*T*1.3),S.scale.setScalar(11+z%5*2.4),n.add(S),{sprite:S,material:_,drift:Math.random()*6.28}}),u=new J({color:new I("#b9a2ff").multiplyScalar(1.6),transparent:!0,opacity:0,blending:Pe,depthWrite:!1,toneMapped:!1}),f=new J({color:new I("#f4efff").multiplyScalar(3.2),transparent:!0,opacity:0,blending:Pe,depthWrite:!1,toneMapped:!1}),l=new j;s.add(l);const d=new Qo("#c8b6ff",0,34,1.4);d.position.set(t,a+6,o),s.add(d);const h=new I("#c9b8ff"),m=new I("#2b2446");let p=1.5,g=99,v=0;function x(w){for(const H of[...l.children])H.geometry.dispose();l.clear();const z=Math.random()<.35,_=Math.random()*Math.PI*2,S=z?3+Math.random()*4:2+Math.random()*7,M=(z?e[0]:t)+Math.cos(_)*S,T=(z?e[1]:o)+Math.sin(_)*S,A=new b(M,Math.max(Fe,k(M,T)),T),F=new b(t+(Math.random()-.5)*8,i,o+(Math.random()-.5)*6),Y=qo(F,A,.28),R=w.position;l.add(new D(It(Y,.55,R),u),new D(It(Y,.09,R),f));for(let H=0;H<3;H++){const $=Y[4+Math.floor(Math.random()*(Y.length*.55))],C=$.clone().add(new b((Math.random()-.5)*7,-3-Math.random()*5,(Math.random()-.5)*7)),E=qo($,C,.35);l.add(new D(It(E,.3,R),u),new D(It(E,.05,R),f))}d.position.copy(A).add(new b(0,3,0)),g=0}return{update(w,z,_,S){v+=(z-v)*Math.min(1,w*2);for(const A of c)A.material.opacity=v*.92,A.sprite.position.x+=Math.sin(g*.2+A.drift)*w*.1;n.visible=v>.01,!S&&v>.25&&(p-=w,p<=0&&(x(_),p=2.6+Math.random()*3.8)),g+=w;const M=g<.12?1:g<.42?.25:g<.52?.85:Math.max(0,1-(g-.52)/.35),T=S?0:M*v;u.opacity=T,f.opacity=T,l.visible=T>.01,d.intensity=T*90;for(const A of c)A.material.color.copy(m).lerp(h,T*.8);return T}}}const bs=1.22;function jo(s){Qt.common.includes("NIGHT_ACES")||(Qt.common+=`
      #ifdef NIGHT_ACES
      vec3 nightAces(vec3 color) {
        const mat3 inputMat = mat3(vec3(0.59719, 0.07600, 0.02840), vec3(0.35458, 0.90834, 0.13383),
          vec3(0.04823, 0.01566, 0.83777));
        const mat3 outputMat = mat3(vec3(1.60475, -0.10208, -0.00327), vec3(-0.53108, 1.10813, -0.07276),
          vec3(-0.07367, -0.00605, 1.07602));
        color = inputMat * (color * NIGHT_ACES / 0.6);
        vec3 a = color * (color + 0.0245786) - 0.000090537;
        vec3 b = color * (0.983729 * color + 0.4329510) + 0.238081;
        return clamp(outputMat * (a / b), 0.0, 1.0);
      }
      #endif
    `,Qt.tonemapping_fragment=`
      #if defined( TONE_MAPPING )
        gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
      #elif defined( NIGHT_ACES )
        gl_FragColor.rgb = nightAces( gl_FragColor.rgb );
      #endif
    `);const e=new Set;s.traverse(t=>{if(t instanceof D||t instanceof uo||t instanceof st)for(const o of Array.isArray(t.material)?t.material:[t.material])e.has(o)||!o.toneMapped||o.defines?.NIGHT_ACES||(e.add(o),o.defines={...o.defines,NIGHT_ACES:bs.toFixed(3)},o.needsUpdate=!0)})}function Si(s){const e=new cn,t={antialias:!e.light,alpha:!1,powerPreference:"default",stencil:!1},o=s.canvas.getContext("webgl2",t);if(!o)return null;const a=new Ks({canvas:s.canvas,context:o,...t});a.toneMapping=Xo,a.toneMappingExposure=bs,a.shadowMap.enabled=!0,a.shadowMap.type=Zs,a.shadowMap.autoUpdate=!1,a.shadowMap.needsUpdate=!0;const i=new Js;i.fog=new en("#0b0e28",.0046);const n=new j;i.add(n),i.add(new tn("#94a6ff","#43305a",1.55));const r=new $t("#c7d4ff",2.05);r.position.set(-24,33,24),r.castShadow=!0,r.shadow.mapSize.setScalar(e.light?1024:2048),Object.assign(r.shadow.camera,{near:2,far:150,left:-32,right:32,top:31,bottom:-31}),r.shadow.camera.updateProjectionMatrix(),r.shadow.normalBias=.049,r.shadow.bias=-21e-5,r.shadow.radius=3,r.shadow.intensity=.79,i.add(r);const c=new $t("#d58cff",1.35);c.position.set(12,14,-35),i.add(c);const u=new $t("#5ce6d6",.55);u.position.set(-34,8,-12),i.add(u);const f=new Ln,l={value:0},d=Ta(bo,he);i.add(d.root,d.dust);const h=On(n,l,e.light,new b(-24,33,24));wa(n);let m=!1;const p=ta(n,f,l,()=>{m&&jo(i),a.shadowMap.needsUpdate=!0,he()}),g=ra(n,f,he);na(n,!e.light,l,f),Za(n,f,l,e.light);const v=yi(n,l,ve["pocket-orbit"].landmark),x=Mi(n,ve["dream-ocean"].landmark);Gn(n);const w=new ci(f),z=new D(new on(.28,.4,32),new J({color:"#ffd9a0",transparent:!0,opacity:0,blending:Pe,depthWrite:!1,toneMapped:!1}));z.rotation.x=-Math.PI/2,z.visible=!1,i.add(z);let _=9;const S=new Ja(f);let M=null;e.light||(M=new mn(a,new $e(1,1,{type:Qe,samples:4})),M.addPass(new vn(i,S.camera)),M.addPass(new et(new ee(1,1),.6,.4,.94)),M.addPass(new gn),a.toneMapping=sn,jo(i),m=!0);const T=Object.values(ve).map(G=>{const[K,V]=G.landmark,q=k(K,V),[se,Z,ae]=G.hit;return{...G,point:new b(K+(G.id==="hanzizap"?2.1:0),q+G.signHeight,V),box:new Zo(new b(K-se/2,q-.5,V-ae/2),new b(K+se/2,q+Z,V+ae/2))}}),A=[...T,...g],F=new b,Y=new b,R=new b,H=new nn,$=new ee,C=new AbortController,E={signal:C.signal};let O="overview",U=null,B=null,Q=!1,fe=!1,Ae=!1,be=!0,ct=!1,ke=!0,dt=0,ft=0,Ee=1,De=1,ut=0;const Xt=()=>!Q&&!fe&&!Ae;function he(){Xt()&&!document.hidden&&dt===0&&(dt=requestAnimationFrame(zs))}function Le(G,K){O!==G&&(O=G,ut=.72,s.mode(O),O==="overview"&&(qe(),w.velocity.set(0,0),ue.clear())),K&&s.canvas.focus({preventScroll:!0}),he()}function qe(){w.cancel(),B&&(B=null,s.walking(null))}function So(){qe(),w.reset(),S.recenter(),ke=!0,s.status("Back at arrival."),Le("walk",!0)}function Ms(G,K){const V=s.canvas.getBoundingClientRect();$.set((G-V.left)/V.width*2-1,1-(K-V.top)/V.height*2),H.setFromCamera($,S.camera);let q=0;for(let se=.5;se<160;se+=.35){if(H.ray.at(se,R),ye(R.x,R.z)<1&&R.y<=k(R.x,R.z)){let Z=q,ae=se;for(let Ie=0;Ie<12;Ie++){const Se=(Z+ae)/2;H.ray.at(Se,R),ye(R.x,R.z)<1&&R.y<=k(R.x,R.z)?ae=Se:Z=Se}return H.ray.at(ae,R)}q=se}return null}function zo(G,K){const V=s.canvas.getBoundingClientRect();$.set((G-V.left)/V.width*2-1,1-(K-V.top)/V.height*2),H.setFromCamera($,S.camera);let q=1/0,se=null;for(const Z of A){if(!H.ray.intersectBox(Z.box,Y))continue;const ae=Y.distanceTo(H.ray.origin);ae<q&&(q=ae,se=Z.id)}if(!se)return null;for(let Z=1;Z<q;Z+=.9)if(H.ray.at(Z,R),ye(R.x,R.z)<.985&&R.y+.2<k(R.x,R.z))return null;return se}const ue=new ni(s.canvas,s.stick,s.paceButton,{active:Xt,invalidate:he,reset:So,hover:(G,K)=>s.canvas.toggleAttribute("data-inspectable",zo(G,K)!==null),pick:(G,K)=>{const V=zo(G,K);if(V){s.inspect(V);return}const q=Ms(G,K);q&&(qe(),Le("walk",!0),w.guide([q.x,q.z],!0)&&(z.position.set(q.x,k(q.x,q.z)+.06,q.z),_=0),he())},look:(G,K)=>{Le("walk",!0),S.turn(G,K),he()},inspect:()=>{U&&s.inspect(U)}});function Yt(){const G=s.viewport.getBoundingClientRect();Ee=Math.max(1,G.width),De=Math.max(1,G.height),a.setPixelRatio(e.pixels(Ee,De)),a.setSize(Ee,De,!1),M&&(M.setPixelRatio(a.getPixelRatio()),M.setSize(Ee,De)),S.resize(Ee,De),ke=!0,he()}function Ss(){const G=O==="overview",K=Ee/De<.76,V=ut>.4;let q=null,se=3.04;for(const Z of T){const ae=Math.hypot(w.position.x-Z.approach[0],w.position.z-Z.approach[1]);!G&&!w.falling&&ae<se&&(se=ae,q=Z.id),F.copy(Z.point).project(S.camera);const Ie=(F.x+1)*.5*Ee,Se=(1-F.y)*.5*De,_t=F.z>-1&&F.z<1&&Ie>49&&Ie<Ee-49&&Se>(K?82:105)&&Se<De-95,je=G?Z.id!=="observatory"&&Z.id!=="workshop":!V&&ae<29&&ae>3.9;s.sign(Z.id,_t&&je?{x:Ie,y:Se}:null)}U!==q&&(U=q,s.nearby(q))}function Pt(){cancelAnimationFrame(dt),dt=0,ft=0}function zs(G){if(dt=0,!Xt()||document.hidden)return;const K=ft?Math.max(0,(G-ft)/1e3):0,V=Math.min(K||1/60,.065),q=so.matches;if(ft=G,ut=Math.max(0,ut-V),(ue.axes.lengthSq()>.001||ue.turn)&&Le("walk",!1),ue.turn&&S.turn(ue.turn*V*230,0),O==="walk"){const Se=V>.033?2:1;let _t=!1;for(let je=0;je<Se;je++)if(w.update(V/Se,ue.axes,S.yaw,ue.walkHeld)){_t=!0;break}if(_t&&(S.recenter(),ke=!0,s.status("You returned to arrival.")),B&&!w.walkingRoute){const je=ve[B].name,Co=ve[B].approach,Ts=Math.hypot(w.position.x-Co[0],w.position.z-Co[1])<.85;s.status(Ts?`Arrived at ${je}.`:"Assisted walk ended."),B=null,s.walking(null)}}q||(l.value+=V),!ct&&d.ready&&(ct=!0,!q&&O==="overview"&&!Q&&S.arrive()),p(),S.update(V,w.position,O==="walk",l.value,q,ke),d.update(w.position,w.heading,V,S.camera,ue.walkHeld||!!B,w.falling,ke),ke=!1,_+=V,z.visible=_<.9,z.visible&&(z.scale.setScalar(1+_*1.4),z.material.opacity=.9*(1-_/.9)),v(),h();const[se,Z]=ve["dream-ocean"].landmark,ae=Math.hypot(w.position.x-se,w.position.z-Z),Ie=O==="walk"?Math.min(1,Math.max(0,(18-ae)/10)):0;x.update(V,Ie,S.camera,q),M?M.render(V):a.render(i,S.camera),be&&d.ready&&(be=!1,s.ready(!0)),Ss(),!q&&e.measure(K)&&(e.plain&&M&&(M.dispose(),M=null),Yt()),!q||w.falling||w.walkingRoute||w.moving||ue.axes.lengthSq()>0||ue.turn||ut>0?he():ft=0}const To=new ResizeObserver(Yt);return To.observe(s.viewport),Yt(),so.addEventListener("change",he,E),document.addEventListener("visibilitychange",()=>{document.hidden?(ue.clear(),Pt()):he()},E),s.canvas.addEventListener("webglcontextlost",G=>{G.preventDefault(),fe=!0,Pt(),qe(),ue.clear(),s.ready(!1)},E),s.canvas.addEventListener("webglcontextrestored",()=>{fe=!1,be=!0,a.shadowMap.needsUpdate=!0,he()},E),{play:()=>Le("walk",!0),overview:()=>Le("overview",!1),pause(G){Q=G,Q?(ue.clear(),Pt()):he()},walk(G){if(qe(),Le("walk",!0),!w.guide(ve[G].approach)){s.status("Walk from arrival or select another destination.");return}B=G,s.walking(G),s.status(`Walking to ${ve[G].name}.`)},stopWalking:qe,reset:So,dispose(){Ae=!0,Pt(),C.abort(),To.disconnect(),ue.dispose(),r.shadow.dispose(),M?.dispose(),ai(i),a.dispose()}}}const Pi=Object.freeze(Object.defineProperty({__proto__:null,createIsland:Si},Symbol.toStringTag,{value:"Module"}));export{ai as d,Pi as i,Ci as t};

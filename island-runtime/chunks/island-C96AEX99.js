const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./pocketOrbitShuttle-DWIWsvMJ.js","./three-ChUuVcOU.js","./shared-C-DZESF8.js"])))=>i.map(i=>d[i]);
import{M as E,O as ks,B as te,F as O,S as ae,U as st,V as ee,W as Je,H as et,N as Rs,T as Es,R as Ds,C as Is,a as Bs,L as Fs,b as Ls,c as Os,A as Ko,d as Gs,e as Ns,f as Us,g as D,h as y,i as Me,j as J,k as Ws,l as Lt,P as Zo,m as Ao,n as Hs,o as ko,p as jt,q as Vs,r as Ae,s as Ve,t as rt,u as Re,v as lt,w as qs,D as ct,x as ge,y as St,z as js,E as Xt,G as qe,I as Ut,J as Xs,K as Ys,Q as Ro,X as $s,Y as Yt,Z as mo,_ as Qs,$ as Jo,a0 as j,a1 as _e,a2 as go,a3 as es,a4 as ts,a5 as os,a6 as Ze,a7 as Ks,a8 as Eo,a9 as Zs,aa as Wt,ab as Js,ac as Do,ad as en,ae as tn,af as on,ag as sn,ah as nn,ai as an,aj as Zt,ak as rn,al as ln,am as Jt,an as cn}from"./three-ChUuVcOU.js";import{d as me,_ as fn,r as dn,a as io,c as hn,Q as un}from"./shared-C-DZESF8.js";const Ot={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ft{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const pn=new ks(-1,1,1,-1,0,1);class mn extends te{constructor(){super(),this.setAttribute("position",new O([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new O([0,2,0,0,2,0],2))}}const gn=new mn;class vo{constructor(e){this._mesh=new E(gn,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,pn)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class vn extends ft{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ae?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=st.clone(e.uniforms),this.material=new ae({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new vo(this.material)}render(e,t,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Io extends ft{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,o){const a=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let n,r;this.inverse?(n=0,r=1):(n=1,r=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),i.buffers.stencil.setFunc(a.ALWAYS,n,4294967295),i.buffers.stencil.setClear(r),i.buffers.stencil.setLocked(!0),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(a.EQUAL,1,4294967295),i.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),i.buffers.stencil.setLocked(!0)}}class wn extends ft{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class xn{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const o=e.getSize(new ee);this._width=o.width,this._height=o.height,t=new Je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:et}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new vn(Ot),this.copyPass.material.blending=Rs,this.timer=new Es}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let o=!1;for(let a=0,i=this.passes.length;a<i;a++){const n=this.passes[a];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,o),n.needsSwap){if(o){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}Io!==void 0&&(n instanceof Io?o=!0:n instanceof wn&&(o=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const o=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(o,a),this.renderTarget2.setSize(o,a);for(let i=0;i<this.passes.length;i++)this.passes[i].setSize(o,a)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Rt={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class yn extends ft{constructor(){super(),this.isOutputPass=!0,this.uniforms=st.clone(Rt.uniforms),this.material=new Ds({name:Rt.name,uniforms:this.uniforms,vertexShader:Rt.vertexShader,fragmentShader:Rt.fragmentShader}),this._fsQuad=new vo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Is.getTransfer(this._outputColorSpace)===Bs&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Fs?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ls?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Os?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ko?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Gs?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ns?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Us&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class bn extends ft{constructor(e,t,o=null,a=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=o,this.clearColor=a,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new D}render(e,t,o){const a=e.autoClear;e.autoClear=!1;let i,n;this.overrideMaterial!==null&&(n=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:o),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=n),e.autoClear=a}}const Mn={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new D(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class nt extends ft{constructor(e,t=1,o,a){super(),this.strength=t,this.radius=o,this.threshold=a,this.resolution=e!==void 0?new ee(e.x,e.y):new ee(256,256),this.clearColor=new D(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);this.renderTargetBright=new Je(i,n,{type:et,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const c=new Je(i,n,{type:et,depthBuffer:!1});c.texture.name="UnrealBloomPass.h"+d,c.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(c);const f=new Je(i,n,{type:et,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),i=Math.round(i/2),n=Math.round(n/2)}const r=Mn;this.highPassUniforms=st.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ae({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];i=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new ee(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new y(1,1,1),new y(1,1,1),new y(1,1,1),new y(1,1,1),new y(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=st.clone(Ot.uniforms),this.blendMaterial=new ae({uniforms:this.copyUniforms,vertexShader:Ot.vertexShader,fragmentShader:Ot.fragmentShader,premultipliedAlpha:!0,blending:Me,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new D,this._oldClearAlpha=1,this._basic=new J,this._fsQuad=new vo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let o=Math.round(e/2),a=Math.round(t/2);this.renderTargetBright.setSize(o,a);for(let i=0;i<this.nMips;i++)this.renderTargetsHorizontal[i].setSize(o,a),this.renderTargetsVertical[i].setSize(o,a),this.separableBlurMaterials[i].uniforms.invSize.value=new ee(1/o,1/a),o=Math.round(o/2),a=Math.round(a/2)}render(e,t,o,a,i){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const n=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),i&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=o.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=nt.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=nt.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),r=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,i&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=n}_getSeparableBlurMaterial(e){const t=[],o=e/3;for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(o*o))/o);const a=[],i=[];for(let n=1;n<e;n+=2){const r=t[n],l=n+1<e?t[n+1]:0,h=r+l;a.push((n*r+(n+1)*l)/h),i.push(h)}return new ae({defines:{KERNEL_PAIRS:a.length},uniforms:{colorTexture:{value:null},invSize:{value:new ee(.5,.5)},direction:{value:new ee(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:a},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new ae({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}nt.BlurDirectionX=new ee(1,0);nt.BlurDirectionY=new ee(0,1);class Sn extends E{constructor(e,t={}){super(e),this.isWater=!0;const o=this,a=t.textureWidth!==void 0?t.textureWidth:512,i=t.textureHeight!==void 0?t.textureHeight:512,n=t.clipBias!==void 0?t.clipBias:0,r=t.alpha!==void 0?t.alpha:1,l=t.time!==void 0?t.time:0,h=t.waterNormals!==void 0?t.waterNormals:null,d=t.sunDirection!==void 0?t.sunDirection:new y(.70707,.70707,0),c=new D(t.sunColor!==void 0?t.sunColor:16777215),f=new D(t.waterColor!==void 0?t.waterColor:8355711),u=t.eye!==void 0?t.eye:new y(0,0,0),m=t.distortionScale!==void 0?t.distortionScale:20,p=t.side!==void 0?t.side:Ws,g=t.fog!==void 0?t.fog:!1,v=new Hs,w=new y,b=new y,S=new y,P=new Lt,T=new y(0,0,-1),M=new ko,z=new y,A=new y,G=new ko,$=new Lt,W=new Zo,I=new Je(a,i,{type:et}),X={name:"MirrorShader",uniforms:st.merge([Ao.fog,Ao.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new Lt},sunColor:{value:new D(8355711)},sunDirection:{value:new y(.70707,.70707,0)},eye:{value:new y},waterColor:{value:new D(5592405)}}]),vertexShader:`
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
				}`},C=new ae({name:X.name,uniforms:st.clone(X.uniforms),vertexShader:X.vertexShader,fragmentShader:X.fragmentShader,lights:!0,side:p,fog:g});C.uniforms.mirrorSampler.value=I.texture,C.uniforms.textureMatrix.value=$,C.uniforms.alpha.value=r,C.uniforms.time.value=l,C.uniforms.normalSampler.value=h,C.uniforms.sunColor.value=c,C.uniforms.waterColor.value=f,C.uniforms.sunDirection.value=d,C.uniforms.distortionScale.value=m,C.uniforms.eye.value=u,o.material=C,o.onBeforeRender=function(R,U,L){if(b.setFromMatrixPosition(o.matrixWorld),S.setFromMatrixPosition(L.matrixWorld),P.extractRotation(o.matrixWorld),w.set(0,0,1),w.applyMatrix4(P),z.subVectors(b,S),z.dot(w)>0)return;z.reflect(w).negate(),z.add(b),P.extractRotation(L.matrixWorld),T.set(0,0,-1),T.applyMatrix4(P),T.add(S),A.subVectors(b,T),A.reflect(w).negate(),A.add(b),W.position.copy(z),W.up.set(0,1,0),W.up.applyMatrix4(P),W.up.reflect(w),W.lookAt(A),W.far=L.far,W.updateMatrixWorld(),W.projectionMatrix.copy(L.projectionMatrix),$.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),$.multiply(W.projectionMatrix),$.multiply(W.matrixWorldInverse),v.setFromNormalAndCoplanarPoint(w,b),v.applyMatrix4(W.matrixWorldInverse),M.set(v.normal.x,v.normal.y,v.normal.z,v.constant);const F=W.projectionMatrix;G.x=(Math.sign(M.x)+F.elements[8])/F.elements[0],G.y=(Math.sign(M.y)+F.elements[9])/F.elements[5],G.z=-1,G.w=(1+F.elements[10])/F.elements[14],M.multiplyScalar(2/M.dot(G)),F.elements[2]=M.x,F.elements[6]=M.y,F.elements[10]=M.z+1-n,F.elements[14]=M.w,u.setFromMatrixPosition(L.matrixWorld);const Y=R.getRenderTarget(),ce=R.xr.enabled,Se=R.shadowMap.autoUpdate;o.visible=!1,R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(I),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(U,W),o.visible=!0,R.xr.enabled=ce,R.shadowMap.autoUpdate=Se,R.setRenderTarget(Y);const ze=L.viewport;ze!==void 0&&R.state.viewport(ze)}}}const at=[26,20],Fe=-42,ve=-.45,re=[-16.4,7.85],ss=2.41,ns=.32;function he(s){return()=>(s=Math.imul(1664525,s)+1013904223|0,(s>>>0)/4294967296)}function as(s){return 1+.074*Math.sin(s*3+.7)+.086*Math.cos(s*5-.58)+.031*Math.sin(s*11+.52)+.018*Math.cos(s*19)}function ke(s,e=1){const t=as(s)*e;return[Math.cos(s)*at[0]*t,Math.sin(s)*at[1]*t]}function ye(s,e){const t=s/at[0],o=e/at[1];return Math.hypot(t,o)/as(Math.atan2(o,t))}function gt(s,e,t,o,a){return Math.exp(-(((s-t[0])/o)**2+((e-t[1])/a)**2))}const Ht=ke(ss),Ke=[Ht[0]-re[0],Ht[1]-re[1]];function zn(s,e){const t=Math.max(0,Math.min(1.1,((s-re[0])*Ke[0]+(e-re[1])*Ke[1])/(Ke[0]**2+Ke[1]**2))),o=re[0]+Ke[0]*t,a=re[1]+Ke[1]*t;return Math.exp(-((s-o)**2+(e-a)**2)/1.16)}function k(s,e){const t=gt(s,e,me.observatory.landmark,7.1,5.8)*3.7,o=gt(s,e,me["pocket-orbit"].landmark,5.3,5.9)*1.75,a=gt(s,e,[-19.1,-5.7],7.4,5.5)*1.15,i=gt(s,e,[15.6,10],6.8,5.5)*.61,n=gt(s,e,re,3.9,3.3)*1.9+zn(s,e)*.92;return .42+Math.sin(s*.19+e*.24)*.29+Math.cos(e*.31-s*.12)*.32+Math.sin(s*.36+e*.18)*.15+t+o+a+i-n}function is(){const s=Math.atan2(-re[1],-re[0]);return[-.95,1.05].map(e=>{const t=s+e;for(let o=1.5;o<9;o+=.1){const a=re[0]+Math.cos(t)*o,i=re[1]+Math.sin(t)*o;if(k(a,i)>ve+.15)return[a+Math.cos(t)*.55,i+Math.sin(t)*.55]}return[re[0]+Math.cos(t)*4,re[1]+Math.sin(t)*4]})}const vt={cyan:"#27cfe3",violet:"#676bdb",magenta:"#bd4f91",indigo:"#172b78",gold:"#d6aa63"},Tn=()=>`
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
  ${dt}
  ${wo}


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
`;function Cn(){const s=document.createElement("canvas");s.width=s.height=64;const e=s.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,.9)"),t.addColorStop(.5,"rgba(255,255,255,.3)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Re(s)}function Pn(s,e,t,o,a){const i=new jt().load(new URL("./island-media/water-normals.jpg",document.baseURI).href);i.wrapS=i.wrapT=Vs;const n=new Sn(new Ae(1400,1400),{textureWidth:t?512:4,textureHeight:t?512:4,waterNormals:i,sunDirection:a.clone().normalize(),sunColor:"#5a66a0",waterColor:"#04122a",distortionScale:3.2,alpha:1,fog:!1});n.name="Dream Ocean",n.rotation.x=-Math.PI/2,n.position.y=Fe,n.receiveShadow=!0;const r=n.material;r.uniforms.size.value=2.6;const l={uDreamOceanCyan:{value:new D(vt.cyan)},uDreamOceanViolet:{value:new D(vt.violet)},uDreamOceanMagenta:{value:new D(vt.magenta)},uDreamOceanIndigo:{value:new D(vt.indigo)},uDreamOceanGold:{value:new D(vt.gold)},uDreamOceanBandScale:{value:3.2},uDreamOceanTint:{value:.46},uDreamOceanGlint:{value:1},clock:e,uSplash:{value:o.slice(0,5)},uReflect:{value:t?1:0}};if(Object.assign(r.uniforms,l),r.fragmentShader=r.fragmentShader.replace("void main() {",`${Tn()}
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
      #include <tonemapping_fragment>`),r.needsUpdate=!0,s.add(n),t){const c=n.onBeforeRender;let f=0;n.onBeforeRender=function(...u){(f++&1)===0&&c.apply(this,u)}}else n.onBeforeRender=()=>{};const h=Cn(),d=o.flatMap(c=>Array.from({length:9},(f,u)=>{const m=new Ve(new rt({map:h,color:"#bcd6ff",transparent:!0,depthWrite:!1,toneMapped:!1,blending:Me,opacity:0}));return s.add(m),{sprite:m,splash:c,phase:u/9}}));return()=>{r.uniforms.time.value=e.value;const c=e.value;for(const f of d){const u=(c*.22+f.phase)%1,m=f.phase*41.3,p=1+u*5.5;f.sprite.position.set(f.splash.x+Math.cos(m)*p,Fe+.6+u*6.5,f.splash.z+Math.sin(m)*p),f.sprite.scale.setScalar(3+u*9),f.sprite.material.opacity=Math.sin(u*Math.PI)*.2}}}const dt=`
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
`,Gt=`
  varying vec2 coords;
  varying vec3 worldPoint;
  void main() {
    coords = uv;
    vec4 p = modelMatrix * vec4(position, 1.0);
    worldPoint = p.xyz;
    gl_Position = projectionMatrix * viewMatrix * p;
  }
`,wo=`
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
`,_n=`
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
`,An=`
  #include <common>
  uniform float clock;
  varying vec3 worldPoint;
  ${dt}
  ${wo}
  ${_n}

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
`,kn=`
  #include <common>
  uniform float clock;
  uniform float isPool;
  varying vec3 worldPoint;
  #ifdef POOL_LAMPS
  uniform vec3 lampPos[3];
  uniform vec3 lampTint[3];
  #endif
  ${dt}
  ${wo}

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
`,Rn=`
  #include <common>
  uniform float clock;
  varying vec3 worldPoint;
  ${dt}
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
`;function En(s,e,t,o,a,i,n){const r=new E(new Ae(e,t),n);return r.rotation.x=-Math.PI/2,r.position.set(o,a,i),s.add(r),r}function Dn(s,e){const t=[],o=[],a=[],n=(l,h)=>{const d=Ht[0]-2.2+l*.21,c=re[1]-4.8+h*.21;return ye(d,c)<=1.002&&k(d,c)<ve+.43};for(let l=0;l<=70;l++)for(let h=0;h<=70;h++){if(t.push(Ht[0]-2.2+h*.21,ve,re[1]-4.8+l*.21),o.push(h/70,l/70),!l||!h||!n(h,l)||!n(h-1,l-1))continue;const d=l*71+h,c=d-70-2;n(h-1,l)&&a.push(c,d-1,d),n(h,l-1)&&a.push(c,d,d-70-1)}const r=new te;r.setAttribute("position",new O(t,3)),r.setAttribute("uv",new O(o,2)),r.setIndex(a),s.add(new E(r,e))}function In(s){return new ae({uniforms:{clock:s},transparent:!0,depthWrite:!1,side:ct,toneMapped:!1,vertexShader:Gt,fragmentShader:`
      uniform float clock;
      varying vec2 coords;
      ${dt}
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
    `})}function rs(s,e,t,o=60,a=15){const i=[],n=[],r=[];for(let c=0;c<=o;c++){const f=c/o;for(let u=0;u<=a;u++){const m=u/a;if(i.push(...t(m,f)),n.push(m,f),c===0||u===0)continue;const p=c*(a+1)+u,g=p-a-1;r.push(g-1,g,p,g-1,p,p-1)}}const l=new te;l.setAttribute("position",new O(i,3)),l.setAttribute("uv",new O(n,2)),l.setIndex(r),s.add(new E(l,e));const[h,,d]=t(.5,1);return new y(h,Fe,d)}function Bn(s,e){return rs(s,e,(t,o)=>{const a=ss+(t-.5)*(.109+.07*o),[i,n]=ke(a,1.003+Math.sin(o*2.1)*.057),r=Math.max(ve+.06,k(i,n)+.02);return[i-o*.19,r+(Fe-r)*o,n+Math.sin(o*2.5)*.71]})}function Fn(s){const e=(t,o,a)=>{const i=Math.sin(s*5+t*.59)*.67+Math.cos(s*13-.9)*.22,n=Math.sin(s*39+.4)*.2+Math.cos(s*49)*.12,r=(i+n)*(.031+t*.003),[l,h]=ke(s,o+r),[d,c]=ke(s),f=Math.sin(s*4+.6)*.55+i*.44;return new y(l-t*t*.025,a+k(d,c)/(1+t*.18)+f,h+t*t*.022)};return e(2,.96,-2.1).lerp(e(3,.985,-3.05),.5)}const Ln=[1.22,.3,3.55,4.95];function On(s,e){const t=new J({color:"#05040c"}),o=new ge({color:"#5d5163",roughness:.9,flatShading:!0}),a=new St(1,0),i=he(4411);return Ln.map(n=>{const r=Fn(n),l=new y(r.x/at[0]**2,0,r.z/at[1]**2).normalize(),h=new y(-l.z,0,l.x),d=r.clone().addScaledVector(l,.12),c=new E(new js(1,20),t);c.scale.set(.95,.72,1),c.position.copy(d).addScaledVector(l,-.05).add(new y(0,.35,0)),c.lookAt(c.position.clone().add(l)),s.add(c);for(let u=0;u<9;u++){const m=u/9*Math.PI*2,p=new E(a,o);p.position.copy(d).addScaledVector(h,Math.cos(m)*1.05).add(new y(0,.35+Math.sin(m)*.8,0)).addScaledVector(l,.1+i()*.12),p.scale.setScalar(.28+i()*.2),p.rotation.set(i()*6,i()*6,i()*6),s.add(p)}const f=d.clone().add(new y(0,-.12,0));return rs(s,e,(u,m)=>{const p=1.5*Math.sqrt(m)+m*.8,g=.55+m*1.6;return[f.x+l.x*p+h.x*(u-.5)*g,f.y+(Fe-f.y)*m*m*.35+(Fe-f.y)*m*.65,f.z+l.z*p+h.z*(u-.5)*g]},70,12)})}function Gn(s,e){const t={value:0},o=new jt().load("./island-media/dream-ocean-reflections.webp",()=>{t.value=1,e()});return o.colorSpace=qe,o.magFilter=Ut,o.minFilter=Ut,o.generateMipmaps=!1,new ae({uniforms:{clock:s,heroes:{value:o},reflectionReady:t},toneMapped:!1,side:ct,vertexShader:`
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
      ${dt}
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
    `})}function Nn(s,e,t){const o=he(6067),a=[],i=[],n=[];for(let h=0;h<t;h++){const d=(o()-.5)*48,c=(o()-.5)*34;a.push(d,k(d,c)+o()*5+.35,c),i.push(o()*6.283),n.push(o())}const r=new te;r.setAttribute("position",new O(a,3)),r.setAttribute("phase",new O(i,1)),r.setAttribute("hue",new O(n,1));const l=new ae({uniforms:{clock:e},transparent:!0,depthWrite:!1,toneMapped:!1,blending:Me,vertexShader:`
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
    `});s.add(new Xt(r,l))}function Un(s,e,t,o){const a=new E(new lt(510,32,20),new ae({uniforms:{clock:e},vertexShader:Gt,fragmentShader:An,side:qs,depthWrite:!1,fog:!1}));a.renderOrder=-10,a.frustumCulled=!1,s.add(a);const n=(d=>new ae({uniforms:{clock:e,isPool:{value:d}},vertexShader:Gt,fragmentShader:kn}))(1),r=[...is().map(([d,c])=>new y(d,k(d,c)+.78,c)),new y(-15.2,k(-15.2,-1.4)+2.4,-1.4)];n.defines={POOL_LAMPS:""},n.uniforms.lampPos={value:r},n.uniforms.lampTint={value:[new D(1,.62,.26),new D(1,.62,.26),new D(.4,.66,1)]},Dn(s,n),En(s,830,830,0,Fe+3.5,0,new ae({uniforms:{clock:e},vertexShader:Gt,fragmentShader:Rn,transparent:!0,depthWrite:!1}));const l=In(e),h=[Bn(s,l),...On(s,l)];return Nn(s,e,t?90:240),Pn(s,e,!t,h,o)}class Wn{obstacles=[];add(e,t,o,a,i,n,r=0){this.obstacles.push({x:e,z:t,halfWidth:o/2,halfDepth:a/2,bottom:i,top:i+n,cosine:Math.cos(r),sine:Math.sin(r)})}solid(e,t,o,a,i){return this.obstacles.some(n=>{if(a>=n.top||i<=n.bottom)return!1;const r=e-n.x,l=t-n.z,h=Math.abs(r*n.cosine-l*n.sine)-n.halfWidth,d=Math.abs(r*n.sine+l*n.cosine)-n.halfDepth,c=Math.max(h,0),f=Math.max(d,0);return c*c+f*f<o*o})}canStand(e,t,o=0){const a=k(e,t);return ye(e,t)<.994-o&&a>ve-.18&&!this.solid(e,t,ns,a+.06,a+1.52)}clearPath(e,t,o,a){const i=Math.max(1,Math.ceil(Math.hypot(o-e,a-t)/.28));let n=k(e,t);for(let r=1;r<=i;r++){const l=e+(o-e)*r/i,h=t+(a-t)*r/i,d=k(l,h);if(Math.abs(d-n)>.28||!this.canStand(l,h,.022))return!1;n=d}return!0}}function bt(s,e=!1){const t=s[0].index!==null,o=new Set(Object.keys(s[0].attributes)),a=new Set(Object.keys(s[0].morphAttributes)),i={},n={},r=s[0].morphTargetsRelative,l=new te;l.morphTargetsRelative=r;let h=0;for(let d=0;d<s.length;++d){const c=s[d];let f=0,u=0;if(t!==(c.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in c.attributes){if(!o.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;i[m]===void 0&&(i[m]=[]),i[m].push(c.attributes[m]),f++}if(f!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(r!==c.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in c.morphAttributes){if(!a.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(c.morphAttributes[m].length!==s[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;n[m]===void 0&&(n[m]=[]),n[m].push(c.morphAttributes[m]),u++}if(u!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=c.index.count;else if(c.attributes.position!==void 0)m=c.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,m,d),h+=m}}if(t){let d=0;const c=[];for(let f=0;f<s.length;++f){const u=s[f].index;for(let m=0;m<u.count;++m)c.push(u.getX(m)+d);d+=s[f].attributes.position.count}l.setIndex(c)}for(const d in i){const c=Bo(i[d]);if(!c)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,c)}for(const d in n){const c=n[d][0].length;if(c!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let f=0;f<c;++f){const u=[];for(let p=0;p<n[d].length;++p)u.push(n[d][p][f]);const m=Bo(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(m)}}}return l}function Bo(s){let e,t,o,a=-1,i=0;for(let h=0;h<s.length;++h){const d=s[h];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(o===void 0&&(o=d.normalized),o!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=d.gpuType),a!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;i+=d.count*t}const n=new e(i),r=new Xs(n,t,o);let l=0;for(let h=0;h<s.length;++h){const d=s[h];if(d.isInterleavedBufferAttribute){const c=l/t;for(let f=0,u=d.count;f<u;f++)for(let m=0;m<t;m++){const p=d.getComponent(f,m);r.setComponent(f+c,m,p)}}else n.set(d.array,l);l+=d.count*t}return a!==void 0&&(r.gpuType=a),r}function Ei(s,e){if(e===Ys)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ro||e===$s){let t=s.getIndex();if(t===null){const i=[],n=s.getAttribute("position");if(n!==void 0){for(let r=0;r<n.count;r++)i.push(r);s.setIndex(i),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const o=t.count-2,a=[];if(e===Ro)for(let i=1;i<=o;i++)a.push(t.getX(0)),a.push(t.getX(i)),a.push(t.getX(i+1));else for(let i=0;i<o;i++)i%2===0?(a.push(t.getX(i)),a.push(t.getX(i+1)),a.push(t.getX(i+2))):(a.push(t.getX(i+2)),a.push(t.getX(i+1)),a.push(t.getX(i)));return a.length/3!==o&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(a),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}const B=(s,e=.83,t=0)=>new ge({color:s,roughness:e,metalness:t});function de(s,e=.75){return new ge({color:s,emissive:s,emissiveIntensity:e,roughness:.52})}function H(s,e,t,o=0,a=0,i=0){const n=new E(e,t);return n.position.set(o,a,i),n.castShadow=!0,n.receiveShadow=!0,n.userData.bake=!0,s.add(n),n}function x(s,e,t,o,a,i,n,r){return H(s,new Qs(t,o,a),e,i,n,r)}function _(s,e,t,o,a,i,n,r,l=10){return H(s,new Jo(t,o,a,l),e,i,n,r)}function ne(s,e,t,o,a=0,i=0,n=0,r=0){const l=new Yt;t.forEach(([d,c],f)=>f?l.lineTo(d,c):l.moveTo(d,c)),l.closePath();const h=new mo(l,{depth:o,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelSegments:1,steps:1});return H(s,h,e,a,i,n-o/2)}const xo=s=>new O(s.flatMap(e=>[e.r,e.g,e.b]),3);function Hn(s){s.updateMatrixWorld(!0);const e=new Map;s.traverse(t=>{if(!(t instanceof E)||!t.userData.bake||Array.isArray(t.material))return;const o=t.material,a=o.uuid;e.has(a)||e.set(a,{material:o,sources:[],geometries:[]});const i=e.get(a),n=t.geometry.index?t.geometry.toNonIndexed():t.geometry.clone();n.applyMatrix4(t.matrixWorld),i.sources.push(t),i.geometries.push(n)});for(const{material:t,sources:o,geometries:a}of e.values()){const i=bt(a);for(const r of a)r.dispose();if(!i)continue;for(const r of o)r.geometry.dispose(),r.removeFromParent();const n=new E(i,t);n.castShadow=!0,n.receiveShadow=!0,s.add(n)}}const oe=B("#25384b",.64,.22),Q=B("#49586c",.56,.24),ro=B("#557c88",.54,.15),be=B("#131c2b",.79),le=B("#b47b57",.54,.26),fe=new J({color:"#6aefeb",toneMapped:!1}),it=de(16756065,2.2),yo=new J({color:"#f589bc",toneMapped:!1}),ls="#13cbb7",Ce=(s,e)=>[(s-497)/436,(502-e)/436],cs=new Yt().moveTo(...Ce(487,114)).quadraticCurveTo(...Ce(498,105),...Ce(510,114)).lineTo(...Ce(715,293)).lineTo(...Ce(715,724)).lineTo(...Ce(510,890)).quadraticCurveTo(...Ce(498,900),...Ce(486,890)).lineTo(...Ce(279,724)).lineTo(...Ce(279,293)).closePath(),Oe=0,Ge=0;function Vn(){const s=document.createElement("canvas");s.width=512,s.height=112;const e=s.getContext("2d");e.fillStyle="#1c2735",e.fillRect(0,0,512,112),e.fillStyle=ls,e.save(),e.translate(48,56),e.scale(43,-43),e.beginPath(),cs.getPoints(6).forEach(({x:o,y:a},i)=>i?e.lineTo(o,a):e.moveTo(o,a)),e.closePath(),e.fill(),e.restore(),e.fillStyle="#ebeeef",e.font="750 48px system-ui, sans-serif",e.textBaseline="middle",e.fillText("ALHUISSI",83,54),e.fillStyle="#f4b674";for(let o=0;o<3;o++)e.fillRect(457+o*13,49,5,14);const t=new Re(s);return t.colorSpace=qe,new J({map:t,toneMapped:!1})}function qn(s){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d"),o=t.createRadialGradient(64,64,0,64,64,63);o.addColorStop(0,"rgba(255,255,255,.8)"),o.addColorStop(.4,"rgba(255,255,255,.32)"),o.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=o,t.fillRect(0,0,128,128);const a=new Re(e),i=(l,h,d,c)=>new E(new Ae(h,d),new J({map:a,color:l,opacity:c,transparent:!0,blending:Me,depthWrite:!1,toneMapped:!1})),n=i(4708838,3.6,1.8,.55);n.rotation.x=-Math.PI/2,n.position.set(.53,.217,2.83);const r=i(16357197,4.2,1.6,.5);r.rotation.x=-Math.PI/2,r.position.set(-2.04,.205,2.72),s.add(n,r)}function jn(s,e){const t=new j;t.position.set(Oe,5.15,Ge),t.rotation.set(-.14,.27,-.17),s.add(t),_(s,oe,.99,1.3,.37,Oe,3.5,Ge,8),_(s,le,.95,.99,.105,Oe,3.72,Ge,8),_(s,be,.73,.95,.31,Oe,3.89,Ge,10);for(const n of[-1,1]){const r=[[0,0],[n*.49,.03],[n*.55,.82],[n*.88,1.46],[n*.57,1.59],[n*.09,1.04]];ne(s,Q,r,.47,Oe+n*.85,3.57,Ge,.045),ne(s,le,r,.071,Oe+n*.85,3.57,Ge+.27,.014)}H(t,new _e(1.57,.147,8,64),oe),H(t,new _e(1.64,.051,5,54),Q,0,0,-.15),H(t,new _e(1.43,.044,6,56),le,0,0,.073);for(let n=0;n<8;n++){const r=n*Math.PI/4;H(t,new _e(1.57,.041,5,9,.66),n===5?it:fe,0,0,.144).rotation.z=r+.065;const l=x(t,Q,.255,.28,.33,Math.cos(r)*1.58,Math.sin(r)*1.58,.047);l.rotation.z=r;const h=x(t,le,.155,.072,.04,l.position.x,l.position.y,.23);h.rotation.z=r}const o=new j;o.rotation.set(.69,-.69,.36),t.add(o),H(o,new _e(1.2,.069,6,48),Q);for(const n of[.18,Math.PI+.18])H(o,new _e(1.2,.033,5,20,2.2),yo,0,0,.053).rotation.z=n;for(const n of o.children)n.userData.bake=!1,n.castShadow=!1;const a=new mo(cs,{depth:.12,bevelEnabled:!1,curveSegments:8});a.translate(0,0,-.06);const i=new E(a,new J({color:ls,toneMapped:!1,fog:!1}));return i.position.set(Oe,5.15,Ge),s.add(i),()=>{o.rotation.x=.69+.26*Math.sin(e.value*.73),o.rotation.y=-.69+.53*Math.sin(e.value*.51),o.rotation.z=.36-e.value*.22,i.rotation.y=.21*Math.sin(e.value*.55)}}function Xn(s){const e=new J({color:"#ffca92",toneMapped:!1}),t=de(10510658,.9);x(s,t,3.41,1.79,.095,-2.16,1.66,1.16),x(s,be,3.4,.13,.94,-2.16,2.62,1.7),x(s,le,3.4,.13,.9,-2.16,.84,1.67),x(s,oe,2.91,.144,.62,-2.14,1.24,1.63),x(s,it,2.89,.051,.045,-2.14,1.17,1.94);for(const a of[-3.27,-2.47,-1.5]){x(s,be,.59,.44,.13,a,1.68,1.32),x(s,a===-2.47?fe:e,.51,.35,.027,a,1.69,1.397),x(s,oe,.066,.19,.1,a,1.4,1.42);for(let i=0;i<8;i++){const n=.035+.11*Math.abs(Math.sin(i*.82+a));x(s,be,.017,n,.009,a-.177+i*.05,1.7,1.417)}}x(s,be,.9,.143,.31,-2.72,1.366,1.79);for(let a=0;a<12;a++)x(s,a%3===2?Q:e,.054,.022,.15,-3.073+a*.065,1.45,1.826);for(const[a,i]of[-1.87,-1.73,-1.59,-1.45,-1.31].entries())_(s,oe,.036,.042,.048,i,1.38,1.74,8),x(s,a%2===0?fe:it,.048,.019,.031,i,1.36,1.83);const o=new E(new Ae(3.47,1.78),new J({color:"#7dc6d4",transparent:!0,opacity:.13,depthWrite:!1,side:ct}));o.position.set(-2.16,1.68,2.24),s.add(o);for(const a of[-3.91,-2.63,-1.55,-.5])x(s,Q,.1,1.81,.18,a,1.67,2.23);for(const a of[.82,2.58])x(s,oe,3.58,.15,.27,-2.16,a,2.22);ne(s,Q,[[-3.99,2.44],[-.46,2.44],[-.68,2.72],[-3.59,2.83]],.58,0,0,2.19,.034),x(s,le,2.88,.049,.058,-2.08,2.59,2.52).rotation.z=-.029}function Yn(s){const e=[[-1.1,.48],[.91,.48],[1.19,.75],[1.19,2.1],[.86,2.46],[-.84,2.46],[-1.1,2.18]];ne(s,Q,e,.45,2.77,0,2.24,.055),ne(s,be,e,.06,2.77,.14,2.494).scale.set(.91,.91,1),x(s,ro,1.97,.19,.35,2.78,.71,2.57),x(s,oe,1.94,.31,.35,2.76,2.21,2.57);for(const[t,o]of[2.1,2.7,3.3].entries()){_(s,t===1?yo:fe,.091,.091,1.32,o,1.45,2.64,12);for(const a of[.78,1.11,1.82,2.09])_(s,a===1.11||a===1.82?le:Q,.15,.15,.096,o,a,2.64,10);x(s,t===1?it:fe,.065,.036,.021,o,2.22,2.758)}x(s,le,.081,1.08,.16,3.68,1.49,2.56);for(let t=0;t<5;t++)x(s,Q,.13,.041,.16,3.64,.96+t*.21,2.62)}function $n(s){const t=new j;t.position.set(1.85,3.31,-.7),s.add(t);const o=de(16758903,1.6),a=8.1-3.31,i=.42,n=a-i,r=i+n/2;_(t,oe,1.18,1.3,.24,0,.12,0,8),_(t,Q,.98,1.08,.2,0,.33,0,8),_(t,fe,1.1,1.1,.025,0,.245,0,24),_(t,oe,.66,.84,n,0,r,0,8);const l=f=>.84-(f-i)/n*.18;for(const f of[1.05,2.15,3.25,4.25]){const u=l(f);_(t,o,u+.012,u+.016,.32,0,f,0,8),_(t,le,u+.05,u+.05,.05,0,f+.19,0,8),_(t,le,u+.05,u+.05,.05,0,f-.19,0,8)}const h=Math.atan(.18/n);for(let f=0;f<8;f++){const u=(f+.5)*Math.PI/4,m=l(r)-.02,p=x(t,Q,.08,n-.1,.11,Math.sin(u)*m,r,Math.cos(u)*m);p.rotation.y=u,p.rotation.x=-h*Math.cos(u),p.rotation.z=h*Math.sin(u)}for(const f of[-.39,.39]){const u=l(r)-.03,m=x(t,fe,.03,n-.4,.03,Math.sin(f)*u,r,Math.cos(f)*u);m.rotation.y=f,m.rotation.x=-h*Math.cos(f),m.rotation.z=h*Math.sin(f)}_(t,Q,1.45,.68,.5,0,a+.25,0,8),_(t,le,1.5,1.5,.1,0,a+.55,0,16),_(t,fe,1.52,1.52,.03,0,a+.47,0,24);const d=H(t,new _e(1.46,.03,5,40),le,0,a+.95,0);d.rotation.x=Math.PI/2;for(let f=0;f<16;f++){const u=f*Math.PI/8;_(t,Q,.02,.02,.38,Math.sin(u)*1.46,a+.77,Math.cos(u)*1.46,5)}const c=new j;return c.position.set(0,a+.6-3.31,0),t.add(c),c}function Qn(s){const e=new J({color:"#7ff6f0",toneMapped:!1}),t=new J({color:"#ffc58a",toneMapped:!1}),o=new J({color:"#b48cff",toneMapped:!1}),a=de(6543078,.9);for(const r of[-1,1]){x(s,be,.06,.82,1.5,r*4.02,1.5,1.45),x(s,t,.03,.66,1.32,r*4.055,1.5,1.45);for(const l of[-.33,.33])x(s,Q,.05,.7,.05,r*4.07,1.5,1.45+l);x(s,Q,.05,.05,1.36,r*4.07,1.5,1.45)}x(s,o,8.05,.035,.04,.035,3.09,2.79),x(s,e,4.3,.03,.04,-1.31,3.67,2.79);for(const r of[-1,1])x(s,o,.04,.035,5.2,r*4.13,3.09,-.05);for(let r=0;r<3;r++)x(s,oe,.82,.08,.62,-1.25+r*.02,3.69,1.55-r*.78),x(s,a,.7,.04,.5,-1.25+r*.02,3.74,1.55-r*.78);const i=new j;i.position.set(-.35,3.74,-1.75),s.add(i),_(i,Q,.05,.08,.55,0,.27,0,8),H(i,new lt(.42,14,6,0,Math.PI*2,0,Math.PI/2.6),le,0,.72,0).rotation.set(Math.PI+.7,0,.35),_(i,e,.03,.03,.07,-.14,.95,.2,6),x(s,e,7.7,.025,.03,.09,.14,2.53);for(const r of[-1,1])x(s,e,.03,.025,4.9,r*3.98,.14,.02)}function Kn(s,e,t,o,a,i){const n=B("#d9884a",.86),r=B("#a85a2c",.88),l=B("#f2d6b0",.88),h=new J({color:"#c8ff7a",toneMapped:!1}),d=new lt(1,14,10),c=new j;c.name="Workshop cat",c.position.set(e,t,o),c.rotation.y=a,c.scale.setScalar(1.35),s.add(c);const f=(g,v,w,b,S,P,T,M)=>{const z=new E(d,v);return z.scale.set(w,b,S),z.position.set(P,T,M),z.castShadow=v!==h,g.add(z),z};f(c,n,.15,.12,.18,0,.1,-.04),f(c,n,.105,.16,.1,0,.21,.06),f(c,l,.07,.1,.05,0,.2,.13);for(const g of[-1,1])f(c,l,.04,.03,.055,g*.055,.025,.16),f(c,r,.03,.07,.1,g*.135,.12,-.05);const u=new j;u.position.set(0,.38,.09),c.add(u),f(u,n,.105,.09,.095,0,0,0),f(u,r,.06,.02,.06,0,.075,-.01),f(u,l,.05,.036,.04,0,-.028,.075);for(const g of[-1,1])f(u,h,.016,.019,.01,g*.042,.012,.088);const m=[-1,1].map(g=>{const v=new E(new go(.042,.085,4),n);return v.position.set(g*.058,.085,-.005),v.rotation.set(-.12,Math.PI/4,g*-.32),v.castShadow=!0,u.add(v),v}),p=new j;p.position.set(.06,.04,-.2),c.add(p);for(let g=0;g<7;g++){const v=g/6,w=v*2.1;f(p,g%2?r:n,.036-v*.008,.036-v*.008,.05,Math.sin(w)*.22,.01+v*.03,-Math.cos(w)*.1+.1-v*.02)}return()=>{const g=i.value;p.rotation.y=Math.sin(g*1.1)*.28,p.rotation.z=Math.sin(g*.7+1)*.08,u.rotation.y=Math.sin(g*.23)*.35+Math.sin(g*.061)*.2,u.rotation.x=Math.sin(g*.31)*.06;const v=Math.max(0,Math.sin(g*.9)-.94)*6;m[0].rotation.z=.32+v*.35}}function Zn(s,e,t){const[o,a]=me.workshop.landmark,i=k(o,a),n=new j;n.position.set(o,i,a),n.rotation.y=-.095,s.add(n),x(n,be,8.05,.46,5.26,.09,-.12,-.12),ne(n,Q,[[-3.94,0],[3.94,0],[3.94,.13],[3.74,.23],[-3.74,.23],[-3.94,.13]],5.2,.09,-.035,.1,.035),x(n,oe,7.81,3,.41,.025,1.54,-2.43),x(n,oe,.41,2.81,4.72,-3.81,1.51,-.17),x(n,oe,.41,2.81,4.72,3.81,1.51,-.17),x(n,be,7.58,2.9,.28,.03,1.51,.9),x(n,oe,7.72,.65,.31,.02,.51,2.15);const r=[[-4.05,2.76],[4.12,2.76],[4.12,3.07],[3.77,3.31],[1.27,3.31],[.87,3.65],[-3.49,3.65],[-4.05,3.18]];ne(n,oe,r,5.4,0,0,-.05,.05),ne(n,ro,r,.21,0,.015,2.61,.037),ne(n,Q,[[-1.16,2.79],[1.21,2.79],[1.04,3.05],[-.92,3.05]],1.11,.54,0,2.49,.025),x(n,le,4.63,.078,.1,-1.45,3.49,2.735),x(n,fe,3.45,.058,.08,-2.02,2.89,2.762),x(n,fe,1.77,.058,.08,2.81,2.89,2.762);for(const w of[-3.92,1.42,3.91])ne(n,Q,[[-.18,.12],[.18,.12],[.14,2.53],[-.05,2.81],[-.18,2.66]],.25,w,0,2.21,.023);Xn(n);const l=[[-.9,0],[.9,0],[.9,1.84],[.58,2.18],[-.66,2.18],[-.9,1.94]];ne(n,Q,l,.23,.53,.18,2.2,.042),ne(n,fe,l,.033,.53,.224,2.33).scale.set(.916,.94,1),ne(n,be,l,.035,.53,.247,2.36).scale.set(.851,.91,1);for(const w of[-1,1])x(n,oe,.64,1.57,.035,.53+w*.362,1.13,2.39),x(n,Q,.04,.66,.046,.53+w*.124,1.01,2.399);x(n,fe,.99,.07,.05,.53,1.58,2.424),x(n,it,.14,.088,.056,1.68,1.2,2.33),x(n,Q,2.55,.13,.79,.53,.147,2.77);for(const w of[-1,1])x(n,fe,.12,.024,.54,.53+w*1.02,.221,2.86);Yn(n),x(n,oe,1.96,.447,.12,.54,2.61,2.64);const h=new E(new Ae(1.86,.407),Vn());h.position.set(.54,2.61,2.706),n.add(h);for(const w of[-1,1]){for(let b=0;b<5;b++)x(n,Q,.16,1.27,.28,w*4.03,1.78,-.89+b*.43);x(n,le,.11,.105,3.38,w*4.07,2.52,.04),x(n,fe,.11,.065,2.2,w*4.08,2.78,.34),x(n,be,1.48,1.1,.11,2.22*w,1.61,-2.677),x(n,it,1.29,.075,.042,2.22*w,2.07,-2.746)}for(let w=0;w<4;w++)x(n,Q,3.23,.12,.16,-1.1,3.72,-2.06+w*.42);for(const[w,b]of[[-.2,1.2],[.22,.8]])_(n,Q,.03,.06,b,-2.97+w,3.7+b/2,-1.29,8),_(n,w>0?fe:yo,.04,.05,.09,-2.97+w,3.7+b,-1.29,8);const d=$n(n);Qn(n),qn(n);const c=n.localToWorld(new y(2.37,0,4.04)),f=k(c.x,c.z);x(s,ro,1.29,.11,.41,c.x,f+.46,c.z).rotation.y=n.rotation.y;for(const w of[-.45,.45])x(s,oe,.13,.46,.35,c.x+w,f+.22,c.z);x(s,le,1.04,.045,.037,c.x,f+.45,c.z+.21),e.add(c.x,c.z,1.26,.4,f-.07,.61,n.rotation.y);const u=n.localToWorld(new y(0,-.4,-.15));e.add(u.x,u.z,8.07,4.94,u.y,4.1,n.rotation.y);const m=n.localToWorld(new y(2.77,.41,2.44));e.add(m.x,m.z,2.3,.62,m.y,2.09,n.rotation.y);const p=n.localToWorld(new y(2.72,0,4.04)),g=Kn(s,p.x,f+.515,p.z,n.rotation.y,t),v=jn(d,t);return()=>{v(),g()}}const We=B("#374b54"),tt=B("#4c3435"),Nt=B("#775342"),zt=B("#c6a580"),bo=B("#edd0a9"),Tt=B("#3f444b",.59,.3),He=B("#b27656",.49,.24),xe=B("#d9aa67",.5,.15),fs=de(15309381,1.35),lo=de(16761976,2.2);function $t(s,e,t){const[o,a]=me[e].landmark,i=new j;return i.position.set(o,k(o,a),a),i.rotation.y=t,s.add(i),i}function Jn(s,e,t,o,a,i=a){const n=o.clone().sub(t),r=t.clone().lerp(o,.5);x(s,e,a,n.length(),i,r.x,r.y,r.z).quaternion.setFromUnitVectors(new y(0,1,0),n.normalize())}function ds(s,e){const t=e-s;return new Yt().moveTo(-s,0).lineTo(s,0).lineTo(s,t).quadraticCurveTo(s,e,0,e).quadraticCurveTo(-s,e,-s,t).lineTo(-s,0)}function co(s,e,t,o,a,i,n){return H(s,new ts(ds(i,n),12),e,t,o,a)}function ea(s,e,t,o,a,i){co(s,tt,e,t-.05,o,a*.57,i+.11),co(s,fs,e,t,o+.018,a*.43,i),x(s,Nt,a*1.26,.108,.24,e,t-.045,o+.056),x(s,tt,.06,i*.87,.044,e,t+i*.43,o+.047),x(s,tt,a*.93,.05,.044,e,t+i*.48,o+.047)}function ta(s,e,t,o){const i=$t(s,"dream-ocean",.29),[n,r,l]=i.position,h=[B("#606f81"),B("#7a8499"),B("#8b9ba6"),B("#707787")],d=B("#3b586a"),c=B("#a1b4c3"),f=de(10017008,.45),u=_(i,d,2.97,3.3,.33,0,-.06,.03,12);u.scale.z=.59;const m=_(i,h[1],2.53,2.86,.2,0,.2,.16,14);m.scale.z=.55;const p=x(i,c,3.15,.16,1.25,0,.14,1.13);p.rotation.y=-.03;const g=1.61,v=2.61,b=new Yt().moveTo(-g,.25).lineTo(g,.25).lineTo(g,v).quadraticCurveTo(g,v+1.2,0,v+2.2).quadraticCurveTo(-g,v+1.2,-g,v).closePath(),S=new E(new ts(b,36),Gn(e,o));S.position.z=.17,i.add(S);for(const T of[-1,1])for(let M=0;M<4;M++){const z=.84-.044*M,A=x(i,h[(M+1)%h.length],z,.58,.94-M*.057,T*(g+z/2-.04),.49+M*.61,.03);A.rotation.z=(M%2-.5)*.035,x(i,c,.036,.45,.05,T*1.72,.51+M*.61,.55-M*.025)}const P=(T,M)=>{const z=Math.sign(1-T*2),A=1-Math.abs(1-T*2);return[z*((1-A*A)*(g+M)),v+(2.4*A-.2*A*A)*(1+M*.44)]};for(let T=0;T<15;T++){const M=(T+.031)/15,z=(T+.969)/15,A=T===7,G=[P(M,-.075),P(z,-.075),P(z,A?.73:.61),P(M,A?.73:.61)];if(ne(i,h[T%h.length],G,A?.91:.7,0,0,0,.035),T%2===0){const[$,W]=P((M+z)/2,.18),I=x(i,f,.044,.18,.02,$,W,A?.491:.394);I.rotation.z=(T-7)*-.11}}for(const[T,M,z,A]of[[-3.62,-.68,1,-.24],[3.18,-.63,.84,.29],[-4.2,1.23,.61,-.3],[3.72,1,.45,.32],[1.56,-2.95,.57,-.21]]){const G=H(i,new St(1,0),h[Math.round(z*3)],T,1.22*z,M);G.scale.set(.66*z,2.33*z,.61*z),G.rotation.z=A,G.rotation.y=M,H(i,new St(.21,0),f,T,.7*z,M+.42*z).scale.set(.34,1.9,.49)}for(const T of[-2.85,2.82])_(i,d,.24,.32,.62,T,.32,1.6,7),H(i,new St(.21,0),f,T,.76,1.6).scale.y=1.35;t.add(n,l,5.4,1.75,r-.5,5.65,.29)}function oa(s,e,t){const o=$t(s,"pocket-orbit",.15),[a,i,n]=o.position,r=B("#8c857d"),l=B("#646b6b"),h=B("#c78d50");_(o,zt,3.38,3.68,.52,0,-.3,0,12),_(o,We,3.31,3.51,.25,0,-.01,0,12),_(o,r,3.19,3.33,.13,0,.162,0,12),_(o,l,2.85,2.85,.03,0,.237,0,30);const d=H(o,new _e(2.42,.035,4,64),bo,0,.26,0);d.rotation.x=-Math.PI/2;for(let c=0;c<12;c++){const f=c*Math.PI/6,u=Math.cos(f)*3.07,m=Math.sin(f)*3.07,p=x(o,c%3===0?lo:h,.25,.074,.14,u,.247,m);p.rotation.y=-f}x(o,zt,1.69,.22,.73,-.08,.04,3.45);for(const c of[-2.56,2.56])_(o,Tt,.095,.14,1.42,c,.68,-2.12),_(o,lo,.15,.15,.2,c,1.43,-2.12,11),_(o,xe,.16,.18,.07,c,1.57,-2.12);for(const c of[-1.9,-.91,1.93])x(o,Tt,.56,.41,.73,-3.54,.04,c),x(o,He,.58,.1,.75,-3.54,.28,c),x(o,We,.26,.162,.022,-3.54,.1,c+.37);fn(async()=>{const{addPocketOrbitShuttle:c}=await import("./pocketOrbitShuttle-DWIWsvMJ.js");return{addPocketOrbitShuttle:c}},__vite__mapDeps([0,1,2]),import.meta.url).then(({addPocketOrbitShuttle:c})=>c(o,t)),e.add(a,n,5.3,5.25,i-.42,3.4,.15)}function Fo(s,e,t,o,a,i){const n=l=>a*(1-Math.abs(l/t))**1.55+Math.abs(l/t)**11*.24,r=[];for(let l=0;l<=20;l++){const h=-t+l*t/10;r.push([h,n(h)])}for(let l=20;l>=0;l--){const h=-t+l*t/10;r.push([h,n(h)-.17])}ne(s,i,r,o,0,e,0,.015);for(let l=0;l<=22;l++){const h=-t+l*t/11,d=_(s,l%3===0?He:i,.06,.06,o+.05,h,e+n(h)+.02,0,7);d.rotation.x=Math.PI/2}for(const l of[-o/2-.012,o/2+.012])for(let h=0;h<14;h++){const d=-t+h*t/7,c=d+t/7;Jn(s,xe,new y(d,e+n(d)-.043,l),new y(c,e+n(c)-.043,l),.075)}}function Lo(s,e,t){const o=new j;o.position.set(e,.2,.55),s.add(o);const a=[[-.61,0],[.63,0],[.63,.92],[.34,1.26],[.39,1.98],[.12,2.19],[-.61,2.19]];ne(o,t,a,.94,0,0,0,.042).rotation.y=-Math.PI/2,x(o,We,.89,.83,.078,0,1.59,.348).rotation.x=-.09,x(o,de(9753296,.36),.73,.57,.025,0,1.61,.402).rotation.x=-.09;const i=new j;i.position.set(0,1.61,.436),o.add(i);for(let n=0;n<4;n++)x(i,t,.116,.106,.012,(n%2-.5)*.18,(Math.floor(n/2)-.5)*.15,0);x(o,He,.99,.14,.46,0,1.06,.45),_(o,Tt,.039,.041,.14,-.28,1.19,.49,10),H(o,new lt(.071,10,7),fs,-.28,1.28,.49);for(const n of[.08,.23])_(o,xe,.06,.052,.048,n,1.16,.5,10);x(o,bo,.69,.16,.036,0,2.01,.388)}function sa(s,e){const o=$t(s,"hanzizap",-.17),[a,i,n]=o.position,r=B("#a75f4a"),l=B("#426564"),h=B("#d9a34f");x(o,zt,5.57,.37,3.9,0,-.07,.17),x(o,Nt,5.44,.12,3.8,0,.145,.17),x(o,r,4.8,2.57,.24,0,1.36,-1.39);for(const c of[-2.23,2.23]){for(const f of[-1.31,1.39])_(o,r,.115,.15,2.95,c,1.53,f),_(o,Tt,.19,.21,.21,c,.22,f),_(o,xe,.155,.156,.15,c,2.67,f);x(o,l,.119,1.43,2.81,c,.85,0);for(let f=0;f<6;f++)x(o,h,.037,.94,.089,c+Math.sign(c)*.074,.91,-1.13+f*.448)}for(const c of[-1.42,1.42])x(o,Nt,5.11,.24,.23,0,2.88,c);Fo(o,3.08,2.99,3.89,.99,l),x(o,l,2.82,.57,1.98,0,3.96,0),x(o,Nt,2.96,.105,2.04,0,4.21,0);for(let c=0;c<9;c++)x(o,xe,.045,.3,.034,(c-4)*.265,3.99,1.005);Fo(o,3.97,1.88,2.64,.61,l),x(o,xe,.19,.17,2.7,0,4.64,0),x(o,tt,2.77,.28,.13,0,2.66,1.49),x(o,xe,2.46,.055,.05,0,2.66,1.58);for(const c of[-1.95,1.95]){const f=H(o,new lt(.222,12,9),lo,c,2.49,1.72);f.scale.y=1.19,_(o,He,.18,.16,.08,c,2.76,1.72),_(o,He,.15,.18,.08,c,2.22,1.72),x(o,r,.031,.15,.031,c,2.12,1.72)}Lo(o,-.93,h),Lo(o,.76,r);const d=x(o,r,3.5,.037,.61,0,.071,2.01);d.rotation.y=.022;for(const c of[-1.58,1.58])x(o,xe,.042,.04,.52,c,.085,2.01);e.add(a,n,5.13,3.63,i-.42,4.8,-.17)}function na(s,e){const o=$t(s,"observatory",.34),[a,i,n]=o.position,r=[B("#64928d",.48,.25),B("#588682",.45,.26),B("#7a9e92",.45,.25)],l=B("#c2b3a2");_(o,Tt,2.1,2.37,.35,0,.04,0,12),_(o,l,1.84,1.95,2.78,0,1.45,0,15),_(o,bo,1.98,1.91,.21,0,2.81,0,15),_(o,We,2.02,1.997,.29,0,3.058,0,16);for(let f=0;f<12;f++){const u=new lt(1.98,6,11,f*Math.PI/6,Math.PI/6,0,Math.PI/2),m=H(o,u,r[f%3],0,3.18,0);m.scale.y=.83;const p=H(o,new _e(1.975,.028,5,22,Math.PI/2),He,0,3.19,0);p.rotation.y=f*Math.PI/6,p.scale.y=.83}const h=H(o,new _e(2.11,.062,6,40),xe,0,3.04,0);h.rotation.x=Math.PI/2;const d=new mo(ds(.59,1.75),{depth:.26,bevelEnabled:!0,bevelSize:.035,bevelThickness:.034,bevelSegments:1,curveSegments:12});H(o,d,tt,0,.16,1.76),co(o,We,0,.204,2.055,.47,1.58);for(const f of[-.24,0,.24])x(o,tt,.025,1.17,.032,f,.81,2.063);x(o,xe,.08,.11,.056,.27,.75,2.082);for(const f of[-1,1]){const u=new j;u.rotation.y=f*.78,o.add(u),ea(u,0,1.27,1.86,.47,1.04)}const c=new j;c.position.set(.56,4.32,.23),c.rotation.z=-.85,c.rotation.x=.26,o.add(c),_(c,We,.48,.39,2.23,0,.82,0,18),_(c,He,.58,.52,.24,0,2.04,0,18),_(c,B("#a4c8c8",.23,.41),.442,.452,.041,0,2.17,0,18),_(c,xe,.47,.49,.12,0,1.58,0,18),_(c,xe,.44,.44,.1,0,.19,0,16),_(c,We,.17,.15,.56,0,-.51,0,12),x(o,zt,1.2,.26,.76,0,.1,2.07).rotation.x=-.13,x(o,zt,1.32,.19,.65,0,-.07,2.56).rotation.x=-.2,e.add(a,n,3.57,3.63,i-.61,5.3,.34)}function aa(s,e,t,o){const a=Zn(s,e,t);return ta(s,t,e,o),oa(s,e,o),sa(s,e),na(s,e),a}let Et=null;function hs(){if(Et)return Et;const s=document.createElement("canvas");s.width=s.height=128;const e=s.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,63);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.42)"),t.addColorStop(.6,"rgba(255,255,255,.1)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),Et=new Re(s),Et}function Dt(s,e,t,o,a,i){const n=new E(new Ae(a,a),new J({map:hs(),color:e,opacity:i,transparent:!0,blending:Me,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-4}));n.rotation.x=-Math.PI/2,n.position.set(t,k(t,o)+.09,o),n.renderOrder=2,s.add(n)}function ia(s,e,t,o,a,i,n){const r=new Ve(new rt({map:hs(),color:e,opacity:n,transparent:!0,blending:Me,depthWrite:!1,toneMapped:!1}));r.position.set(t,o,a),r.scale.setScalar(i),s.add(r)}function ra(s,e,t){const o=he(5521),a=[],i=[],n=[];for(const h of e)for(let d=0;d<3;d++)a.push(h.x,h.y,h.z),i.push(o()*6.283),n.push(.17+o()*.22);const r=new te;r.setAttribute("position",new O(a,3)),r.setAttribute("phase",new O(i,1)),r.setAttribute("radius",new O(n,1));const l=new Xt(r,new ae({uniforms:{clock:t},transparent:!0,depthWrite:!1,toneMapped:!1,blending:Me,vertexShader:`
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
    `}));l.frustumCulled=!1,s.add(l)}function la(s,e,t,o){const a=B("#3c3a44",.6,.35),i=de(16762482,2.4),n=[[2.9,17.6],[.25,14.7],[2.45,10.7],[-1.4,8.35],[-4.88,5.6],[-8.52,3.55],[-12.32,2.31],[6.28,5.4],[9.2,2.73],[11.55,-.85],[7.3,11.5],[10.1,14.65],[-7.98,-.65],[-8.35,-5.9],[-6.55,-9.09]],r=he(71893),l=[],h=is();for(const[c,f]of[...n,...h]){const u=k(c,f),m=.64+r()*.22;_(s,a,.055,.08,m,c,u+m*.5,f,7),_(s,a,.12,.1,.13,c,u+.06,f,7),_(s,i,.081,.11,.19,c,u+m,f,8),_(s,a,.041,.15,.107,c,u+m+.102,f,8);const p=x(s,a,.19,.041,.19,c,u+m-.088,f);p.rotation.y=Math.PI/4,ia(s,16757340,c,u+m,f,1.05,.55),Dt(s,16752714,c,f,3.4,.34),l.push(new y(c,u+m,f))}for(const[c,f]of[...n,...h])o.add(c,f,.3,.3,k(c,f),1.1,0);ra(s,l,t);const d=[[.4,1.7,3.6,4645103,14,11],[-2.3,1.8,3.1,16751186,10,9],[-15.2,2.4,-1.4,8370431,16,12],[13.2,2.6,11.8,16757854,14,10],[-3.6,2,-11.4,16761466,7,8],[12.4,2.2,-4.2,9427199,10,10]];for(const[c,f,u,m,p,g]of e?d:d.slice(0,3)){const v=new es(m,p,g,1.6);v.position.set(c,k(c,u)+f,u),s.add(v)}Dt(s,8370431,-15.2,-.6,7.5,.26),Dt(s,16757854,13.2,12.6,6.5,.22),Dt(s,4645103,.5,4.6,5.5,.18)}const ca=[{id:"dream-ocean",logo:"dream-ocean-logo.webp",aspect:680/277,x:-11.86,z:-.78,yaw:.3,width:3.46,height:1.63,lift:.65,frame:"#677d8e",panel:"#cadde5",lamp:10212583,category:"game"},{id:"pocket-orbit",logo:"pocket-orbit-logo.webp",aspect:680/375,x:9.14,z:-3.09,yaw:-.19,width:3.16,height:1.85,lift:.57,frame:"#a69c8b",panel:"#272a42",lamp:15969383,category:"game"},{id:"hanzizap",logo:"hanzizap-logo.svg",aspect:290/69,x:10.02,z:12.03,yaw:.13,width:3.44,height:1.01,lift:.79,frame:"#b4814c",panel:"#4c3435",lamp:16761976,category:"app"}],Oo={game:{label:"VIDEO GAME",paths:["M7.5 7h9a5 5 0 0 1 4.9 6l-.8 3.8a2.4 2.4 0 0 1-4.1 1.1L14.6 16H9.4l-1.9 1.9a2.4 2.4 0 0 1-4.1-1.1L2.6 13a5 5 0 0 1 4.9-6Z","M7.5 10v4M5.5 12h4M15.5 11.2h.01M17.8 13h.01"]},app:{label:"iOS APP",paths:["M9.1 2.5h5.8a2.6 2.6 0 0 1 2.6 2.6v13.8a2.6 2.6 0 0 1-2.6 2.6H9.1a2.6 2.6 0 0 1-2.6-2.6V5.1a2.6 2.6 0 0 1 2.6-2.6Z","M10.5 18.5h3"]}};function fa(s,e){const t=document.createElement("canvas");t.width=512,t.height=160;const o=t.getContext("2d");o.fillStyle="#16202c",o.beginPath(),o.roundRect(6,6,500,148,30),o.fill(),o.lineWidth=6,o.strokeStyle=e,o.stroke(),o.save(),o.translate(40,26),o.scale(4.4,4.4),o.lineWidth=1.6,o.lineCap="round",o.lineJoin="round",o.strokeStyle="#e9e1cf";for(const i of Oo[s].paths)o.stroke(new Path2D(i));o.restore(),o.fillStyle="#e9e1cf",o.font="700 52px Geist, system-ui, sans-serif",o.textBaseline="middle",o.fillText(Oo[s].label,168,84,310);const a=new Re(t);return a.colorSpace=qe,a.anisotropy=4,a}function da(s,e,t){const o=new jt;return ca.map(({id:a,logo:i,aspect:n,x:r,z:l,yaw:h,width:d,height:c,lift:f,frame:u,panel:m,lamp:p,category:g})=>{const v=new j,w=k(r,l);v.position.set(r,w,l),v.rotation.y=h,s.add(v);const b=B(u,.65,.16),S=B(m,.81),P=de(p,.52),T=f+c*.5,M=d*.5,z=c*.5,A=.15;ne(v,b,[[-M+A,-z],[M-A,-z],[M,-z+A],[M,z-A],[M-A,z],[-M+A,z],[-M,z-A],[-M,-z+A]],.24,0,T,0,.027),x(v,S,d-.22,c-.2,.31,0,T,0);for(const F of[-1,1])x(v,b,.2,f+.31,.25,F*d*.34,f*.4,0),x(v,S,.39,.15,.49,F*d*.34,.035,0),x(v,P,.4,.035,.055,F*(M-.39),f+.071,.164),x(v,P,.4,.035,.055,F*(M-.39),f+.071,-.164);const G=Math.min(d-.5,(c-.34)*n),$=new Ae(G,G/n),W=o.load(`./island-media/${i}`,t);W.colorSpace=qe,W.anisotropy=4;const I=new J({map:W,transparent:!0,depthWrite:!1,toneMapped:!1});a==="hanzizap"&&I.color.setScalar(.8);for(const F of[-1,1]){const Y=new E($,I);Y.position.set(0,T,F*.166),Y.rotation.y=F<0?Math.PI:0,v.add(Y)}const X=new J({map:fa(g,u),toneMapped:!1});X.color.setScalar(.82);const C=.44,R=C*512/160,U=f-.3;x(v,b,R+.08,C+.08,.06,0,U,0);for(const F of[-1,1])x(v,b,.025,.14,.025,F*R*.32,U+C*.5+.1,0);const L=new Ae(R,C);for(const F of[-1,1]){const Y=new E(L,X);Y.position.set(0,U,F*.032),Y.rotation.y=F<0?Math.PI:0,v.add(Y)}return e.add(r,l,d,.38,w-.2,c+f+.28,h),{id:a,box:new os().setFromObject(v)}})}const us=Math.PI*2,ha=new D("#2e7255"),ua=new D("#7d9e58"),pa=new D("#41747a"),ma=new D("#8d8052"),ga=new D("#74654f");function Ct(s,e,t){const o=k(s,e),a=.41+Math.sin(s*1.37+e*.64)*.07+Math.cos(s*.43-e*.77)*.15;return t.copy(ha).lerp(ua,a+Math.max(0,o)*.062),t.lerp(pa,Math.exp(-((s+15)**2+(e+1)**2)/54)*.59),t.lerp(ma,Math.exp(-((s-13)**2+(e+4)**2)/39)*.77),t.lerp(ga,Math.max(0,(ye(s,e)-.83)*3.4)+Math.max(0,-.5-o)*.21),t}function eo(s,e,t){s.onBeforeCompile=o=>{o.vertexShader=`varying vec3 terrainPoint;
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
      diffuseColor.rgb *= 1.0 + grit * ${e.toFixed(2)} + coarse * .18;`)},s.customProgramCacheKey=()=>`ground-${e}-${t}`}function va(){const t=[0,k(0,0),0],o=[Ct(0,0,new D)],a=[];for(let n=1;n<=37;n++)for(let r=0;r<144;r++){const l=ke((r+n%2*.5*(n<37?1:0))/144*us,n/37),[h,d]=l;t.push(h,k(h,d),d),o.push(Ct(h,d,new D));const c=1+(n-1)*144+r,f=1+(n-1)*144+(r+1)%144;n===1?a.push(0,f,c):a.push(c-144,f,c,c-144,f-144,f)}const i=new te;return i.setAttribute("position",new O(t,3)),i.setAttribute("color",xo(o)),i.setIndex(a),i.computeVertexNormals(),i}function Go(s,e,t,o,a){const i=[1,1,.96,.985,.83,.765,.63,.34,.035,0],n=[0,-.65,-2.1,-3.05,-4.65,-6.6,-8.65,-11.9,-13.3,-13.82],r=["#746e56","#695451","#635569","#937364","#594e66","#484656","#63536b","#45415a","#4b4357","#3c384e"].map(u=>new D(u)),l=[],h=[],d=[];for(let u=0;u<n.length;u++)for(let m=0;m<s;m++){const p=m/s*us,g=Math.sin(p*5+u*.59)*.67+Math.cos(p*13-.9)*.22,v=Math.sin(p*39+.4)*.2+Math.cos(p*49)*.12,w=u>0&&u<9?(g+v)*(.031+u*.003):0,[b,S]=ke(p,i[u]+w),[P,T]=ke(p),M=u>0?Math.sin(p*4+.6)*.55+g*.44:0;if(l.push(t+(b-u*u*.025)*e,o+(n[u]+k(P,T)/(1+u*.18)+M)*e,a+(S+u*u*.022)*e),h.push(r[u].clone().multiplyScalar(.87+g*.1+v*.44)),u>0){const z=u*s+m,A=u*s+(m+1)%s;d.push(z-s,A,z,z-s,A-s,A)}}const c=new te;c.setAttribute("position",new O(l,3)),c.setAttribute("color",xo(h)),c.setIndex(d);const f=c.toNonIndexed();return c.dispose(),f.computeVertexNormals(),f}function wa(s){const e=[];for(let t=0;t<s.length-1;t++){const[o,a]=s[Math.max(0,t-1)],[i,n]=s[t],[r,l]=s[t+1],[h,d]=s[Math.min(s.length-1,t+2)],c=Math.ceil(Math.hypot(r-i,l-n)*4);for(let f=0;f<c;f++){const u=f/c,m=(p,g,v,w)=>.5*(2*g+(-p+v)*u+(2*p-5*g+4*v-w)*u*u+(-p+3*g-3*v+w)*u*u*u);e.push(new ee(m(o,i,r,h),m(a,n,l,d)))}}return e.push(new ee(...s[s.length-1])),e}const ps=dn.map(wa),xa=new D("#b89f71"),ya=new D("#c7af84");function ba(){const s=[],e=[],t=[],o=[-1,-.79,-.32,.19,.8,1],a=he(19309);for(const[n,r]of ps.entries()){const l=s.length/3,h=n===0?.94:.66;for(const[d,c]of r.entries()){const f=r[Math.max(0,d-1)],u=r[Math.min(r.length-1,d+1)],m=new ee(u.y-f.y,f.x-u.x).normalize(),p=h*(.9+.11*Math.sin(d*.32)+.13*a()),g=Math.min(1,(d+2)/5,(r.length-d)/7);for(const[v,w]of o.entries()){const b=c.x+m.x*w*p,S=c.y+m.y*w*p;s.push(b,k(b,S)+.041+.003*n,S);const P=Math.abs(w)>.99?.02:Math.min(1,(1-Math.abs(w))*1.95);e.push(Ct(b,S,new D).lerp(v%2===0?xa:ya,P*g).multiplyScalar(.9+a()*.2))}if(d!==0)for(let v=1;v<o.length;v++){const w=l+d*o.length+v,b=w-o.length;t.push(b-1,w-1,w,b-1,w,b)}}}const i=new te;return i.setAttribute("position",new O(s,3)),i.setAttribute("color",xo(e)),i.setIndex(t),i.computeVertexNormals(),i}function Ma(s){const e=new ge({vertexColors:!0,roughness:1});eo(e,.23,6.2);const t=new E(va(),e);t.receiveShadow=!0,t.castShadow=!0,s.add(t);const o=new ge({vertexColors:!0,roughness:.96});eo(o,.31,3.6);const a=new E(Go(144,1,0,0,0),o);a.receiveShadow=!0,a.castShadow=!0,s.add(a);const i=new ge({vertexColors:!0,roughness:.92});eo(i,.39,15.6);const n=new E(ba(),i);n.receiveShadow=!0,s.add(n);for(const[r,l,h,d]of[[-72,-3,-90,.38],[-46,-6,-84,.22],[49,-4,-93,.32],[75,-1.5,-138,.44],[89,-7,-67,.17],[-89,-5.2,-65,.29]]){s.add(new E(Go(48,d,r,l,h),o));const c=new E(t.geometry,e);c.position.set(r,l,h),c.scale.setScalar(d),s.add(c)}}const to=8,oo=8,Sa=64,Vt=2.23,za=Math.SQRT2-1,Ta=4,No=1.8,Ca=2.0625;function Pa(s,e,t,o){const a=t.matrixWorld.elements,i=s*a[0]+e*a[2],n=-s*a[2]+e*a[0],r=Math.abs(i),l=Math.abs(n),h=za*(o%2===1?.72:1);return Math.min(r,l)>=Math.max(r,l)*h?n<0?i<0?3:5:i<0?1:7:r>l?i<0?2:6:n<0?4:0}function Uo(s,e,t,o){let a=!1;const i=s.load(new URL(`./island-media/andi/${e}.webp`,document.baseURI).href,()=>{a=!0,o()});i.colorSpace=qe,i.magFilter=Ut,i.minFilter=Ut,i.generateMipmaps=!1,i.repeat.set(1/t,1/to);const n=new Ve(new rt({map:i,transparent:!1,alphaTest:.5,toneMapped:!1}));return n.name=`Andi ${e}`,n.scale.set(Vt,Vt,1),n.center.set(.5,1/Sa),n.position.y=.044,n.visible=!1,{sprite:n,get loaded(){return a},pose(r,l){i.offset.set(l/t,(to-1-r)/to)}}}function _a(){const s=document.createElement("canvas");s.width=s.height=64;const e=s.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.45,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);const o=new Re(s),a=new j;a.name="Footstep dust";const i=.75,n=Array.from({length:14},()=>{const l=new Ve(new rt({map:o,color:"#a99fc8",transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0}));return l.visible=!1,a.add(l),{sprite:l,age:i,drift:new y}});let r=0;return{group:a,spawn(l,h,d,c){const f=n[r];r=(r+1)%n.length,f.age=0,f.sprite.position.set(l-d*.25+(Math.random()-.5)*.2,k(l,h)+.12,h-c*.25),f.drift.set(-d*.35+(Math.random()-.5)*.3,.32,-c*.35+(Math.random()-.5)*.3),f.sprite.visible=!0},update(l){for(const h of n){if(h.age>=i)continue;h.age=Math.min(i,h.age+l);const d=h.age/i;h.sprite.position.addScaledVector(h.drift,l*(1-d)),h.sprite.scale.setScalar(.28+d*.75),h.sprite.material.opacity=.34*(1-d)*Math.min(1,d*6),h.sprite.visible=h.age<i}}}}function Aa(s,e){const t=new j;t.name="Andi";const o=new jt,a=Uo(o,"walk",oo+1,e),i=Uo(o,"sprint",oo,e);t.add(a.sprite,i.sprite);const n=new E(new Ae(1.62,1.38),new ae({uniforms:{tint:{value:new D("#201c28")}},transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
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
    `}));n.position.y=.049,t.add(n);const r=_a(),l=new y(0,0,1),h=new y,d=new y,c=Ta/s;let f=4,u="idle",m=0,p=!1,g=-1;return{root:t,dust:r.group,get ready(){return a.loaded},update(v,w,b,S,P,T,M){const z=v.x-t.position.x,A=v.z-t.position.z;t.position.copy(v),h.copy(S.position).sub(v),h.y-=.044;const G=h.length(),$=Math.min(.75,G*.25);h.multiplyScalar($/Math.max(G,.001));const W=(G-$)/Math.max(G,.001);for(const ce of[a.sprite,i.sprite])ce.position.set(h.x,.044+h.y,h.z),ce.scale.set(Vt*W,Vt*W,1);const I=p&&!M&&!T?Math.hypot(z,A):0,X=I/b;p=!0;const C=X>.015;f=Pa(C?z:Math.sin(w),C?A:Math.cos(w),S,f);const R=s*(u==="sprint"?1.035:1.075);if(u=C?P||X<R?"walk":"sprint":"idle",u==="idle")m=0;else{const ce=X*c/(2*No),Se=Ze.clamp(Math.sqrt(ce),.7,2.2),ze=Ca*No*Se;m=(m+I*c/ze)%1}const U=u==="sprint"&&i.loaded,L=Math.floor(m*oo);U&&L!==g&&(L===1||L===5)&&!io.matches&&I>0&&r.spawn(v.x,v.z,z/I,A/I),g=U?L:-1,r.update(b),a.sprite.visible=a.loaded&&!U,i.sprite.visible=U,U?i.pose(f,L):a.pose(f,u==="idle"?0:L+1),n.visible=a.loaded&&!T;const{x:F,z:Y}=v;d.set(k(F-.29,Y)-k(F+.29,Y),.58,k(F,Y-.29)-k(F,Y+.29)).normalize(),n.quaternion.setFromUnitVectors(l,d)}}}const so=[.25,.35,.28],Wo=[1.04,1.1,.94],no=[1.66,1.52,.98],Ho=(s,e,t)=>[s[0]+(e[0]-s[0])*t,s[1]+(e[1]-s[1])*t,s[2]+(e[2]-s[2])*t];function ka(s,e,t){return s<.45?Ho(e,Wo,Math.pow(s/.45,.8)):Ho(Wo,t,Math.pow((s-.45)/.55,1.4))}const It=new y,Ra=new y,Ea=new y(0,1,0);function Da(s,e){const t=Math.cos(e.angle),o=Math.sin(e.angle),a=c=>{const f=e.lean*c*c,u=e.height*(2*c*(1-c)*.82+c*c*(1-e.droop*.75));return[e.x+t*f,u,e.z+o*f]},i=c=>e.width*Math.pow(Math.max(0,1-Math.pow(c,1.6)),.9),n={positions:[],normals:[],shade:[],sway:[],phase:[],indices:[],heart:e.heart},r=(c,f)=>{n.positions.push(c[0],c[1],c[2]);const u=a(Math.max(0,f-.05)),m=a(Math.min(1,f+.05)),p=(m[0]-u[0])*t+(m[2]-u[2])*o,g=m[1]-u[1],v=Math.max(1e-5,Math.hypot(p,g));It.set(-t*g/v,p/v,-o*g/v).multiplyScalar(.6).addScaledVector(Ea,.75).addScaledVector(Ra.set(t,0,o),.3).normalize(),n.normals.push(It.x,It.y,It.z);const w=ka(f,e.root,e.tip),b=e.value*(1-e.inner*.26*Math.pow(1-f,1.5));return n.shade.push(w[0]*b,w[1]*b,w[2]*b),n.sway.push(f),n.phase.push(e.phase),n.sway.length-1},l=[];for(let c=0;c<e.segments;c++){const f=c/e.segments,u=a(f),m=e.angle+Math.PI*.5+e.twist*f,p=i(f),g=Math.cos(m)*p,v=Math.sin(m)*p;l.push([r([u[0]-g,u[1],u[2]-v],f),r([u[0]+g,u[1],u[2]+v],f)])}for(let c=0;c<l.length-1;c++){const[f,u]=l[c],[m,p]=l[c+1];n.indices.push(f,u,p,f,p,m)}const[h,d]=l[l.length-1];n.indices.push(h,d,r(a(1),1)),s.push(n)}function ms(s){let e=s;return()=>(e=e*16807%2147483647,(e-1)/2147483646)}function gs(s,e,t){const o=t()*Math.PI*2;for(let a=0;a<e.blades;a++){const i=e.blades>1?a/(e.blades-1):0,n=o+a*2.39996+(t()-.5)*.4,r=e.spread*Math.sqrt(i)*(.7+t()*.3);Da(s,{x:e.x+Math.cos(n)*r,z:e.z+Math.sin(n)*r,angle:n+(t()-.5)*.5,height:e.height*(1-i*e.fall)*(.88+t()*.24),width:e.width*(.85+t()*.3)*(1-i*.15),lean:e.lean*(.25+i*.95)*(.8+t()*.4),droop:e.droop*Math.pow(i,.8)+t()*.08,twist:(t()-.5)*.9,phase:t(),segments:a<e.curved?3:2,value:e.value*(.93+t()*.14),inner:1-i,heart:[e.x,e.z],root:[so[0]*e.tint[0],so[1]*e.tint[1],so[2]*e.tint[2]],tip:[no[0]*e.tint[0],no[1]*e.tint[1],no[2]*e.tint[2]]})}}const Ia=s=>s<.28?[1.05,1.03,.88]:s>.74?[.92,1,1.05]:[1,1,1];function Ba(s,e,t){return Array.from({length:s},(o,a)=>{const i=e*Math.sqrt((a+.5)/s),n=a*2.39996+t()*.6;return[Math.cos(n)*i+(t()-.5)*.08,Math.sin(n)*i+(t()-.5)*.08]})}function vs(s,e){const t=[],o=[],a=[],i=[],n=[],r=[],l=new y;for(const d of s){for(let f=0;f<d.sway.length;f++){const u=d.positions[f*3]-d.heart[0],m=d.positions[f*3+2]-d.heart[1],p=Math.hypot(u,m);l.set(u,0,m).multiplyScalar(p>1e-4?1/p:0).multiplyScalar(e*(.35+.65*d.sway[f])),l.x+=d.normals[f*3],l.y+=d.normals[f*3+1],l.z+=d.normals[f*3+2],l.normalize(),d.normals[f*3]=l.x,d.normals[f*3+1]=l.y,d.normals[f*3+2]=l.z}const c=i.length;t.push(...d.positions),o.push(...d.normals),a.push(...d.shade),i.push(...d.sway),n.push(...d.phase);for(const f of d.indices)r.push(c+f)}const h=new te;return h.setIndex(r),h.setAttribute("position",new O(t,3)),h.setAttribute("normal",new O(o,3)),h.setAttribute("color",new O(a,3)),h.setAttribute("aSway",new O(i,1)),h.setAttribute("aPhase",new O(n,1)),h.computeBoundingSphere(),h}function Fa(s){const e=[],t=ms(2711),o=s?5:7;for(const[a,i]of Ba(6,.55,t)){const n=.82+t()*.36;gs(e,{x:a,z:i,blades:o,height:.7*n,fall:.4,spread:.3,lean:.44,droop:.5,width:s?.052:.046,curved:s?0:2,tint:Ia(t()),value:.9+t()*.2},t)}return vs(e,.45)}function La(){const s=[];return gs(s,{x:0,z:0,blades:13,height:1,fall:.38,spread:.12,lean:.44,droop:.85,width:.042,curved:13,tint:[1,1,1],value:1},ms(9127)),vs(s,.85)}const Oa=`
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
`;function Ga(s){const e=new Zs({vertexColors:!0,side:ct}),t={value:.35},o={value:new y(.8,.15,.55).normalize()};return e.onBeforeCompile=a=>{a.uniforms.uTime=s,a.uniforms.uWind=t,a.uniforms.uWindDir=o,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute float aSway;
attribute float aPhase;
uniform float uTime;
uniform float uWind;
uniform vec3 uWindDir;
varying float vTip;
${Oa}`).replace("#include <begin_vertex>",`#include <begin_vertex>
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
totalEmissiveRadiance += diffuseColor.rgb * (0.05 + 0.16 * vTip * vTip) * vec3(0.8, 0.9, 1.15);`)},e.customProgramCacheKey=()=>"pocket-orbit-meadow",e}function Na(s,e,t,o,a){const i=Ga(t),n=he(31337),r=new Ks,l=new D,h=new D,d=(g,v,w,b)=>ye(g,v)<.965&&w>ve+.05&&!a(g,v,b)&&!e.solid(g,v,.3,w,w+.6),c=o?1.15:.82,f=[];for(let g=-28;g<=28;g+=c)for(let v=-22;v<=22;v+=c){const w=g+(n()-.5)*c*.8,b=v+(n()-.5)*c*.8,S=k(w,b);d(w,b,S,1.02)&&f.push([w,S,b])}const u=new Eo(Fa(o),i,f.length);f.forEach(([g,v,w],b)=>{const S=(o?.72:.6)+n()*.2;r.position.set(g,v-.03,w),r.rotation.set(0,n()*Math.PI*2,0),r.scale.set(S,(.5+n()*.3)*1,S),r.updateMatrix(),u.setMatrixAt(b,r.matrix),Ct(g,w,h),l.copy(h).multiplyScalar(1.12+n()*.1),u.setColorAt(b,l)}),u.receiveShadow=!0,u.layers.set(1),s.add(u);const m=[];for(let g=0;g<(o?900:1800)&&m.length<(o?110:240);g++){const v=(n()-.5)*54,w=(n()-.5)*42,b=k(v,w);ye(v,w)<.8&&n()>.25||!d(v,w,b,1.3)||m.push([v,b,w])}const p=new Eo(La(),i,m.length);m.forEach(([g,v,w],b)=>{const S=.45+n()*.3;r.position.set(g,v-.03,w),r.rotation.set(0,n()*Math.PI*2,0),r.scale.set(S,S*(.8+n()*.4),S),r.updateMatrix(),p.setMatrixAt(b,r.matrix),Ct(g,w,h),l.copy(h).multiplyScalar(1.05+n()*.12),p.setColorAt(b,l)}),p.receiveShadow=!0,p.layers.set(1),s.add(p)}const ot=B("#4a3c3a"),Pt=B("#6a5548");let ws={value:0},wt=null;function Ua(){if(wt)return wt;const s=256,e=document.createElement("canvas");e.width=e.height=s;const t=e.getContext("2d");t.fillStyle="#ffffff";const o=he(1337),a=(n,r,l,h,d)=>{t.save(),t.translate(n,r),t.rotate(d),t.beginPath(),t.moveTo(0,-l/2),t.quadraticCurveTo(h,-l*.1,0,l/2),t.quadraticCurveTo(-h,-l*.1,0,-l/2),t.fill(),t.restore()},i=s/2;for(let n=0;n<70;n++){const r=Math.sqrt(o())*s*.36,l=o()*Math.PI*2,h=i+Math.cos(l)*r,d=i+Math.sin(l)*r*.9;a(h,d,30+o()*26,11+o()*6,l+Math.PI/2+(o()-.5)*.9)}return t.beginPath(),t.arc(i,i,s*.2,0,Math.PI*2),t.fill(),wt=new Re(e),wt.colorSpace=qe,wt}function je(s,e=0,t=!1){const o=new ge({color:s,roughness:.8});return e&&(o.emissive=new D(s),o.emissiveIntensity=e),t&&(o.map=Ua(),o.alphaTest=.5,o.side=ct),o.onBeforeCompile=a=>{a.uniforms.uLeafTime=ws,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
    `)},o.customProgramCacheKey=()=>`foliage-${e}-${t}`,o}const xs=["#2f6a52","#43805a","#5a9064","#3f7a63","#6f9768"],ys=["#2f5f74","#3f7a8c","#4f8e90","#4a7894","#6a9aa2"],bs=["#c66fae","#9a6fd6","#e38bb8","#7d8de6"],Wa=xs.map(s=>je(s)),Ha=ys.map(s=>je(s)),Mo=(s,e)=>`#${new D(s).offsetHSL(0,-.02,e).getHexString()}`,Va=xs.map(s=>je(Mo(s,.09),0,!0)),qa=ys.map(s=>je(Mo(s,.09),0,!0)),Vo=["#1f4d48","#285c50","#2f6a5a","#234f5a"].map(s=>je(s)),Bt=bs.map(s=>je(s,.32)),qo=bs.map(s=>je(Mo(s,.06),.38,!0)),ja=de(16766704,2.2);function fo(s,e,t){const o=new Wt(s,e),a=he(t),i=o.attributes.position,n=o.attributes.normal,r=new Map;for(let l=0;l<i.count;l++){const h=`${i.getX(l).toFixed(3)},${i.getY(l).toFixed(3)},${i.getZ(l).toFixed(3)}`;r.has(h)||r.set(h,.84+a()*.3);const d=r.get(h),c=i.getX(l),f=i.getY(l),u=i.getZ(l),m=Math.hypot(c,f,u)||1;n.setXYZ(l,c/m,f/m,u/m),i.setXYZ(l,c*d,f*d,u*d)}return o}function Be(s,e,t,o,a,i){const n=t.clone().sub(e),r=e.clone().lerp(t,.5);H(s,new Jo(a,o,n.length()*1.05,7),i,r.x,r.y,r.z).quaternion.setFromUnitVectors(new y(0,1,0),n.normalize())}function Xa(s,e,t,o,a,i,n,r=!1){const l=k(t,o),h=r?Ha:Wa,d=r?qa:Va,c=he(n),f=new j;f.position.set(t,l-.18,o),f.rotation.y=i,f.scale.setScalar(a),s.add(f);const u=[new y(0,-.02,0),new y(-.11,.96,.09),new y(.055,1.88,.16),new y(.49,2.68,.2),new y(.75,3.3,.14)],m=[.238,.174,.118,.071,.023];for(let p=1;p<u.length;p++)Be(f,u[p-1],u[p],m[p-1],m[p],p%2===0?ot:Pt);for(let p=0;p<5;p++){const g=p*Math.PI*.4+c()*.31;Be(f,new y(-.02,.31,.03),new y(Math.cos(g)*.62,-.02,Math.sin(g)*.6),.12,.036,ot)}for(let p=0;p<10;p++){const g=p/10,v=p*2.4+c()*.41,w=new y(Math.cos(v),0,Math.sin(v)),b=u[1].clone().lerp(u[4],.25+.67*g),S=(1-g*.69)*(1.32+c()*.51),P=b.clone().addScaledVector(w,S);P.y+=.31+c()*.19;const T=b.clone().lerp(P,.53);T.y-=.14,Be(f,b,T,.079-g*.033,.049,ot),Be(f,T,P,.052,.017,Pt);for(let M=0;M<3;M++){const z=T.clone().lerp(P,.22+M*.32),A=(1-g*.54)*(1-M*.18),G=H(f,fo(1,1,n+p*7+M),h[(p+M+1)%h.length],z.x,z.y+.1,z.z);G.scale.set((.9+c()*.25)*A,(.46+c()*.16)*A,(.86+c()*.22)*A),G.rotation.y=p*.94,G.rotation.z=-.16+c()*.35,ho(f,d[(p+M+1)%d.length],G.position,G.scale.x,G.scale.y,G.scale.z,M===0?6:4,c)}}for(let p=0;p<3;p++){const g=H(f,fo(.56-p*.09,1,n+91+p),h[2+p],.62+.139*p,3.07+.2*p,.14);g.scale.set(1.22,.57,.92),ho(f,d[2+p],g.position,.68-p*.1,.32-p*.05,.5-p*.08,4,c)}e.add(t,o,a*.43,a*.43,l-.2,a*1.8)}const Ya=new y(0,0,1),xt=new y;function ho(s,e,t,o,a,i,n,r){for(let l=0;l<n;l++){const h=r()*Math.PI*2,d=-.25+r()*1.15;xt.set(Math.cos(h),d,Math.sin(h)).normalize();const c=(o+i)*(.62+r()*.26),f=H(s,new Ae(c,c*(.8+r()*.3)),e,t.x+xt.x*o*.82,t.y+xt.y*a*.9,t.z+xt.z*i*.82);f.quaternion.setFromUnitVectors(Ya,xt),f.rotateZ(r()*Math.PI*2)}}function $a(s,e,t,o,a,i){const n=he(i),r=k(t,o),l=new j;l.position.set(t,r-.1,o),l.rotation.y=n()*6.28,l.scale.setScalar(a),s.add(l),_(l,ot,.07,.14,1.3,0,.62,0,6);const h=4+Math.floor(n()*2);for(let d=0;d<h;d++){const c=d/h,f=(1-c*.72)*(.95+n()*.14),u=.95-c*.25,m=new go(f,u,7,1),p=m.attributes.position;for(let v=0;v<p.count;v++)p.getY(v)<0&&(p.setY(v,p.getY(v)-.08+n()*.05),p.setX(v,p.getX(v)*(.9+n()*.2)),p.setZ(v,p.getZ(v)*(.9+n()*.2)));m.computeVertexNormals();const g=H(l,m,Vo[(d+i)%Vo.length],(n()-.5)*.05,.9+d*.52,(n()-.5)*.05);g.rotation.y=n()*6.28}e.add(t,o,a*.5,a*.5,r-.2,a*3)}function Qa(s,e,t,o,a,i){const n=he(i),r=k(t,o),l=new j;l.position.set(t,r-.1,o),l.rotation.y=n()*6.28,l.scale.setScalar(a),s.add(l);const h=[new y(0,0,0),new y(.12,.8,.05),new y(-.05,1.55,.1),new y(.15,2.1,0)],d=[.17,.12,.08,.05];for(let u=1;u<h.length;u++)Be(l,h[u-1],h[u],d[u-1],d[u],Pt);const c=Bt[i%Bt.length],f=Bt[(i+1)%Bt.length];for(let u=0;u<7;u++){const m=u*2.4+n()*.5,p=u===0?0:.55+n()*.45,g=h[3].x+Math.cos(m)*p,v=h[3].z+Math.sin(m)*p,w=h[3].y+.1+(u===0?.35:n()*.3-.1);u&&Be(l,h[2],new y(g,w-.1,v),.05,.02,Pt);const b=H(l,fo(.5+n()*.2,1,i+u),u%3?c:f,g,w,v);if(b.scale.y=.7,ho(l,qo[(i+(u%3?0:1))%qo.length],b.position,.6,.38,.6,5,n),u&&n()>.35){const S=H(l,new Wt(.055,0),ja,g*1.08,w-.42,v*1.08);S.castShadow=!1}}e.add(t,o,a*.4,a*.4,r-.2,a*2.5)}const Ka=[[-12.9,9.6,.95],[-19.4,10.9,.85],[-11.4,-4.6,.8],[-19.6,1.1,.78],[6.9,15.1,.82],[17.7,4.2,.74]];function Za(s,e,t){const o=he(48151);let a=0;const i=t?22:38;for(let n=0;n<900&&a<i;n++){const r=o()*Math.PI*2,l=.74+o()*.17,[h,d]=ke(r,l),c=k(h,d);d>12.5&&Math.abs(h-2)<9||c<ve+.25||_t(h,d,1.7)||e.solid(h,d,1.1,c-.5,c+3)||($a(s,e,h,d,.8+o()*.65,3001+n),a++)}}const Ja=[[-21.4,-1.2,1.22,.75,1],[-17.1,-7.15,1.32,.12,1],[-12.35,-5.4,.94,-1.2,1],[-17.95,2.62,.83,.68,1],[-22.2,5.9,.83,.24,1],[-8.15,-12.3,1.13,.28,0],[-.42,-16.85,1.12,-.43,0],[-9.65,-14.48,.78,1.1,0],[4.35,-15.45,1.29,.12,0],[8.67,-12.66,.88,1.68,0],[16.7,-10.47,1.01,-.29,0],[19.55,-6.5,1.03,.52,0],[22.02,-1.73,.79,-1,0],[20.45,5.3,1.26,.98,0],[18.05,10.94,1.12,-.4,0],[16.43,13.64,.66,2.12,0],[-7.15,13.7,1.13,.8,0],[-8.9,10.6,.86,1.46,0],[-3.2,14.32,.72,1.24,0],[-2.75,-6.9,.72,.26,0],[5.9,-.96,.78,-.46,0],[-10.5,-2.3,.72,.89,1],[-5.5,-4.75,.73,-.89,0]];function _t(s,e,t){const o=t*t;return ps.some(a=>a.some(i=>(i.x-s)**2+(i.y-e)**2<o))}function ei(s,e,t){const o=["#6f7073","#827263","#697b77","#9d8a76","#51636a"].map(r=>B(r)),a=["#49694f","#5d805f","#798b61"].map(r=>B(r)),i=[de(10466559,.9),de(16757611,.8),de(16744383,.9),de(16773280,.7)],n=he(5256);for(let r=0;r<(t?290:505);r++){const l=(n()-.5)*56,h=(n()-.5)*42,d=k(l,h),c=ye(l,h);if(c>.995||d<ve-.12||e.solid(l,h,.15,d,d+.3))continue;const u=c>.82?.23+n()**2*.79:.06+n()**2*.26;if(_t(l,h,.89)&&u>.12)continue;const m=H(s,new St(u,0),o[r%o.length],l,d-u*.06,h);if(m.scale.set(.98+n()*.52,.35+n()*.43,.75+n()*.39),m.rotation.set(.25,n()*6.28,(n()-.5)*.43),u>.64&&e.add(l,h,u*1.15,u*1.17,d-.3,u*.75),!(c>.91||u<.16||r%4!==0))for(let p=0;p<4;p++)H(s,new Wt(.2+n()*.25,0),a[p%a.length],l+(n()-.5)*.85,d+.132,h+(n()-.5)*.62).scale.set(1.22,.65+n()*.3,.78)}for(const[r,l,h]of[[-10.7,6.35,0],[-17.8,4.45,0],[-2.8,6.8,2],[3.5,3.84,1],[9.77,10.8,1],[15.76,11.53,3],[-5.4,-9.9,0],[15.2,-3.56,1],[3.12,14.72,3],[-4.88,11.4,2]])for(let d=0;d<(t?14:28);d++){const c=r+(n()-.5)*2.4,f=l+(n()-.5)*1.55,u=k(c,f),m=.19+n()*.31;if(_t(c,f,.69)||u<ve||e.solid(c,f,.1,u,u+.3))continue;_(s,a[d%3],.011,.018,m,c,u+m/2,f,5);const p=H(s,new Wt(.069+n()*.045,0),i[h],c,u+m,f);p.scale.y=.59}for(const[r,l]of[[-12.4,6.9],[-16.7,5.08],[-19.6,7.05],[-17.1,10.55]])if(!(k(r,l)<ve-.2))for(let h=0;h<13;h++){const d=(n()-.5)*.92,c=(n()-.5)*.67,f=.21+n()*.62,u=_(s,a[h%3],.012,.023,f,r+d,k(r+d,l+c)+f/2,l+c,5);u.rotation.z=d*.22}}function ti(s){const e=B("#a68c67");for(const[t,o]of[[[.565,.64,.715,.79],.895],[[1.881,1.954,2.027],.925]]){let a;for(const i of t){const[n,r]=ke(i,o),l=k(n,r);_(s,Pt,.086,.11,1.04,n,l+.43,r,7),x(s,ot,.235,.145,.235,n,l+.965,r).rotation.y=i;const h=new y(n,l+.73,r);if(a){const d=a.clone().lerp(h,.5);d.y-=.15,Be(s,a,d,.025,.023,e),Be(s,d,h,.023,.025,e)}a=h}}}function oi(s,e,t,o){ws=t,Ja.forEach(([i,n,r,l,h],d)=>Xa(s,e,i,n,r,l,772+d*331,!!h)),Ka.forEach(([i,n,r],l)=>{const h=k(i,n);h>ve+.2&&!_t(i,n,1.2)&&!e.solid(i,n,.9,h-.5,h+2)&&Qa(s,e,i,n,r,61+l*17)}),Za(s,e,o),ei(s,e,o),Na(s,e,t,o,_t),ti(s),[-15,-1.02,10.5].forEach((i,n)=>{const[r,l]=n===0?re:[i,15.65],h=k(r,l);h>ve&&(x(s,ot,.28,.14,.83,r,h+.04,l).rotation.y=n*.27)})}class si{constructor(e){this.land=e,this.camera.layers.enable(1)}camera=new Zo(48,1,.18,700);yaw=.19;pitch=.415;aspect=1;position=new y;aim=new y;target=new y;sample=new y;initialized=!1;intro=0;resize(e,t){this.aspect=e/Math.max(1,t),this.camera.aspect=this.aspect,this.camera.updateProjectionMatrix()}turn(e,t){this.yaw=(this.yaw-e*.0078)%(Math.PI*2),this.pitch=Ze.clamp(this.pitch+t*.0057,.16,1.08)}arrive(){this.intro=1}recenter(){this.yaw=.19,this.pitch=.415}update(e,t,o,a,i,n=!1){const r=this.aspect<.76,l=o?r?58:52:48;if(o)this.walkPose(t,r);else{const c=67.5/Math.max(.32,this.aspect),f=r?Math.max(82,c):63+Math.max(0,1.28-this.aspect)*28,u=i?0:Math.sin(a*.16)*1.5;if(this.position.set(12.9+u,r?38.5:24.6,f),this.aim.set(r?-.25:-9.75*Math.min(1,this.aspect/1.46),r?f*.229:7.9,0),this.intro>0&&!i){this.intro=Math.max(0,this.intro-e/4.6);const m=this.intro,p=m*m*(3-2*m),g=-.38*p,v=this.position.x-this.aim.x,w=this.position.z-this.aim.z,b=1+.14*p;this.position.set(this.aim.x+(v*Math.cos(g)-w*Math.sin(g))*b,this.position.y+10*p,this.aim.z+(v*Math.sin(g)+w*Math.cos(g))*b),this.aim.y+=3.5*p}}(o||i)&&(this.intro=0);const d=!this.initialized||n||i||this.intro>0?1:1-Math.exp(-e*(o?9:3.5));this.camera.position.lerp(this.position,d),this.target.lerp(this.aim,o?Math.min(1,d*1.22):d),this.camera.fov=Ze.lerp(this.camera.fov,l,d),this.camera.updateProjectionMatrix(),this.camera.lookAt(this.target),this.camera.updateMatrixWorld(),this.initialized=!0}walkPose(e,t){const o=Math.sin(this.yaw),a=Math.cos(this.yaw),i=t?8.9:9.3,n=i*Math.cos(this.pitch);this.aim.set(e.x-o*1.6,Math.max(-2,e.y)+1.78,e.z-a*1.6),this.position.set(e.x+o*n+a*.5,Math.max(-.5,e.y)+1.17+i*Math.sin(this.pitch),e.z+a*n-o*.5),this.sample.set(e.x,Math.max(-2,e.y)+1.5,e.z);for(let r=1;r<=20;r++){const l=r/20,h=Ze.lerp(this.sample.x,this.position.x,l),d=Ze.lerp(this.sample.y,this.position.y,l),c=Ze.lerp(this.sample.z,this.position.z,l);if(this.land.solid(h,c,.42,d-.39,d+.38)||ye(h,c)<1&&k(h,c)>d-.45){this.position.lerp(this.sample,1-Math.max(.2,(r-1)/20));break}}}}const ni=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowDown","ArrowRight"]),ai=new Set(["ShiftLeft","ShiftRight"]),ii=new Set(["KeyQ","KeyE"]),ri=new Set(["Space","Enter","NumpadEnter"]);class li{constructor(e,t,o,a){this.stick=t,this.paceButton=o;const i={signal:this.events.signal},n=(...p)=>p.some(g=>this.held.has(g)),r=()=>{const p=Number(n("KeyD","ArrowRight"))-Number(n("KeyA","ArrowLeft")),g=Number(n("KeyS","ArrowDown"))-Number(n("KeyW","ArrowUp"));this.axes.set(p+this.joystick.x,g+this.joystick.y),this.axes.lengthSq()>1&&this.axes.normalize(),a.invalidate()};e.addEventListener("keydown",p=>{p.altKey||p.ctrlKey||p.metaKey||p.isComposing||!a.active()||(ni.has(p.code)||ai.has(p.code)||ii.has(p.code)?(p.preventDefault(),this.held.add(p.code),r()):!p.repeat&&ri.has(p.code)?(p.preventDefault(),a.inspect()):!p.repeat&&p.code==="KeyR"&&(p.preventDefault(),a.reset()))},i),window.addEventListener("keyup",p=>{this.held.delete(p.code)&&r()},i),e.addEventListener("blur",()=>{this.held.clear(),r()},i),window.addEventListener("blur",()=>this.clear(),i),o.addEventListener("pointerdown",p=>{p.button!==0||this.pacePointer!==null||!a.active()||(p.preventDefault(),this.pacePointer=p.pointerId,o.setPointerCapture(p.pointerId),o.setAttribute("data-held",""),a.invalidate())},i);const l=p=>{this.pacePointer===p.pointerId&&(this.pacePointer=null,o.removeAttribute("data-held"),a.invalidate())};o.addEventListener("pointerup",l,i),o.addEventListener("pointercancel",l,i),o.addEventListener("lostpointercapture",l,i);let h=null;e.addEventListener("pointerdown",p=>{p.button!==0||h||!a.active()||(h={id:p.pointerId,startX:p.clientX,startY:p.clientY,lastX:p.clientX,lastY:p.clientY,moving:!1},e.setPointerCapture(p.pointerId))},i),e.addEventListener("pointermove",p=>{if(a.active()){if(!h){p.pointerType==="mouse"&&a.hover(p.clientX,p.clientY);return}h.id===p.pointerId&&(!h.moving&&Math.hypot(h.startX-p.clientX,h.startY-p.clientY)<5||(h.moving=!0,a.look(p.clientX-h.lastX,p.clientY-h.lastY),h.lastX=p.clientX,h.lastY=p.clientY))}},i),e.addEventListener("pointerup",p=>{!h||h.id!==p.pointerId||(!h.moving&&a.active()&&a.pick(p.clientX,p.clientY),h=null)},i);const d=p=>{h?.id===p.pointerId&&(h=null)};e.addEventListener("pointercancel",d,i),e.addEventListener("lostpointercapture",d,i),e.addEventListener("pointerleave",()=>e.removeAttribute("data-inspectable"),i);const c=t.querySelector("span");let f=-1;const u=p=>{const g=t.getBoundingClientRect(),v=g.width*.32;this.joystick.set((p.clientX-g.left-g.width/2)/v,(p.clientY-g.top-g.height/2)/v),this.joystick.lengthSq()>1&&this.joystick.normalize(),c.style.transform=`translate(${this.joystick.x*v}px, ${this.joystick.y*v}px)`,r()};t.addEventListener("pointerdown",p=>{f!==-1||!a.active()||(p.preventDefault(),f=p.pointerId,t.setPointerCapture(f),u(p))},i),t.addEventListener("pointermove",p=>{p.pointerId===f&&a.active()&&u(p)},i);const m=p=>{f===p.pointerId&&(f=-1,this.joystick.set(0,0),c.style.removeProperty("transform"),r())};t.addEventListener("pointerup",m,i),t.addEventListener("pointercancel",m,i),t.addEventListener("lostpointercapture",m,i)}axes=new ee;held=new Set;joystick=new ee;events=new AbortController;pacePointer=null;get turn(){return Number(this.held.has("KeyE"))-Number(this.held.has("KeyQ"))}get walkHeld(){return this.pacePointer!==null||this.held.has("ShiftLeft")||this.held.has("ShiftRight")}clear(){this.held.clear(),this.joystick.set(0,0),this.axes.set(0,0),this.stick.querySelector("span").style.removeProperty("transform");const e=this.pacePointer;this.pacePointer=null,this.paceButton.removeAttribute("data-held"),e!==null&&this.paceButton.hasPointerCapture(e)&&this.paceButton.releasePointerCapture(e)}dispose(){this.events.abort()}}function ci(s){const e=new Set,t=new Set,o=new Set;s.traverse(a=>{if("geometry"in a&&a.geometry instanceof te&&e.add(a.geometry),a instanceof E&&"instanceMatrix"in a&&"dispose"in a&&typeof a.dispose=="function"&&a.dispose(),!("material"in a))return;const i=Array.isArray(a.material)?a.material:[a.material];for(const n of i)if(n instanceof Js){t.add(n);for(const r of Object.values(n))r instanceof Do&&o.add(r);if(n instanceof ae)for(const r of Object.values(n.uniforms))r.value instanceof Do&&o.add(r.value)}});for(const a of o)a.dispose();for(const a of e)a.dispose();for(const a of t)a.dispose();s.clear()}const So=3.5,fi=So*1.6,Pe=.9,di=[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[-1,1],[1,-1],[1,1]];function jo(s,e,t,o){if(s.clearPath(e,t,...o))return[o];const a=(c,f)=>{const u=Math.round(c/Pe),m=Math.round(f/Pe);let p=null,g=1/0;for(let v=-2;v<=2;v++)for(let w=-2;w<=2;w++){const b=u+v,S=m+w,P=b*Pe,T=S*Pe,M=Math.hypot(P-c,T-f);M<g&&s.canStand(P,T,.025)&&s.clearPath(c,f,P,T)&&(p=[b,S],g=M)}return p},i=a(e,t),n=a(...o);if(!i||!n)return[];const r=(c,f)=>Math.hypot(n[0]-c,n[1]-f),l={x:i[0],z:i[1],cost:0,estimate:r(...i),last:null,checked:!1},h=[l],d=new Map([[i.join(","),l]]);for(;h.length;){let c=0;for(let u=1;u<h.length;u++)h[u].estimate<h[c].estimate&&(c=u);const f=h.splice(c,1)[0];if(f.x===n[0]&&f.z===n[1]){const u=[o];for(let g=f;g;g=g.last)u.push([g.x*Pe,g.z*Pe]);u.reverse();const m=[];let p=[e,t];for(let g=0;g<u.length;g++){for(;g+1<u.length&&s.clearPath(...p,...u[g+1]);)g++;p=u[g],m.push(p)}return m}f.checked=!0;for(const[u,m]of di){const p=f.x+u,g=f.z+m,v=`${p},${g}`,w=d.get(v),b=f.cost+Math.hypot(u,m);if(w&&(w.checked||b>=w.cost)||!s.clearPath(f.x*Pe,f.z*Pe,p*Pe,g*Pe))continue;const S=b+r(p,g);if(w)Object.assign(w,{cost:b,estimate:S,last:f});else{const P={x:p,z:g,cost:b,estimate:S,last:f,checked:!1};d.set(v,P),h.push(P)}}}return[]}class hi{constructor(e){this.land=e,this.reset()}position=new y;velocity=new ee;heading=Math.PI;falling=!1;gravity=0;path=[];brisk=!1;goal=null;replans=0;lastRange=1/0;obstruction=0;desired=new ee;get walkingRoute(){return this.path.length>0}get moving(){return this.velocity.lengthSq()>0}reset(){const[e,t]=hn;this.position.set(e,k(e,t),t),this.velocity.set(0,0),this.heading=Math.PI,this.falling=!1,this.gravity=0,this.cancel()}cancel(){this.path.length=0,this.lastRange=1/0,this.obstruction=0}guide(e,t=!1){this.cancel(),this.brisk=t,this.goal=e,this.replans=0;const{x:o,z:a}=this.position;return this.falling||(this.path=jo(this.land,o,a,e)),this.walkingRoute}update(e,t,o,a){if(t.lengthSq()>.001){this.cancel();const u=Math.cos(o),m=Math.sin(o);this.desired.set(t.x*u+t.y*m,-t.x*m+t.y*u)}else if(this.path.length){const[u,m]=this.path[0];this.desired.set(u-this.position.x,m-this.position.z);const p=this.desired.length();if(p<.32)this.path.shift(),this.lastRange=1/0,this.obstruction=0;else if(this.obstruction=p+.005<this.lastRange?0:this.obstruction+e,this.lastRange=p,this.obstruction>.45&&this.goal&&this.replans<3){this.replans++,this.obstruction=0,this.lastRange=1/0;const g=jo(this.land,this.position.x,this.position.z,this.goal);g.length&&(this.path=g)}else this.obstruction>1.35&&this.cancel();this.desired.multiplyScalar(1/Math.max(1,p)),this.path.length||this.desired.set(0,0)}else this.desired.set(0,0);const i=this.walkingRoute&&!this.brisk||a?So:fi;if(this.desired.multiplyScalar(i),this.falling)return this.gravity-=14.3*e,this.position.y+=this.gravity*e,this.position.x+=this.velocity.x*e,this.position.z+=this.velocity.y*e,this.position.y<-7.7?(this.reset(),!0):!1;const n=this.desired.lengthSq()>.04?12.4:15.1;this.velocity.lerp(this.desired,1-Math.exp(-n*e)),this.velocity.lengthSq()<.001&&this.velocity.set(0,0);const r=this.position.x,l=this.position.z,h=r+this.velocity.x*e,d=l+this.velocity.y*e;this.canMove(h,d)?(this.position.x=h,this.position.z=d):(this.canMove(h,l)&&(this.position.x=h),this.canMove(this.position.x,d)&&(this.position.z=d));const c=this.position.x-r,f=this.position.z-l;if(Math.abs(c)+Math.abs(f)>4e-4){const u=Math.atan2(c,f),m=Math.atan2(Math.sin(u-this.heading),Math.cos(u-this.heading));this.heading+=m*(1-Math.exp(-e*14))}else this.desired.lengthSq()>.04&&this.velocity.multiplyScalar(.55);return ye(this.position.x,this.position.z)>1.003?(this.falling=!0,this.cancel()):this.position.y=k(this.position.x,this.position.z),!1}canMove(e,t){if(ye(e,t)>.975)return!1;const o=k(e,t);return o>ve-.19&&o-this.position.y<.27&&!this.land.solid(e,t,ns,o+.04,o+1.57)}}const qt={rings:96,sides:24,length:96},ui=1.15,uo=11/qt.length,we={jade:"#597d68",dark:"#334e47",belly:"#deca9f",mane:"#b45a30",maneLight:"#e88b40",horn:"#eee0bc",eye:"#ecb84c"};function Xo(s){const e=Math.min(1,Math.max(0,s/uo));return Math.max(.035,1.9*Math.pow(1-Math.min(1,s),.72)*(1+.12*Math.sin(s*Math.PI))*(.72+.28*e*e*(3-2*e)))}function pi(){const{rings:s,sides:e}=qt,t=(s+1)*(e+1),o=new te,a=new Float32Array(t*3),i=new Float32Array(t*2),n=[],r=new D(we.jade),l=new D(we.belly),h=new D(we.dark),d=new D;for(let c=0;c<=s;c++)for(let f=0;f<=e;f++){const u=c*(e+1)+f,m=-Math.cos(f/e*Math.PI*2);if(d.copy(r).lerp(h,Math.max(0,m)*.24).lerp(l,Math.max(0,Math.min(1,(m-.06)*5))),d.toArray(a,u*3),i[u*2]=f/e,i[u*2+1]=c/s,c<s&&f<e){const p=u+e+1;n.push(u,u+1,p,u+1,p+1,p)}}return o.setAttribute("position",new O(new Float32Array(t*3),3)),o.setAttribute("normal",new O(new Float32Array(t*3),3)),o.setAttribute("color",new O(a,3)),o.setAttribute("uv",new O(i,2)),o.setIndex(n),o}function Ms(s,e=24){const t=new te,o=[],a=[],i=[];s.forEach(([n,r,l,h],d)=>{for(let c=0;c<=e;c++){const f=c/e*Math.PI*2,u=Math.sin(f),m=Math.cos(f);if(o.push(Math.sign(u)*Math.pow(Math.abs(u),.82)*r,h+Math.sign(m)*Math.pow(Math.abs(m),.88)*l,n),a.push(c/e,d/(s.length-1)),d<s.length-1&&c<e){const p=d*(e+1)+c,g=p+e+1;i.push(p,g,p+1,p+1,g,g+1)}}});for(const n of[0,s.length-1]){const r=o.length/3,l=s[n];o.push(0,l[3],l[0]),a.push(.5,n===0?0:1);for(let h=0;h<e;h++){const d=n*(e+1)+h;n===0?i.push(r,d,d+1):i.push(r,d+1,d)}}return t.setAttribute("position",new O(o,3)),t.setAttribute("uv",new O(a,2)),t.setIndex(i),t.computeVertexNormals(),t}const Mt=[[-1.85,.06,.1,.45],[-1.45,1.3,1.03,.5],[-.5,1.85,1.25,.57],[.55,2.12,1.32,.59],[1.45,2.01,1.18,.5],[2.15,1.72,.92,.34],[2.95,1.36,.67,.18],[3.8,1.12,.52,.08],[4.6,.96,.42,.035],[5.18,.91,.37,.02],[5.48,.99,.36,.03],[5.67,.77,.3,.03],[5.8,.015,.025,.03]],mi=[[-.65,.03,.03,.03],[0,.98,.17,-.06],[1,1.05,.18,-.04],[2.2,.92,.16,-.04],[3.25,.84,.15,-.12],[3.9,.7,.12,-.15],[4.2,.33,.08,-.14],[4.28,.015,.015,-.12]];function Ss(s){const e=Math.max(0,Math.min(1,(s-2.5)/1.5)),t=e*e*(3-2*e);return[.82-t*.08,.88-t*.26]}function po(s){const e=Mt,t=(o,a)=>{const i=l=>(e[l+1][a]-e[l][a])/(e[l+1][0]-e[l][0]);if(o===0)return i(0);if(o===e.length-1)return i(o-1);const n=i(o-1),r=i(o);return n*r<=0?0:2*n*r/(n+r)};for(let o=1;o<e.length;o++){if(s>e[o][0])continue;const a=Math.max(0,(s-e[o-1][0])/(e[o][0]-e[o-1][0])),i=e[o-1],n=e[o],r=n[0]-i[0],l=h=>(2*a*a*a-3*a*a+1)*i[h]+(a*a*a-2*a*a+a)*r*t(o-1,h)+(-2*a*a*a+3*a*a)*n[h]+(a*a*a-a*a)*r*t(o,h);return[s,l(1),l(2),l(3)]}return e[e.length-1]}function gi(s,e,t){const o=Math.max(0,Math.min(1,(t-5.12)/.4)),a=o*o*(3-2*o),i=(l,h,d,c)=>Math.exp(-Math.pow((Math.abs(s)-l)/d,2)-Math.pow((e-h)/c,2)),n=a*(i(.67,.12,.25,.2)*.11+i(.34,-.18,.28,.16)*.025+i(0,.26,.24,.2)*.035-i(.54,.16,.15,.07)*.105-i(0,-.12,.075,.18)*.045-i(.86,-.02,.065,.18)*.028);if(n<=0)return n;const r=Math.max(0,5.8-t);return r>1e-5?r*(1-Math.exp(-n/r)):0}function vi(){const s=[];Mt.slice(1).forEach((a,i)=>{const n=Mt[i][0],r=a[0]>=3.5?12:6;for(let l=0;l<r;l++)s.push(po(n+(a[0]-n)*l/r))}),s.push(Mt[Mt.length-1]);const e=Ms(s,80),t=e.getAttribute("position"),o=e.getAttribute("uv");for(let a=0;a<t.count;a++){const i=t.getZ(a),[,n,r,l]=po(i),[h,d]=Ss(i),c=o.getX(a)*Math.PI*2,f=Math.sign(Math.sin(c))*Math.pow(Math.abs(Math.sin(c)),h)*n,u=l+Math.sign(Math.cos(c))*Math.pow(Math.abs(Math.cos(c)),d)*r;if(a>=s.length*81)continue;o.setY(a,(i+1.85)/7.65),t.setX(a,f);const m=Math.max(0,Math.min(1,(u-l)/r)),p=Math.max(0,Math.min(1,(i+.7)/1.2))*Math.max(0,Math.min(1,(3.6-i)/1.2));t.setY(a,u+Math.exp(-f*f*3.5)*m*m*p*.11),t.setZ(a,i+gi(f,u,i))}return e.computeVertexNormals(),e}function zs(s,e){const[,t,o,a]=po(e),[i,n]=Ss(e),r=Math.pow(Math.min(1,Math.abs((s-a)/o)),1/n);return t*Math.pow(Math.sqrt(Math.max(0,1-r*r)),i)}const wi={z:1.85,y:.76,length:.62,height:.31,tilt:-.24};function zo(s,e,t,o=0){const a=wi,i=a.z+s*a.length,n=a.y+a.tilt*s+e*(e>0?.86-s*.24:.82*(1-s*.16))*Math.pow(Math.max(0,1-s*s),.75)*a.height;return t.set(zs(n,i)+.065+.075*(1-s*s)*(1-e*e)+o,n,i)}function xi(){const s=[],e=[],t=[],o=new y,a=32,i=16;for(let r=0;r<=a;r++)for(let l=0;l<=i;l++)if(zo(r/a*2-1,l/i*2-1,o),s.push(o.x,o.y,o.z),e.push(r/a,l/i),r<a&&l<i){const h=r*(i+1)+l,d=h+i+1;t.push(h,h+1,d,h+1,d+1,d)}const n=new te;return n.setAttribute("position",new O(s,3)),n.setAttribute("uv",new O(e,2)),n.setIndex(t),n.computeVertexNormals(),n}function yi(){const s=[],e=[],t=new y,o=32,a=6;for(let n=0;n<=o;n++)for(let r=0;r<=a;r++){const l=n/o*2.8-1.75,h=r/a,d=Math.pow(Math.sin(n/o*Math.PI),.6);zo(l,1,t);const c=t.x;if(t.y+=Math.max(0,-l-.45)*.27+h*.23*d*(.9-l*.24),t.z-=h*.16*d,t.x=Math.max(c-.14*h,zs(t.y,t.z)+.025)+Math.sin(h*Math.PI)*.09*d,s.push(t.x,t.y,t.z),n<o&&r<a){const f=n*(a+1)+r,u=f+a+1;e.push(f,f+1,u,f+1,u+1,u)}}const i=new te;return i.setAttribute("position",new O(s,3)),i.setIndex(e),i.computeVertexNormals(),i}function bi(s,e){const t=Math.max(0,Math.min(1,e))*(s.length-1),o=Math.min(s.length-2,Math.floor(t)),a=t-o;return s[o]*(1-a)+s[o+1]*a}function Ne(s,e,t=22,o=8,a){const i=new en(s.map(c=>new y(...c))),n=i.computeFrenetFrames(t,!1),r=[],l=[],h=[];for(let c=0;c<=t;c++){const f=c/t,u=i.getPointAt(f),m=a?e*bi(a,f):e*Math.pow(1-f,.72)+.008;for(let p=0;p<=o;p++){l.push(p/o,c/t);const g=p/o*Math.PI*2,v=n.normals[c],w=n.binormals[c];if(r.push(u.x+m*(v.x*Math.cos(g)+w.x*Math.sin(g)),u.y+m*(v.y*Math.cos(g)+w.y*Math.sin(g)),u.z+m*(v.z*Math.cos(g)+w.z*Math.sin(g))),c<t&&p<o){const b=c*(o+1)+p,S=b+o+1;h.push(b,S,b+1,b+1,S,S+1)}}}const d=new te;return d.setAttribute("position",new O(r,3)),d.setAttribute("uv",new O(l,2)),d.setIndex(h),d.computeVertexNormals(),d}function ao(s,e,t){const o=e.clone().sub(s),a=new y().crossVectors(o,new y(0,0,1)).normalize();a.lengthSq()<.01&&a.set(1,0,0);const i=new y().crossVectors(a,o).normalize(),n=[];for(let f=0;f<=10;f++){const u=f/10,m=s.clone().addScaledVector(o,u).addScaledVector(i,Math.sin(u*Math.PI)*t*.42),p=t*(.16*(1-u)+Math.pow(Math.sin(u*Math.PI),.75)*Math.pow(1-u,.35));n.push([-1,0,1,0].map((g,v)=>m.clone().addScaledVector(a,g*p*(g<0&&f===6?.67:g>0&&f===8?.48:1)).addScaledVector(i,v===1?p*.1:v===3?-p*.025:0)))}const r=[],l=[],h=[],d=[new D(we.maneLight),new D(we.mane),new D("#853f27"),new D(we.mane)];for(let f=0;f<4;f++){const u=r.length/3;for(let m=0;m<n.length;m++)for(const p of[f,(f+1)%4]){const g=n[m][p];if(r.push(g.x,g.y,g.z),d[f].toArray(l,l.length),m<n.length-1&&p===f){const v=u+m*2;h.push(v,v+1,v+2,v+1,v+3,v+2)}}}const c=new te;return c.setAttribute("position",new O(r,3)),c.setAttribute("color",new O(l,3)),c.setIndex(h),c.computeVertexNormals(),c}const yt=.15;function Mi(){const s=[];for(const a of[-1,1])for(let i=0;i<2;i++)for(let n=0;n<(i?7:9);n++){const r=(i?-.64:-.74)+n*(i?.33:.29),l=(i?1.36:1.72)+n%3*.13;s.push(ao(new y(a*(1.22+Math.cos(r)*.8),.36+Math.sin(r)*1.34,i?.15:-.85),new y(a*(1.25+Math.cos(r)*l),.45+Math.sin(r)*(i?1.8:2.3),(i?-1.55:-2.7)-n%3*.27),i?.3+n%2*.04:.42+n%3*.035))}for(let a=0;a<3;a++)s.push(ao(new y(0,1.8,-.3-a*.7),new y(0,2.8+a%2*.4,-2.3-a*.6),.6));const e=[];for(let a=0;a<9;a++){const i=(a/8-.5)*1.5,n=3.4-Math.abs(a-4)*.42;e.push(ao(new y(Math.sin(i)*.05,0,.25),new y(Math.sin(i)*n*.55,.25-Math.abs(i)*.35,-n),.34-Math.abs(a-4)*.03))}const t=[-1,1].map(a=>Ne(Array.from({length:25},(i,n)=>zo(n/12-1,a,new y,.012).toArray()),a>0?.035:.04,28,6,[.1,1,1,.1])),o={body:pi(),head:vi(),jaw:Ms(mi),eye:xi(),brow:yi(),lids:bt(t),mane:bt(s),tail:bt(e),horn:bt([Ne([[1.42,1.5,-.7],[1.74,2.7,-1.13],[1.97,3.8,-1.62],[1.75,4.45,-2.5]],.27,28,12),Ne([[1.74,2.7,-1.13],[2.35,3.05,-1.48],[2.72,3.66,-2.02]],.15,24,10),Ne([[1.91,3.63,-1.52],[2.35,3.85,-1.91],[2.51,4.2,-2.45]],.105,22,10)]),whisker:Ne([[1,-.24,5.12],[2.6,-.4,5.3],[4.5,.05,4.3],[4.8,.82,2.2],[4.3,1.38,.55]],.03,36,6),arm:Ne([[0,0,0],[.85,-.55,-.72],[1.25,-1.35,-.4],[1.02,-2.25,.6]],.6,22,12,[1,.98,.65,.6]),finger:Ne([[0,0,0],[0,-.12,.24],[0,-.38,.45],[0,-.56,.39]],.17,12,8,[1,.95,.7,.5]),spike:new go(.32,1.1,5)};for(const a of[...s,...e,...t])a.dispose();return o}function Si(s,e,t){const o=Mi(),a=new ge({color:we.jade,roughness:.5,emissive:"#2f8a6a",emissiveIntensity:.7}),i={body:new ge({vertexColors:!0,roughness:.48,emissive:"#2f8a6a",emissiveIntensity:.6}),mane:new ge({vertexColors:!0,roughness:.6,emissive:we.maneLight,emissiveIntensity:.35,side:ct}),horn:new ge({color:we.horn,roughness:.45}),belly:new ge({color:we.belly,roughness:.6}),dark:new ge({color:we.dark,roughness:.7}),eye:new J({color:new D(we.eye).multiplyScalar(2.2),toneMapped:!1})},n=new j;n.name="Pocket Orbit dragon",n.scale.setScalar(yt),n.position.set(t[0],k(t[0],t[1]),t[1]),s.add(n);const r=new E(o.body,i.body);r.frustumCulled=!1,r.castShadow=!0,n.add(r);const l=new j;l.scale.setScalar(ui),n.add(l);const h=new E(o.head,a);h.castShadow=!0,l.add(h,new E(o.mane,i.mane));const d=new j;d.position.set(0,-.26,1.4),d.scale.set(.9,1,1),d.add(new E(o.jaw,i.belly)),l.add(d);for(const C of[-1,1]){const R=new j;R.scale.set(C,1,1),R.add(new E(o.eye,i.eye),new E(o.brow,i.dark),new E(o.lids,i.dark),new E(o.horn,i.horn),new E(o.whisker,i.horn)),l.add(R)}const c=[-1,1].map(C=>{const R=new j,U=new j;U.position.set(C*1.48,-.45,0),U.scale.set(C,1,1),U.add(new E(o.arm,a));for(const L of[-.28,0,.28]){const F=new E(o.finger,a);F.position.set(1.02+L,-2.39,1.02),F.rotation.y=L*.7,U.add(F)}return R.add(U),n.add(R),{mount:R,limb:U,side:C}}),f=Array.from({length:22},()=>{const C=new E(o.spike,i.mane);return n.add(C),C}),u=new E(o.tail,i.mane);u.scale.setScalar(2.3),n.add(u);const m=10.5/yt,p=.16,g=7/yt,v=new y,w=new y,b=new y,S=new y,P=new y,T=new y(0,1,0),M=new Lt;let z=0;const A=(C,R)=>{const U=z*p-C/m,L=m*(1+.14*Math.sin(U*2+1));return R.set(Math.cos(U)*L,g+Math.sin(U*3)*1.6/yt+Math.sin(U*1.3)*.8/yt,Math.sin(U)*L)},G=C=>{const R=C*qt.length;A(R,v),A(R+.35,w),b.subVectors(v,w).normalize(),S.crossVectors(T,b).normalize(),P.crossVectors(b,S).normalize(),v.addScaledVector(S,Math.sin(z*1.15-C*8.5)*(.15+C*1.5)).addScaledVector(P,Math.sin(z*.8-C*6)*(.1+C*.7)),M.makeBasis(S,P,b)},$=o.body.getAttribute("position"),W=o.body.getAttribute("normal"),{rings:I,sides:X}=qt;return()=>{z=e.value;for(let C=0;C<=I;C++){const R=C/I,U=Xo(R);G(R);for(let L=0;L<=X;L++){const F=L/X*Math.PI*2,Y=Math.sin(F),ce=Math.cos(F),Se=S.x*Y+P.x*ce,ze=S.y*Y+P.y*ce,Xe=S.z*Y+P.z*ce,ht=C*(X+1)+L;$.setXYZ(ht,v.x+Se*U,v.y+ze*U*.92,v.z+Xe*U),W.setXYZ(ht,Se,ze,Xe)}}$.needsUpdate=!0,W.needsUpdate=!0,G(0),l.position.copy(v),l.quaternion.setFromRotationMatrix(M),d.rotation.x=.08+Math.max(0,Math.sin(z*.7))*.2,G(uo);for(const C of c){C.mount.position.copy(v),C.mount.quaternion.setFromRotationMatrix(M);const R=Math.sin(z*.85-uo*7);C.limb.rotation.x=.05+R*.09,C.limb.rotation.z=C.side*(.1+R*.05)}f.forEach((C,R)=>{const U=(R+1)/(f.length+3),L=Xo(U);G(U),C.position.copy(v).addScaledVector(P,L*.9),C.quaternion.setFromRotationMatrix(M),C.rotateX(-.5),C.scale.setScalar(Math.max(.25,L/1.9)*1.6)}),G(.985),u.position.copy(v),u.quaternion.setFromRotationMatrix(M),u.rotateY(Math.sin(z*1.9)*.22)}}function zi(){const s=document.createElement("canvas");s.width=s.height=128;const e=s.getContext("2d");for(let t=0;t<9;t++){const o=30+Math.random()*68,a=34+Math.random()*60,i=22+Math.random()*26,n=e.createRadialGradient(o,a,0,o,a,i);n.addColorStop(0,"rgba(255,255,255,.55)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,128,128)}return new Re(s)}function Yo(s,e,t){let o=[s.clone(),e.clone()],a=s.distanceTo(e)*t;for(let i=0;i<6;i++){const n=[o[0]];for(let r=1;r<o.length;r++){const l=o[r-1],h=o[r],d=l.clone().lerp(h,.5);d.x+=(Math.random()-.5)*a,d.z+=(Math.random()-.5)*a,d.y+=(Math.random()-.5)*a*.3,n.push(d,h)}o=n,a*=.55}return o}function Ft(s,e,t){const o=[],a=[],i=new y,n=new y,r=new y;s.forEach((h,d)=>{r.subVectors(s[Math.min(s.length-1,d+1)],s[Math.max(0,d-1)]).normalize(),n.subVectors(t,h).normalize(),i.crossVectors(r,n).normalize();const c=e*(1-d/s.length*.6);if(o.push(h.x-i.x*c,h.y-i.y*c,h.z-i.z*c,h.x+i.x*c,h.y+i.y*c,h.z+i.z*c),d<s.length-1){const f=d*2;a.push(f,f+1,f+2,f+1,f+3,f+2)}});const l=new te;return l.setAttribute("position",new O(o,3)),l.setIndex(a),l}function Ti(s,e){const t=e[0]-9,o=e[1]-3.5,a=k(e[0],e[1]),i=a+6.5,n=new j;n.name="Dream Ocean thunderhead",s.add(n);const r=zi(),l=Array.from({length:14},(b,S)=>{const P=new rt({map:r,color:"#2b2446",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),T=new Ve(P),M=S/14*Math.PI*2,z=3+S%3*3.2;return T.position.set(t+Math.cos(M)*z,i+S%4*1.1,o+Math.sin(M)*z*1.3),T.scale.setScalar(11+S%5*2.4),n.add(T),{sprite:T,material:P,drift:Math.random()*6.28}}),h=new J({color:new D("#b9a2ff").multiplyScalar(1.6),transparent:!0,opacity:0,blending:Me,depthWrite:!1,toneMapped:!1}),d=new J({color:new D("#f4efff").multiplyScalar(3.2),transparent:!0,opacity:0,blending:Me,depthWrite:!1,toneMapped:!1}),c=new j;s.add(c);const f=new es("#c8b6ff",0,34,1.4);f.position.set(t,a+6,o),s.add(f);const u=new D("#c9b8ff"),m=new D("#2b2446");let p=1.5,g=99,v=0;function w(b){for(const I of[...c.children])I.geometry.dispose();c.clear();const S=Math.random()<.35,P=Math.random()*Math.PI*2,T=S?3+Math.random()*4:2+Math.random()*7,M=(S?e[0]:t)+Math.cos(P)*T,z=(S?e[1]:o)+Math.sin(P)*T,A=new y(M,Math.max(Fe,k(M,z)),z),G=new y(t+(Math.random()-.5)*8,i,o+(Math.random()-.5)*6),$=Yo(G,A,.28),W=b.position;c.add(new E(Ft($,.55,W),h),new E(Ft($,.09,W),d));for(let I=0;I<3;I++){const X=$[4+Math.floor(Math.random()*($.length*.55))],C=X.clone().add(new y((Math.random()-.5)*7,-3-Math.random()*5,(Math.random()-.5)*7)),R=Yo(X,C,.35);c.add(new E(Ft(R,.3,W),h),new E(Ft(R,.05,W),d))}f.position.copy(A).add(new y(0,3,0)),g=0}return{update(b,S,P,T){v+=(S-v)*Math.min(1,b*2);for(const A of l)A.material.opacity=v*.92,A.sprite.position.x+=Math.sin(g*.2+A.drift)*b*.1;n.visible=v>.01,!T&&v>.25&&(p-=b,p<=0&&(w(P),p=2.6+Math.random()*3.8)),g+=b;const M=g<.12?1:g<.42?.25:g<.52?.85:Math.max(0,1-(g-.52)/.35),z=T?0:M*v;h.opacity=z,d.opacity=z,c.visible=z>.01,f.intensity=z*90;for(const A of l)A.material.color.copy(m).lerp(u,z*.8);return z}}}function Ue(s,e,t,o,a){const[i,n]=me[s].landmark,r=Math.cos(e),l=Math.sin(e);return new y(i+t*r+a*l,k(i,n)+o,n-t*l+a*r)}function $o(s,e,t,o,a,i){const n=he(o),r=[],l=[],h=[];for(let f=0;f<t;f++){const[u,m]=a(n);r.push(u.x,u.y,u.z),l.push(m.x,m.y,m.z),h.push(n())}const d=new te;d.setAttribute("position",new O(r,3)),d.setAttribute("velocity",new O(l,3)),d.setAttribute("phase",new O(h,1));const c=new Xt(d,new ae({uniforms:{clock:e,life:{value:i.life}},transparent:!0,depthWrite:!1,toneMapped:!1,blending:Me,defines:i.rim?{BUBBLE:""}:{},vertexShader:`
      uniform float clock;
      uniform float life;
      attribute vec3 velocity;
      attribute float phase;
      varying float fade;
      void main() {
        float age = fract(clock / life + phase);
        vec3 p = position + velocity * age * life;
        p.x += sin(age * 9.0 + phase * 31.0) * .12;
        p.z += cos(age * 7.0 + phase * 17.0) * .12;
        vec4 view = modelViewMatrix * vec4(p, 1.0);
        fade = smoothstep(0.0, .15, age) * (1.0 - smoothstep(.65, 1.0, age));
        gl_PointSize = clamp(${i.size.toFixed(1)} * (.7 + phase * .6) / max(1.0, -view.z), 1.0, 26.0);
        gl_Position = projectionMatrix * view;
      }
    `,fragmentShader:`
      varying float fade;
      void main() {
        float r = length(gl_PointCoord - .5) * 2.0;
        if (r > 1.0) discard;
        #ifdef BUBBLE
        // A soap-film ring with a small highlight.
        float ring = smoothstep(.62, .88, r) * (1.0 - smoothstep(.9, 1.0, r));
        float shine = exp(-pow(length(gl_PointCoord - vec2(.36, .32)) * 9.0, 2.0));
        vec3 film = mix(vec3(.55, .85, 1.0), vec3(1.0, .7, .95), gl_PointCoord.y);
        gl_FragColor = vec4(film * (ring * .9 + shine * .8 + .05) * fade, 1.0);
        #else
        float puff = exp(-r * r * 2.6);
        gl_FragColor = vec4(vec3(.62, .66, .74) * puff * .32 * fade, 1.0);
        #endif
        #include <colorspace_fragment>
      }
    `}));c.frustumCulled=!1,s.add(c)}const Ci=["水","火","山","人","日","月","好","学","中","爱","龙","大"];function Pi(s){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d");t.font='700 92px "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", sans-serif',t.textAlign="center",t.textBaseline="middle",t.shadowColor="rgba(255, 170, 80, .9)",t.shadowBlur=14,t.fillStyle="#ffe2a8",t.fillText(s,64,68);const o=new Re(e);return o.colorSpace=qe,o}function _i(s,e){$o(s,e,26,3301,r=>[Ue("dream-ocean",.29,(r()-.5)*2.6,.7+r()*3.2,.3),new y(0,.18+r()*.2,0).add(Ue("dream-ocean",.29,(r()-.5)*.3,0,.35+r()*.3).sub(Ue("dream-ocean",.29,0,0,0)))],{size:120,life:7,rim:!0}),$o(s,e,18,7717,r=>{const l=r()<.5?-1:1;return[Ue("pocket-orbit",.15,l*(1.3+r()*.4),.35,(r()-.5)*1.2),new y(l*.12,.3+r()*.25,(r()-.5)*.1)]},{size:900,life:4.5,rim:!1});const t=[-1.95,1.95].map(r=>Ue("hanzizap",-.17,r,2.3,2.45)),o=Ue("hanzizap",-.17,0,0,1).sub(Ue("hanzizap",-.17,0,0,0)),a=Ci.map(Pi),i=he(9091),n=Array.from({length:8},(r,l)=>{const h=new Ve(new rt({map:a[l%a.length],transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0}));return h.scale.setScalar(.42),s.add(h),{sprite:h,from:t[l%2],phase:l/8,sway:i()*6.28,cycle:-1}});return()=>{const r=e.value;for(const l of n){const h=r/5.5+l.phase,d=Math.floor(h),c=h-d;d!==l.cycle&&(l.cycle=d,l.sprite.material.map=a[(d*5+Math.round(l.phase*8))%a.length]),l.sprite.position.set(l.from.x+Math.sin(c*3+l.sway)*.25+o.x*c*.7,l.from.y+.2+c*2.6,l.from.z+Math.cos(c*2+l.sway)*.15+o.z*c*.7),l.sprite.material.opacity=Math.min(1,c*5)*(1-c),l.sprite.scale.setScalar(.5+c*.2)}}}const Ts=1.22;function Qo(s){Jt.common.includes("NIGHT_ACES")||(Jt.common+=`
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
    `,Jt.tonemapping_fragment=`
      #if defined( TONE_MAPPING )
        gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
      #elif defined( NIGHT_ACES )
        gl_FragColor.rgb = nightAces( gl_FragColor.rgb );
      #endif
    `);const e=new Set;s.traverse(t=>{if(t instanceof E||t instanceof Xt||t instanceof Ve)for(const o of Array.isArray(t.material)?t.material:[t.material])e.has(o)||!o.toneMapped||o.defines?.NIGHT_ACES||(e.add(o),o.defines={...o.defines,NIGHT_ACES:Ts.toFixed(3)},o.needsUpdate=!0)})}function Ai(s){const e=new un,t={antialias:!e.light,alpha:!1,powerPreference:"default",stencil:!1},o=s.canvas.getContext("webgl2",t);if(!o)return null;const a=new tn({canvas:s.canvas,context:o,...t});a.toneMapping=Ko,a.toneMappingExposure=Ts,a.shadowMap.enabled=!0,a.shadowMap.type=on,a.shadowMap.autoUpdate=!1,a.shadowMap.needsUpdate=!0;const i=new sn;i.fog=new nn("#0b0e28",.0046);const n=new j;i.add(n),i.add(new an("#94a6ff","#43305a",1.55));const r=new Zt("#c7d4ff",2.05);r.position.set(-24,33,24),r.castShadow=!0,r.shadow.mapSize.setScalar(e.light?1024:2048),Object.assign(r.shadow.camera,{near:2,far:150,left:-32,right:32,top:31,bottom:-31}),r.shadow.camera.updateProjectionMatrix(),r.shadow.normalBias=.049,r.shadow.bias=-21e-5,r.shadow.radius=3,r.shadow.intensity=.79,i.add(r);const l=new Zt("#d58cff",1.35);l.position.set(12,14,-35),i.add(l);const h=new Zt("#5ce6d6",.55);h.position.set(-34,8,-12),i.add(h);const d=new Wn,c={value:0},f=Aa(So,pe);i.add(f.root,f.dust);const u=Un(n,c,e.light,new y(-24,33,24));Ma(n);let m=!1;const p=aa(n,d,c,()=>{m&&Qo(i),a.shadowMap.needsUpdate=!0,pe()}),g=da(n,d,pe);la(n,!e.light,c,d),oi(n,d,c,e.light);const v=Si(n,c,me["pocket-orbit"].landmark),w=Ti(n,me["dream-ocean"].landmark),b=_i(n,c);Hn(n);const S=new hi(d),P=new E(new rn(.28,.4,32),new J({color:"#ffd9a0",transparent:!0,opacity:0,blending:Me,depthWrite:!1,toneMapped:!1}));P.rotation.x=-Math.PI/2,P.visible=!1,i.add(P);let T=9;const M=new si(d);let z=null;e.light||(z=new xn(a,new Je(1,1,{type:et,samples:4})),z.addPass(new bn(i,M.camera)),z.addPass(new nt(new ee(1,1),.6,.4,.94)),z.addPass(new yn),a.toneMapping=ln,Qo(i),m=!0);const A=Object.values(me).map(N=>{const[K,V]=N.landmark,q=k(K,V),[se,Z,ie]=N.hit;return{...N,point:new y(K+(N.id==="hanzizap"?2.1:0),q+N.signHeight,V),box:new os(new y(K-se/2,q-.5,V-ie/2),new y(K+se/2,q+Z,V+ie/2))}}),G=[...A,...g],$=new y,W=new y,I=new y,X=new cn,C=new ee,R=new AbortController,U={signal:R.signal};let L="overview",F=null,Y=null,ce=!1,Se=!1,ze=!1,Xe=!0,ht=!1,Ye=!0,ut=0,pt=0,Ee=1,De=1,mt=0;const Qt=()=>!ce&&!Se&&!ze;function pe(){Qt()&&!document.hidden&&ut===0&&(ut=requestAnimationFrame(_s))}function Le(N,K){L!==N&&(L=N,mt=.72,s.mode(L),L==="overview"&&($e(),S.velocity.set(0,0),ue.clear())),K&&s.canvas.focus({preventScroll:!0}),pe()}function $e(){S.cancel(),Y&&(Y=null,s.walking(null))}function To(){$e(),S.reset(),M.recenter(),Ye=!0,s.status("Back at arrival."),Le("walk",!0)}function Cs(N,K){const V=s.canvas.getBoundingClientRect();C.set((N-V.left)/V.width*2-1,1-(K-V.top)/V.height*2),X.setFromCamera(C,M.camera);let q=0;for(let se=.5;se<160;se+=.35){if(X.ray.at(se,I),ye(I.x,I.z)<1&&I.y<=k(I.x,I.z)){let Z=q,ie=se;for(let Ie=0;Ie<12;Ie++){const Te=(Z+ie)/2;X.ray.at(Te,I),ye(I.x,I.z)<1&&I.y<=k(I.x,I.z)?ie=Te:Z=Te}return X.ray.at(ie,I)}q=se}return null}function Co(N,K){const V=s.canvas.getBoundingClientRect();C.set((N-V.left)/V.width*2-1,1-(K-V.top)/V.height*2),X.setFromCamera(C,M.camera);let q=1/0,se=null;for(const Z of G){if(!X.ray.intersectBox(Z.box,W))continue;const ie=W.distanceTo(X.ray.origin);ie<q&&(q=ie,se=Z.id)}if(!se)return null;for(let Z=1;Z<q;Z+=.9)if(X.ray.at(Z,I),ye(I.x,I.z)<.985&&I.y+.2<k(I.x,I.z))return null;return se}const ue=new li(s.canvas,s.stick,s.paceButton,{active:Qt,invalidate:pe,reset:To,hover:(N,K)=>s.canvas.toggleAttribute("data-inspectable",Co(N,K)!==null),pick:(N,K)=>{const V=Co(N,K);if(V){s.inspect(V);return}const q=Cs(N,K);q&&($e(),Le("walk",!0),S.guide([q.x,q.z],!0)&&(P.position.set(q.x,k(q.x,q.z)+.06,q.z),T=0),pe())},look:(N,K)=>{Le("walk",!0),M.turn(N,K),pe()},inspect:()=>{F&&s.inspect(F)}});function Kt(){const N=s.viewport.getBoundingClientRect();Ee=Math.max(1,N.width),De=Math.max(1,N.height),a.setPixelRatio(e.pixels(Ee,De)),a.setSize(Ee,De,!1),z&&(z.setPixelRatio(a.getPixelRatio()),z.setSize(Ee,De)),M.resize(Ee,De),Ye=!0,pe()}function Ps(){const N=L==="overview",K=Ee/De<.76,V=mt>.4;let q=null,se=3.04;for(const Z of A){const ie=Math.hypot(S.position.x-Z.approach[0],S.position.z-Z.approach[1]);!N&&!S.falling&&ie<se&&(se=ie,q=Z.id),$.copy(Z.point).project(M.camera);const Ie=($.x+1)*.5*Ee,Te=(1-$.y)*.5*De,kt=$.z>-1&&$.z<1&&Ie>49&&Ie<Ee-49&&Te>(K?82:105)&&Te<De-95,Qe=N?Z.id!=="observatory"&&Z.id!=="workshop":!V&&ie<29&&ie>3.9;s.sign(Z.id,kt&&Qe?{x:Ie,y:Te}:null)}F!==q&&(F=q,s.nearby(q))}function At(){cancelAnimationFrame(ut),ut=0,pt=0}function _s(N){if(ut=0,!Qt()||document.hidden)return;const K=pt?Math.max(0,(N-pt)/1e3):0,V=Math.min(K||1/60,.065),q=io.matches;if(pt=N,mt=Math.max(0,mt-V),(ue.axes.lengthSq()>.001||ue.turn)&&Le("walk",!1),ue.turn&&M.turn(ue.turn*V*230,0),L==="walk"){const Te=V>.033?2:1;let kt=!1;for(let Qe=0;Qe<Te;Qe++)if(S.update(V/Te,ue.axes,M.yaw,ue.walkHeld)){kt=!0;break}if(kt&&(M.recenter(),Ye=!0,s.status("You returned to arrival.")),Y&&!S.walkingRoute){const Qe=me[Y].name,_o=me[Y].approach,As=Math.hypot(S.position.x-_o[0],S.position.z-_o[1])<.85;s.status(As?`Arrived at ${Qe}.`:"Assisted walk ended."),Y=null,s.walking(null)}}q||(c.value+=V),!ht&&f.ready&&(ht=!0,!q&&L==="overview"&&!ce&&M.arrive()),p(),M.update(V,S.position,L==="walk",c.value,q,Ye),f.update(S.position,S.heading,V,M.camera,ue.walkHeld||!!Y,S.falling,Ye),Ye=!1,T+=V,P.visible=T<.9,P.visible&&(P.scale.setScalar(1+T*1.4),P.material.opacity=.9*(1-T/.9)),v(),b(),u();const[se,Z]=me["dream-ocean"].landmark,ie=Math.hypot(S.position.x-se,S.position.z-Z),Ie=L==="walk"?Math.min(1,Math.max(0,(18-ie)/10)):0;w.update(V,Ie,M.camera,q),z?z.render(V):a.render(i,M.camera),Xe&&f.ready&&(Xe=!1,s.ready(!0)),Ps(),!q&&e.measure(K)&&(e.plain&&z&&(z.dispose(),z=null),Kt()),!q||S.falling||S.walkingRoute||S.moving||ue.axes.lengthSq()>0||ue.turn||mt>0?pe():pt=0}const Po=new ResizeObserver(Kt);return Po.observe(s.viewport),Kt(),io.addEventListener("change",pe,U),document.addEventListener("visibilitychange",()=>{document.hidden?(ue.clear(),At()):pe()},U),s.canvas.addEventListener("webglcontextlost",N=>{N.preventDefault(),Se=!0,At(),$e(),ue.clear(),s.ready(!1)},U),s.canvas.addEventListener("webglcontextrestored",()=>{Se=!1,Xe=!0,a.shadowMap.needsUpdate=!0,pe()},U),{play:()=>Le("walk",!0),overview:()=>Le("overview",!1),pause(N){ce=N,ce?(ue.clear(),At()):pe()},walk(N){if($e(),Le("walk",!0),!S.guide(me[N].approach)){s.status("Walk from arrival or select another destination.");return}Y=N,s.walking(N),s.status(`Walking to ${me[N].name}.`)},stopWalking:$e,reset:To,dispose(){ze=!0,At(),R.abort(),Po.disconnect(),ue.dispose(),r.shadow.dispose(),z?.dispose(),ci(i),a.dispose()}}}const Di=Object.freeze(Object.defineProperty({__proto__:null,createIsland:Ai},Symbol.toStringTag,{value:"Module"}));export{ci as d,Di as i,hs as s,Ei as t};

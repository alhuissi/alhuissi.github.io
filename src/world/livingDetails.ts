import {
  AdditiveBlending, BufferGeometry, CanvasTexture, Float32BufferAttribute, Group, Points, ShaderMaterial, Sprite,
  SpriteMaterial, SRGBColorSpace, Vector3,
} from 'three';
import { destinations } from '../destinations';
import type { DestinationId } from '../destinations';
import type { WorldClock } from './atmosphere';
import { heightAt, randomFrom } from './land';

// Small signs of life at each project: dream bubbles drifting out of the Dream Ocean portal,
// vents breathing under the Pocket Orbit shuttle, and characters rising from HanziZap's lanterns.

/** A point in a landmark's own frame (as its builder places things), in world space. */
function local(id: DestinationId, yaw: number, x: number, y: number, z: number) {
  const [cx, cz] = destinations[id].landmark;
  const c = Math.cos(yaw);
  const s = Math.sin(yaw);
  return new Vector3(cx + x * c + z * s, heightAt(cx, cz) + y, cz - x * s + z * c);
}

/** Particles whose whole life (spawn, drift, fade) runs in the shader from the world clock. */
function drift(root: Group, clock: WorldClock, count: number, seed: number,
  spawn: (random: () => number) => [Vector3, Vector3], look: { size: number; life: number; rim: boolean }) {
  const random = randomFrom(seed);
  const origins: number[] = [];
  const velocities: number[] = [];
  const phases: number[] = [];
  for (let i = 0; i < count; i++) {
    const [origin, velocity] = spawn(random);
    origins.push(origin.x, origin.y, origin.z);
    velocities.push(velocity.x, velocity.y, velocity.z);
    phases.push(random());
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(origins, 3));
  geometry.setAttribute('velocity', new Float32BufferAttribute(velocities, 3));
  geometry.setAttribute('phase', new Float32BufferAttribute(phases, 1));
  const points = new Points(geometry, new ShaderMaterial({
    uniforms: { clock, life: { value: look.life } },
    transparent: true, depthWrite: false, toneMapped: false, blending: AdditiveBlending,
    defines: look.rim ? { BUBBLE: '' } : {},
    vertexShader: /* glsl */ `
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
        gl_PointSize = clamp(${look.size.toFixed(1)} * (.7 + phase * .6) / max(1.0, -view.z), 1.0, 26.0);
        gl_Position = projectionMatrix * view;
      }
    `,
    fragmentShader: /* glsl */ `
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
    `,
  }));
  points.frustumCulled = false;
  root.add(points);
}

const hanzi = ['水', '火', '山', '人', '日', '月', '好', '学', '中', '爱', '龙', '大'];

function glyph(character: string) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const context = canvas.getContext('2d')!;
  context.font = '700 92px "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", sans-serif';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.shadowColor = 'rgba(255, 170, 80, .9)';
  context.shadowBlur = 14;
  context.fillStyle = '#ffe2a8';
  context.fillText(character, 64, 68);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

export function buildLivingDetails(root: Group, clock: WorldClock) {
  // Dream bubbles float out of the gateway's opening toward the path.
  drift(root, clock, 26, 3301, (random) => [
    local('dream-ocean', .29, (random() - .5) * 2.6, .7 + random() * 3.2, .3),
    new Vector3(0, .18 + random() * .2, 0).add(local('dream-ocean', .29, (random() - .5) * .3, 0, .35 + random() * .3)
      .sub(local('dream-ocean', .29, 0, 0, 0))),
  ], { size: 120, life: 7, rim: true });

  // Vents under the shuttle breathe slow puffs of steam across the pad.
  drift(root, clock, 18, 7717, (random) => {
    const side = random() < .5 ? -1 : 1;
    return [
      local('pocket-orbit', .15, side * (1.3 + random() * .4), .35, (random() - .5) * 1.2),
      new Vector3(side * .12, .3 + random() * .25, (random() - .5) * .1),
    ];
  }, { size: 900, life: 4.5, rim: false });

  // Characters lift off the arcade's two lanterns and fade into the night.
  // Out in front of the eaves, so the roof never hides them.
  const lanterns = [-1.95, 1.95].map((px) => local('hanzizap', -.17, px, 2.3, 2.45));
  const outward = local('hanzizap', -.17, 0, 0, 1).sub(local('hanzizap', -.17, 0, 0, 0));
  const textures = hanzi.map(glyph);
  const random = randomFrom(9091);
  const rising = Array.from({ length: 8 }, (_, i) => {
    const sprite = new Sprite(new SpriteMaterial({
      map: textures[i % textures.length], transparent: true, depthWrite: false, toneMapped: false, opacity: 0,
    }));
    sprite.scale.setScalar(.42);
    root.add(sprite);
    return { sprite, from: lanterns[i % 2], phase: i / 8, sway: random() * 6.28, cycle: -1 };
  });

  return () => {
    const t = clock.value;
    for (const item of rising) {
      const progress = t / 5.5 + item.phase;
      const cycle = Math.floor(progress);
      const age = progress - cycle;
      if (cycle !== item.cycle) {
        // Each new rise shows a fresh character.
        item.cycle = cycle;
        item.sprite.material.map = textures[(cycle * 5 + Math.round(item.phase * 8)) % textures.length];
      }
      item.sprite.position.set(item.from.x + Math.sin(age * 3 + item.sway) * .25 + outward.x * age * .7,
        item.from.y + .2 + age * 2.6, item.from.z + Math.cos(age * 2 + item.sway) * .15 + outward.z * age * .7);
      item.sprite.material.opacity = Math.min(1, age * 5) * (1 - age);
      item.sprite.scale.setScalar(.5 + age * .2);
    }
  };
}

import { AdditiveBlending, Box3, Mesh, Sprite, SpriteMaterial, Vector3 } from 'three';
import type { Group, Material, Object3D } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { disposeScene } from '../runtime/resources';
import { softGlow } from './landmarks';

const shaderFields = ['vertexShader', 'fragmentShader'] as const;

type MaterialFinish = {
  depthWrite: boolean;
  toneMapped: boolean;
  look?: {
    key: string;
    patches: Record<(typeof shaderFields)[number], [string, string][]>;
    uniforms: Record<string, number>;
  };
};

function restoreMaterials(model: Group) {
  const restored = new Set<Material>();
  model.traverse((part) => {
    if (!(part instanceof Mesh)) return;
    const instance = part.userData.pocketOrbit;
    if (instance) {
      part.renderOrder = instance.renderOrder;
      part.castShadow = instance.castShadow;
      part.receiveShadow = instance.receiveShadow;
    }
    // glTF prefixes custom vertex attributes with an underscore.
    const paint = part.geometry.getAttribute('_apaint');
    if (paint) part.geometry.setAttribute('aPaint', paint);
    const materials: Material[] = Array.isArray(part.material) ? part.material : [part.material];
    for (const material of materials) {
      if (restored.has(material)) continue;
      restored.add(material);
      const finish = material.userData.pocketOrbit as MaterialFinish | undefined;
      if (!finish) continue;
      material.depthWrite = finish.depthWrite;
      material.toneMapped = finish.toneMapped;
      const look = finish.look;
      if (!look) continue;
      // The exported shader chunks preserve the game's coordinate-dependent livery and glass.
      material.onBeforeCompile = (shader) => {
        for (const field of shaderFields) {
          for (const [chunk, replacement] of look.patches[field]) {
            shader[field] = shader[field].replace(chunk, replacement);
          }
        }
        for (const [name, value] of Object.entries(look.uniforms)) shader.uniforms[name] = { value };
      };
      material.customProgramCacheKey = () => look.key;
    }
  });
}

// Navigation lights on the parked shuttle: red to port, green to starboard, a white strobe on top.
function beacons(model: Object3D, hull: Box3, scale: number) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const middle = hull.getCenter(new Vector3());
  const size = hull.getSize(new Vector3());
  // Just outside the hull's widest points, so the hull never hides them.
  const lights = [
    { color: 0xff4a3d, at: new Vector3(hull.min.x - size.x * .03, hull.min.y + size.y * .36, middle.z), offset: 0 },
    { color: 0x3dff8a, at: new Vector3(hull.max.x + size.x * .03, hull.min.y + size.y * .36, middle.z), offset: 0 },
    { color: 0xffffff, at: new Vector3(middle.x, hull.max.y + size.y * .03, middle.z), offset: .6 },
  ];
  for (const { color, at, offset } of lights) {
    const material = new SpriteMaterial({
      map: softGlow(), color, transparent: true, blending: AdditiveBlending, depthWrite: false, toneMapped: false,
    });
    const sprite = new Sprite(material);
    sprite.position.copy(at);
    sprite.scale.setScalar(.8 / scale);
    sprite.onBeforeRender = () => {
      const t = performance.now() / 1000 + offset;
      // A double blink every 1.6 seconds; steady when motion is reduced.
      const phase = t % 1.6;
      material.opacity = reduced.matches ? .75 : (phase < .14 || (phase > .3 && phase < .44)) ? 1 : .45;
    };
    model.add(sprite);
  }
}

export function addPocketOrbitShuttle(pad: Group, onReady: () => void) {
  const island = pad.parent;
  if (!island?.parent) return;
  new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).load('./island-media/pocket-orbit-shuttle.glb', ({ scene: model }) => {
    if (!island.parent) {
      disposeScene(model);
      return;
    }
    restoreMaterials(model);
    model.name = 'Pocket Orbit household shuttle';
    const hull = new Box3().setFromObject(model, true);
    model.rotation.y = -.69;
    const bounds = new Box3().setFromObject(model, true);
    const center = bounds.getCenter(new Vector3());
    const size = bounds.getSize(new Vector3());
    const scale = 4.61 / Math.max(size.x, size.z);
    model.scale.setScalar(scale);
    model.position.set(-center.x * scale, .267 - bounds.min.y * scale, -center.z * scale);
    beacons(model, hull, scale);
    pad.add(model);
    onReady();
  });
}

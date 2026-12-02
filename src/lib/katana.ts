import * as THREE from "three";

// A katana built from code: no model download, a few KB of JS instead of megabytes of .glb.
// Units: the blade runs along +x from the habaki (x = 0) to the tip (x = BLADE_LENGTH).

export const BLADE_LENGTH = 2.6;
const SORI = 0.1; // curvature: how far the blade rises at the tip
const BASE_WIDTH = 0.115;
const TIP_WIDTH = 0.085;
const KISSAKI = 0.28; // length of the tip section

// Texture space for the blade faces: y from -0.12 to 0.26 covers blade and curvature
const UV_Y_MIN = -0.12;
const UV_Y_RANGE = 0.38;

const rise = (x: number, length: number) => SORI * (x / length) ** 2;

interface ProfileOptions {
  length: number;
  pad: number; // grows the outline, for the scabbard around the blade
  kissaki: number;
}

const width = (x: number, length: number) => BASE_WIDTH + (TIP_WIDTH - BASE_WIDTH) * (x / length);
const spineY = (x: number, o: ProfileOptions) => rise(x, o.length) + width(x, o.length) / 2 + o.pad;
const edgeY = (x: number, o: ProfileOptions) => rise(x, o.length) - width(x, o.length) / 2 - o.pad;

// Side outline of a curved blade: straight-ish spine, edge sweeping up into the point
function bladeOutline(o: ProfileOptions): THREE.Shape {
  const shape = new THREE.Shape();
  const shoulder = o.length - o.kissaki;
  const steps = 40;
  shape.moveTo(0, edgeY(0, o));
  shape.lineTo(0, spineY(0, o));
  for (let i = 1; i <= steps; i++) {
    const x = (shoulder * i) / steps;
    shape.lineTo(x, spineY(x, o));
  }
  const tipX = o.length;
  const tipY = rise(tipX, o.length) + width(tipX, o.length) * 0.32;
  shape.quadraticCurveTo(o.length - o.kissaki * 0.35, spineY(shoulder, o) + 0.004, tipX, tipY);
  shape.quadraticCurveTo(o.length - 0.015, edgeY(shoulder, o) + 0.01, shoulder, edgeY(shoulder, o));
  for (let i = steps - 1; i >= 0; i--) {
    const x = (shoulder * i) / steps;
    shape.lineTo(x, edgeY(x, o));
  }
  shape.closePath();
  return shape;
}

function extrude(shape: THREE.Shape, depth: number, bevel: number): THREE.ExtrudeGeometry {
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 3,
    curveSegments: 24,
  });
  geometry.translate(0, 0, -depth / 2);
  return geometry;
}

// Polished steel with a frosted hamon along the edge and a darker shinogi-ji near the spine
function bladeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  const o: ProfileOptions = { length: BLADE_LENGTH, pad: 0, kissaki: KISSAKI };
  const row = (y: number) => (1 - (y - UV_Y_MIN) / UV_Y_RANGE) * canvas.height;

  ctx.fillStyle = "#8d9399";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let px = 0; px < canvas.width; px++) {
    const x = (px / canvas.width) * BLADE_LENGTH;
    const w = width(x, BLADE_LENGTH);
    const edge = edgeY(x, o);
    const spine = spineY(x, o);
    // The temper line: irregular, like clay-tempered steel
    const hamon = edge + w * 0.34 + 0.009 * Math.sin(x * 37) + 0.005 * Math.sin(x * 91 + 1.3) + 0.003 * Math.sin(x * 211);
    const shinogi = spine - w * 0.28;

    const frost = ctx.createLinearGradient(0, row(hamon) - 4, 0, row(edge));
    frost.addColorStop(0, "rgba(232,236,238,0)");
    frost.addColorStop(0.18, "rgba(232,236,238,0.95)");
    frost.addColorStop(1, "rgba(214,220,224,1)");
    ctx.fillStyle = frost;
    ctx.fillRect(px, row(hamon) - 4, 1, row(edge) - row(hamon) + 6);

    ctx.fillStyle = "#5c6267";
    ctx.fillRect(px, row(spine) - 2, 1, row(shinogi) - row(spine) + 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  // ExtrudeGeometry's face UVs are the shape's x/y: map them onto the canvas
  texture.repeat.set(1 / BLADE_LENGTH, 1 / UV_Y_RANGE);
  texture.offset.set(0, -UV_Y_MIN / UV_Y_RANGE);
  return texture;
}

// Black silk wrap crossing over pale ray skin: repeating diamond windows
function wrapTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#141211";
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = "#d8d0bf";
  ctx.beginPath();
  ctx.moveTo(size / 2, size * 0.18);
  ctx.lineTo(size * 0.82, size / 2);
  ctx.lineTo(size / 2, size * 0.82);
  ctx.lineTo(size * 0.18, size / 2);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(size, size);
  ctx.moveTo(size, 0);
  ctx.lineTo(0, size);
  ctx.stroke();
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 7);
  return texture;
}

export interface Katana {
  root: THREE.Group;
  // Everything that leaves the scabbard: blade, guard, handle
  sword: THREE.Group;
  saya: THREE.Group;
  sayaMaterials: THREE.Material[];
}

export function buildKatana(): Katana {
  const root = new THREE.Group();
  const sword = new THREE.Group();
  const saya = new THREE.Group();

  const steel = new THREE.MeshStandardMaterial({ map: bladeTexture(), metalness: 0.95, roughness: 0.2 });
  const blade = new THREE.Mesh(extrude(bladeOutline({ length: BLADE_LENGTH, pad: 0, kissaki: KISSAKI }), 0.02, 0.006), steel);
  sword.add(blade);

  const brass = new THREE.MeshStandardMaterial({ color: "#b48a4e", metalness: 1, roughness: 0.32 });
  const habaki = new THREE.Mesh(new THREE.BoxGeometry(0.07, BASE_WIDTH + 0.03, 0.05), brass);
  habaki.position.set(-0.035, 0, 0);
  sword.add(habaki);

  const iron = new THREE.MeshStandardMaterial({ color: "#26221f", metalness: 0.85, roughness: 0.55 });
  const tsuba = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.028, 56), iron);
  tsuba.rotation.z = Math.PI / 2;
  tsuba.scale.set(1, 1, 0.86);
  tsuba.position.x = -0.085;
  sword.add(tsuba);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.007, 8, 72), brass);
  rim.rotation.y = Math.PI / 2;
  rim.scale.set(1, 1, 0.86);
  rim.position.x = -0.085;
  sword.add(rim);

  const handleLength = 0.82;
  const tsuka = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.057, handleLength, 40, 1),
    new THREE.MeshStandardMaterial({ map: wrapTexture(), roughness: 0.85, metalness: 0.05 }),
  );
  tsuka.rotation.z = Math.PI / 2;
  tsuka.scale.set(1, 1, 0.72);
  tsuka.position.x = -0.1 - handleLength / 2;
  sword.add(tsuka);

  const kashira = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), iron);
  kashira.scale.set(0.035, 0.052, 0.04);
  kashira.position.x = -0.1 - handleLength - 0.005;
  sword.add(kashira);

  // Scabbard: black lacquer around the blade's outline
  const lacquer = new THREE.MeshPhysicalMaterial({
    color: "#0e0c0c",
    metalness: 0.1,
    roughness: 0.38,
    clearcoat: 1,
    clearcoatRoughness: 0.12,
    transparent: true,
  });
  const sayaLength = BLADE_LENGTH + 0.08;
  const sayaBody = new THREE.Mesh(
    extrude(bladeOutline({ length: sayaLength, pad: 0.022, kissaki: 0.5 }), 0.05, 0.018),
    lacquer,
  );
  saya.add(sayaBody);
  const horn = new THREE.MeshStandardMaterial({ color: "#3a2d27", roughness: 0.5, metalness: 0.2, transparent: true });
  const koiguchi = new THREE.Mesh(new THREE.BoxGeometry(0.045, BASE_WIDTH + 0.09, 0.095), horn);
  koiguchi.position.x = 0.022;
  saya.add(koiguchi);

  root.add(saya, sword);
  return { root, sword, saya, sayaMaterials: [lacquer, horn] };
}

// Length from pommel to the end of the scabbard, sheathed — for framing the camera
export const SHEATHED_EXTENT = BLADE_LENGTH + 0.08 + 0.93;
export const DRAWN_EXTENT = BLADE_LENGTH + 0.93;
export const DRAW_DISTANCE = BLADE_LENGTH + 0.3;

export function disposeObject(object: THREE.Object3D) {
  object.traverse((child) => {
    if (!(child instanceof THREE.Mesh)) return;
    child.geometry.dispose();
    const materials = Array.isArray(child.material) ? child.material : [child.material];
    for (const material of materials) {
      for (const value of Object.values(material)) {
        if (value instanceof THREE.Texture) value.dispose();
      }
      material.dispose();
    }
  });
}

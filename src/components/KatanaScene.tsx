"use client";

import { useEffect, useRef, type RefObject } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { BLADE_LENGTH, DRAW_DISTANCE, buildKatana, disposeObject } from "@/lib/katana";

interface KatanaSceneProps {
  // 0 → 1 as the section scrolls past; read every frame, so scrolling causes no React renders
  progressRef: RefObject<number>;
  onReady?: () => void;
}

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const phase = (p: number, from: number, to: number) => smooth(clamp((p - from) / (to - from)));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const POMMEL_X = -0.93;
const SAYA_END_X = BLADE_LENGTH + 0.08;
const FOV = 30;

export default function KatanaScene({ progressRef, onReady }: KatanaSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = environment;

    const key = new THREE.DirectionalLight("#fff1e0", 2.2);
    key.position.set(2, 3, 4);
    const rim = new THREE.PointLight("#ff3b1f", 30, 14);
    rim.position.set(-1, 1.6, -2.6);
    const fill = new THREE.DirectionalLight("#9db8ff", 0.5);
    fill.position.set(-4, -1, 2);
    scene.add(key, rim, fill, new THREE.AmbientLight("#ffffff", 0.15));

    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 50);
    const katana = buildKatana();
    // assembly re-centres the sword inside root, which only rotates
    const assembly = new THREE.Group();
    assembly.add(katana.root);
    const root = new THREE.Group();
    root.add(assembly);
    scene.add(root);

    let aspect = 1;
    const resize = () => {
      const { clientWidth: w, clientHeight: h } = container;
      if (!w || !h) return;
      aspect = w / h;
      renderer.setSize(w, h, false);
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    resize();

    let shown = progressRef.current ?? 0;
    let frame = 0;
    let running = false;
    const clock = new THREE.Clock();
    const halfTan = Math.tan(THREE.MathUtils.degToRad(FOV / 2));

    const render = () => {
      const target = progressRef.current ?? 0;
      shown = reducedMotion ? target : lerp(shown, target, 0.09);
      const p = shown;
      const t = clock.getElapsedTime();

      const intro = phase(p, 0, 0.18);
      const draw = phase(p, 0.18, 0.72);
      const after = phase(p, 0.72, 0.95);

      katana.sword.position.x = -draw * DRAW_DISTANCE;
      katana.sword.rotation.x = after * 0.85;
      katana.saya.position.y = -after * 0.9;
      katana.saya.rotation.z = -after * 0.18;
      for (const material of katana.sayaMaterials) material.opacity = 1 - after;
      katana.saya.visible = after < 0.99;

      // Frame what is visible: sheathed sword, drawn sword and scabbard, then the blade alone
      const minX = POMMEL_X + katana.sword.position.x;
      const maxX = lerp(SAYA_END_X, katana.sword.position.x + BLADE_LENGTH, after);
      assembly.position.x = -(minX + maxX) / 2;
      const extent = (maxX - minX) * 1.18;

      const portrait = aspect < 1;
      const baseZ = portrait ? 1.3 : 0.1;
      const sway = reducedMotion ? 0 : 1;
      root.rotation.set(
        lerp(0.95, 0.16, intro) + Math.sin(t * 0.3) * 0.02 * sway,
        lerp(-0.75, 0, intro) + Math.sin(t * 0.4) * 0.05 * sway,
        lerp(baseZ + 0.45, baseZ, intro),
      );

      const distance = portrait ? extent / 2 / halfTan : extent / 2 / (halfTan * aspect);
      camera.position.set(0, 0, Math.max(3.2, distance));
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };

    const loop = () => {
      render();
      frame = requestAnimationFrame(loop);
    };

    // Only spend GPU time while the section is on screen
    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !running) {
        running = true;
        frame = requestAnimationFrame(loop);
      } else if (!entry.isIntersecting && running) {
        running = false;
        cancelAnimationFrame(frame);
      }
    });
    visibility.observe(container);

    render();
    onReady?.();

    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      resizeObserver.disconnect();
      disposeObject(scene);
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [progressRef, onReady]);

  return <div ref={containerRef} className="absolute inset-0 [&>canvas]:h-full [&>canvas]:w-full" aria-hidden="true" />;
}

"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { LogoMark } from "./logo";

type Vec3 = readonly [number, number, number];

const EXPLODE_MM: Record<string, Vec3> = {
  Case_Cover: [0, 35, 0],
  Buttons: [0, 45, 0],
  Screws: [0, -20, 0],
  Case_Base: [0, -25, 0],
};

const mm = (v: Vec3) => new THREE.Vector3(v[0], v[1], v[2]).multiplyScalar(0.001);

type EnclosureViewerProps = {
  src: string;
  title: string;
};

export function EnclosureViewer({ src, title }: EnclosureViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const defaultCamPosRef = useRef<THREE.Vector3>(new THREE.Vector3(2.0, 1.65, 2.45));

  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [progress, setProgress] = useState<number>(0);
  const [exploded, setExploded] = useState<boolean>(false);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);

  const explodedRef = useRef<boolean>(false);
  const autoRotateRef = useRef<boolean>(true);

  useEffect(() => {
    explodedRef.current = exploded;
  }, [exploded]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let rafId = 0;

    setStatus("loading");
    setProgress(0);

    const scene = new THREE.Scene();

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 400;

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.05, 100);
    camera.position.copy(defaultCamPosRef.current);
    cameraRef.current = camera;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setStatus("error");
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 1.2;
    controls.maxDistance = 9;
    controls.autoRotate = autoRotateRef.current;
    controls.autoRotateSpeed = 0.9;
    controlsRef.current = controls;

    // Studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0xf6f8fc, 0x2a2e38, 1.4);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4, 6, 4);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xd4e4ff, 1.05);
    fillLight.position.set(-5, 3, -3);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffe8d8, 0.85);
    rimLight.position.set(0, -4, 4);
    scene.add(rimLight);

    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath("/draco/");

    const loader = new GLTFLoader();
    loader.setDRACOLoader(dracoLoader);

    let loadedRoot: THREE.Object3D | null = null;
    const animParts: {
      node: THREE.Object3D;
      closed: THREE.Vector3;
      offset: THREE.Vector3;
    }[] = [];
    let explodeProgress = 0;

    loader.load(
      src,
      (gltf) => {
        if (cancelled) return;
        const root = gltf.scene;
        loadedRoot = root;

        const box = new THREE.Box3().setFromObject(root);
        const size = new THREE.Vector3();
        box.getSize(size);
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = 2.0 / maxDim;
        root.scale.setScalar(scale);

        const scaledBox = new THREE.Box3().setFromObject(root);
        const scaledCenter = new THREE.Vector3();
        scaledBox.getCenter(scaledCenter);
        root.position.sub(scaledCenter);
        scene.add(root);

        for (const [name, off] of Object.entries(EXPLODE_MM)) {
          const node = root.getObjectByName(name);
          if (!node) continue;
          animParts.push({
            node,
            closed: node.position.clone(),
            offset: mm(off),
          });
        }

        const camPos = new THREE.Vector3(2.0, 1.65, 2.45);
        defaultCamPosRef.current.copy(camPos);
        camera.position.copy(camPos);
        controls.target.set(0, 0, 0);
        controls.update();

        setStatus("ready");
      },
      (xhr) => {
        if (cancelled) return;
        if (xhr.total > 0) {
          setProgress(Math.min(99, Math.round((xhr.loaded / xhr.total) * 100)));
        }
      },
      () => {
        if (cancelled) return;
        setStatus("error");
      },
    );

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = entry.contentRect.width;
      const h = entry.contentRect.height;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let lastTime = performance.now();
    const animate = (now: number) => {
      if (cancelled) return;
      rafId = requestAnimationFrame(animate);

      const delta = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (animParts.length > 0) {
        const target = explodedRef.current ? 1 : 0;
        explodeProgress = THREE.MathUtils.damp(explodeProgress, target, 4.5, delta);
        if (Math.abs(explodeProgress - target) < 1e-4) {
          explodeProgress = target;
        }
        for (const part of animParts) {
          part.node.position.copy(part.closed).addScaledVector(part.offset, explodeProgress);
        }
      }

      controls.update();
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.dispose();
      dracoLoader.dispose();

      if (loadedRoot) {
        loadedRoot.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry?.dispose();
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
            mats.forEach((mat) => mat?.dispose());
          }
        });
      }

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      controlsRef.current = null;
      cameraRef.current = null;
    };
  }, [src]);

  function handleReset() {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    cam.position.copy(defaultCamPosRef.current);
    ctrl.target.set(0, 0, 0);
    ctrl.update();
  }

  return (
    <div className="glb-stage" aria-label={`Interactive 3D enclosure view of ${title}`}>
      <div className="glb-bg-watermark" aria-hidden="true">
        <LogoMark className="glb-bg-logo" />
      </div>
      <div className="glb-canvas-wrap" ref={containerRef} />

      {status === "loading" ? (
        <div className="glb-overlay" role="status" aria-live="polite">
          <span className="glb-spinner" aria-hidden="true" />
          <span className="glb-status-text">
            Loading 3D Enclosure{progress > 0 ? ` (${progress}%)` : "…"}
          </span>
        </div>
      ) : null}

      {status === "error" ? (
        <div className="glb-overlay" role="alert">
          <span className="glb-status-text">Unable to initialize 3D enclosure preview.</span>
        </div>
      ) : null}

      {status === "ready" ? (
        <div className="glb-controls">
          <span className="glb-hint">Drag to orbit · Scroll to zoom</span>
          <div className="glb-actions">
            <button
              type="button"
              className={`glb-btn glb-btn-explode ${exploded ? "is-on" : ""}`}
              onClick={() => setExploded((v) => !v)}
              aria-pressed={exploded}
            >
              {exploded ? "Collapse" : "Explode"}
            </button>
            <button
              type="button"
              className={`glb-btn ${autoRotate ? "is-on" : ""}`}
              onClick={() => setAutoRotate((v) => !v)}
              aria-pressed={autoRotate}
            >
              {autoRotate ? "Pause" : "Spin"}
            </button>
            <button type="button" className="glb-btn" onClick={handleReset}>
              Reset
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

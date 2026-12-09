"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { LogoMark } from "./logo";

type GlbViewerProps = {
  src: string;
  title: string;
  compact?: boolean;
};

export function GlbViewer({ src, title, compact = false }: GlbViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const defaultCamPosRef = useRef<THREE.Vector3>(new THREE.Vector3(2.2, 2.0, 2.4));

  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [progress, setProgress] = useState<number>(0);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const autoRotateRef = useRef<boolean>(true);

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

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.05, 100);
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
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = !compact;
    controls.minDistance = 1.1;
    controls.maxDistance = 9;
    controls.autoRotate = autoRotateRef.current;
    controls.autoRotateSpeed = 1.1;
    controlsRef.current = controls;

    // Studio lighting rig for PCB copper, soldermask, and silkscreen readability
    const hemiLight = new THREE.HemisphereLight(0xf4f6fa, 0x262a34, 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
    keyLight.position.set(4, 6, 4);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xcfe0ff, 1.0);
    fillLight.position.set(-5, 3, -3);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffe6d6, 0.75);
    rimLight.position.set(0, -4, 4);
    scene.add(rimLight);

    const loader = new GLTFLoader();
    let loadedRoot: THREE.Object3D | null = null;

    loader.load(
      src,
      (gltf) => {
        if (cancelled) return;
        const root = gltf.scene;
        loadedRoot = root;

        // Center and normalize model scale to fit a 2.4-unit bounding sphere
        const box = new THREE.Box3().setFromObject(root);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = 2.4 / maxDim;
        root.scale.setScalar(scale);

        // Recompute centered offset after scaling
        const scaledBox = new THREE.Box3().setFromObject(root);
        const scaledCenter = new THREE.Vector3();
        const scaledSize = new THREE.Vector3();
        scaledBox.getCenter(scaledCenter);
        scaledBox.getSize(scaledSize);

        root.position.sub(scaledCenter);
        scene.add(root);

        // Position camera at an elevated 3/4 angle looking at the PCB
        const camDist = compact ? 3.1 : 2.85;
        const camPos = new THREE.Vector3(camDist * 0.6, camDist * 0.8, camDist * 0.72);
        defaultCamPosRef.current.copy(camPos);
        camera.position.copy(camPos);
        controls.target.set(0, -0.08, 0);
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

    const animate = () => {
      if (cancelled) return;
      rafId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.dispose();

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
  }, [src, compact]);

  function handleReset() {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    cam.position.copy(defaultCamPosRef.current);
    ctrl.target.set(0, 0, 0);
    ctrl.update();
  }

  return (
    <div className={`glb-stage ${compact ? "is-compact" : ""}`} aria-label={`Interactive 3D view of ${title}`}>
      <div className="glb-bg-watermark" aria-hidden="true">
        <LogoMark className="glb-bg-logo" />
      </div>
      <div className="glb-canvas-wrap" ref={containerRef} />

      {status === "loading" ? (
        <div className="glb-overlay" role="status" aria-live="polite">
          <span className="glb-spinner" aria-hidden="true" />
          <span className="glb-status-text">
            Loading 3D PCB{progress > 0 ? ` (${progress}%)` : "…"}
          </span>
        </div>
      ) : null}

      {status === "error" ? (
        <div className="glb-overlay" role="alert">
          <span className="glb-status-text">Unable to initialize 3D PCB preview.</span>
        </div>
      ) : null}

      {status === "ready" && !compact ? (
        <div className="glb-controls">
          <span className="glb-hint">Drag to orbit · Scroll to zoom</span>
          <div className="glb-actions">
            <button
              type="button"
              className={`glb-btn ${autoRotate ? "is-on" : ""}`}
              onClick={() => setAutoRotate((v) => !v)}
              aria-pressed={autoRotate}
              data-cursor-label={autoRotate ? "Pause 3D rotation" : "Spin 3D model"}
            >
              {autoRotate ? "Pause" : "Spin"}
            </button>
            <button
              type="button"
              className="glb-btn"
              onClick={handleReset}
              data-cursor-label="Reset 3D view"
            >
              Reset
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

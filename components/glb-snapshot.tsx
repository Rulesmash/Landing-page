"use client";

import { useEffect, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

const SNAPSHOT_VERSION = "v2";
const snapshotCache = new Map<string, string>();
let renderQueue: Promise<void> = Promise.resolve();

function renderGlbSnapshot(src: string): Promise<string> {
  const cacheKey = `${SNAPSHOT_VERSION}:${src}`;
  const cached = snapshotCache.get(cacheKey);
  if (cached) return Promise.resolve(cached);

  const task = renderQueue.then(
    () =>
      new Promise<string>((resolve, reject) => {
        const again = snapshotCache.get(cacheKey);
        if (again) {
          resolve(again);
          return;
        }

        const width = 320;
        const height = 200;

        let renderer: THREE.WebGLRenderer;
        try {
          renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true,
            preserveDrawingBuffer: true,
            powerPreference: "low-power",
          });
        } catch (err) {
          reject(err);
          return;
        }

        renderer.setPixelRatio(1);
        renderer.setSize(width, height);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.18;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(34, width / height, 0.05, 100);

        const hemiLight = new THREE.HemisphereLight(0xf4f6fa, 0x262a34, 1.4);
        scene.add(hemiLight);

        const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
        keyLight.position.set(4, 6, 4);
        scene.add(keyLight);

        const fillLight = new THREE.DirectionalLight(0xcfe0ff, 1.05);
        fillLight.position.set(-5, 3, -3);
        scene.add(fillLight);

        const rimLight = new THREE.DirectionalLight(0xffe6d6, 0.8);
        rimLight.position.set(0, -4, 4);
        scene.add(rimLight);

        const loader = new GLTFLoader();
        loader.load(
          src,
          (gltf) => {
            const root = gltf.scene;

            const box = new THREE.Box3().setFromObject(root);
            const size = new THREE.Vector3();
            box.getSize(size);
            const maxDim = Math.max(size.x, size.y, size.z) || 1;
            root.scale.setScalar(2.65 / maxDim);

            const scaledBox = new THREE.Box3().setFromObject(root);
            const scaledCenter = new THREE.Vector3();
            scaledBox.getCenter(scaledCenter);
            root.position.sub(scaledCenter);
            scene.add(root);

            camera.position.set(1.55, 2.25, 1.75);
            camera.lookAt(0, -0.14, 0);

            renderer.render(scene, camera);
            const dataUrl = renderer.domElement.toDataURL("image/png");
            snapshotCache.set(cacheKey, dataUrl);

            root.traverse((obj) => {
              if (obj instanceof THREE.Mesh) {
                obj.geometry?.dispose();
                const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
                mats.forEach((mat) => mat?.dispose());
              }
            });
            renderer.dispose();

            resolve(dataUrl);
          },
          undefined,
          (err) => {
            renderer.dispose();
            reject(err);
          },
        );
      }),
  );

  renderQueue = task.then(
    () => undefined,
    () => undefined,
  );

  return task;
}

type GlbSnapshotProps = {
  src: string;
  alt: string;
  fallback: React.ReactNode;
};

export function GlbSnapshot({ src, alt, fallback }: GlbSnapshotProps) {
  const cacheKey = `${SNAPSHOT_VERSION}:${src}`;
  const [dataUrl, setDataUrl] = useState<string | null>(() => snapshotCache.get(cacheKey) ?? null);

  useEffect(() => {
    if (snapshotCache.has(cacheKey)) {
      setDataUrl(snapshotCache.get(cacheKey) ?? null);
      return;
    }

    let cancelled = false;
    renderGlbSnapshot(src)
      .then((url) => {
        if (!cancelled) setDataUrl(url);
      })
      .catch(() => {
        // Keep fallback preview if WebGL is unavailable
      });

    return () => {
      cancelled = true;
    };
  }, [src, cacheKey]);

  if (!dataUrl) {
    return <>{fallback}</>;
  }

  return <img src={dataUrl} alt={alt} className="folio-thumb-snapshot" />;
}

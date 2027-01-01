import { useEffect, useRef } from "react";
import * as THREE from "three";

import {
  configureCherryBlossomTreeRenderer,
  createCherryBlossomTreeEnvironment,
  createCherryBlossomTreeInspectControls,
  createCherryBlossomTreeLookDevLights,
  createCherryBlossomTreeModel,
} from "./createCherryBlossomTreeModel";

export default function SakuraTree() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // =========================================================
    // RENDERER
    // =========================================================

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 1.5)
    );

    renderer.setSize(
      container.clientWidth,
      container.clientHeight
    );

    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;

    configureCherryBlossomTreeRenderer(renderer);

    container.appendChild(renderer.domElement);

    // =========================================================
    // SCENE
    // =========================================================

    const scene = new THREE.Scene();

    // Portfolio background remains transparent.
    // The parent section controls the actual background.
    scene.background = null;

    scene.environment =
      createCherryBlossomTreeEnvironment(renderer);

    // =========================================================
    // TREE
    // =========================================================

    const tree = createCherryBlossomTreeModel({
      qualityPriority: "reference-fidelity",
      castShadow: true,
      receiveShadow: true,
    });

    scene.add(tree);

    // Falling petals: a small instanced drift around the canopy. Cheap
    // (90 instances), frozen entirely when reduced motion is preferred.
    const PETAL_COUNT = 90;
    const fallingPetals = new THREE.InstancedMesh(
      new THREE.CircleGeometry(0.09, 6),
      new THREE.MeshStandardMaterial({
        color: 0xf6b8d0, roughness: 0.9, side: THREE.DoubleSide,
        transparent: true, opacity: 0.92, depthWrite: false,
      }),
      PETAL_COUNT,
    );
    fallingPetals.name = 'falling-petals';
    fallingPetals.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    const petalData = Array.from({ length: PETAL_COUNT }, () => ({
      x: (Math.random() - 0.5) * 9,
      y: 2.5 + Math.random() * 7.5,
      z: (Math.random() - 0.5) * 6,
      fall: 0.35 + Math.random() * 0.45,
      swayPhase: Math.random() * Math.PI * 2,
      swaySpeed: 0.6 + Math.random() * 0.9,
      spinSpeed: (Math.random() - 0.5) * 3,
      scale: 0.7 + Math.random() * 0.7,
    }));
    const petalDummy = new THREE.Object3D();
    const updateFallingPetals = (deltaSeconds, elapsed) => {
      for (let i = 0; i < PETAL_COUNT; i += 1) {
        const p = petalData[i];
        p.y -= p.fall * deltaSeconds;
        if (p.y < 0.25) { p.y = 9 + Math.random() * 1.5; }
        petalDummy.position.set(
          p.x + Math.sin(elapsed * p.swaySpeed + p.swayPhase) * 0.35,
          p.y,
          p.z + Math.cos(elapsed * p.swaySpeed * 0.7 + p.swayPhase) * 0.2,
        );
        petalDummy.rotation.set(elapsed * p.spinSpeed, p.swayPhase, elapsed * p.spinSpeed * 0.6);
        petalDummy.scale.set(p.scale, p.scale * 1.45, p.scale);
        petalDummy.updateMatrix();
        fallingPetals.setMatrixAt(i, petalDummy.matrix);
      }
      fallingPetals.instanceMatrix.needsUpdate = true;
    };
    updateFallingPetals(0, 0);
    scene.add(fallingPetals);

    // =========================================================
    // LIGHTING
    // =========================================================

    const lights =
      createCherryBlossomTreeLookDevLights("neutral");

    scene.add(lights);

    // =========================================================
    // CAMERA
    // =========================================================

    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );

    // Fit the whole canopy on narrow portrait screens: pull the camera
    // back as the container gets narrower, so the tree is never cropped
    // on mobile. Desktop framing is unchanged.
    const fitCameraToContainer = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;

      if (width === 0 || height === 0) return;

      const aspect = width / height;
      const distance = Math.min(
        (18.5 / Math.min(aspect, 1)) * 1.15,
        38
      );

      camera.position.set(0, 6.0, distance);
      camera.aspect = aspect;

      camera.updateProjectionMatrix();
    };

    fitCameraToContainer();

    camera.lookAt(
      0,
      4.9,
      0
    );

    // =========================================================
    // CONTROLS
    // =========================================================

    const controls =
      createCherryBlossomTreeInspectControls(
        camera,
        renderer.domElement
      );

    controls.target.set(
      0,
      4.9,
      0
    );

    controls.update();

    // =========================================================
    // RENDERING (on demand, paused while off-screen)
    // =========================================================

    // Portfolio Final embed: the canvas must never hijack page scroll.
    // Wheel input passes through to the page and vertical touch scrolls
    // naturally; horizontal drags can still orbit the tree.
    controls.enableZoom = false;
    renderer.domElement.style.touchAction = 'pan-y';

    // Falling petals need a clock, so while the tree is on screen (and
    // motion is allowed) a single loop drives petals + damping + render.
    // Off-screen it stops completely; with reduced motion there is no
    // loop at all and rendering falls back to on-demand frames below.
    const renderFrame = () => {
      renderer.render(scene, camera);
    };

    let loopFrameId = 0;
    let lastLoopTime = 0;
    const petalLoop = (time) => {
      loopFrameId = requestAnimationFrame(petalLoop);
      const delta = Math.min((time - lastLoopTime) / 1000, 0.05) || 0;
      lastLoopTime = time;
      controls.update();
      updateFallingPetals(delta, time / 1000);
      renderFrame();
    };
    const startLoop = () => {
      if (prefersReducedMotion || loopFrameId) return;
      lastLoopTime = performance.now();
      loopFrameId = requestAnimationFrame(petalLoop);
    };
    const stopLoop = () => {
      if (!loopFrameId) return;
      cancelAnimationFrame(loopFrameId);
      loopFrameId = 0;
    };

    const handleControlsChange = () => {
      if (!loopFrameId) renderFrame();
    };

    controls.addEventListener('change', handleControlsChange);

    // =========================================================
    // RESIZE
    // =========================================================

    const handleResize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;

      if (width === 0 || height === 0) return;

      fitCameraToContainer();

      renderer.setSize(
        width,
        height
      );

      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 1.5)
      );

      renderFrame();
    };

    // The tree lives at the bottom of a long page. Nothing is drawn while it
    // is far off-screen; entering the viewport produces one frame, and any
    // orbit interaction draws on demand.
    const visibilityObserver =
      new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            handleResize();
            startLoop();
          } else {
            stopLoop();
          }
        },
        { rootMargin: '200px' }
      );

    visibilityObserver.observe(container);

    // First paint. The observer callback above handles later visibility
    // changes; this guarantees the canvas is not blank if that is delayed.
    handleResize();

    window.addEventListener(
      "resize",
      handleResize
    );

    // =========================================================
    // CLEANUP
    // =========================================================

    return () => {
      stopLoop();

      controls.removeEventListener('change', handleControlsChange);

      visibilityObserver.disconnect();

      window.removeEventListener(
        "resize",
        handleResize
      );

      controls.dispose();

      // Dispose tree resources
      tree.traverse((object) => {
        if (object.geometry) {
          object.geometry.dispose();
        }

        if (object.material) {
          if (Array.isArray(object.material)) {
            object.material.forEach(
              (material) => material.dispose()
            );
          } else {
            object.material.dispose();
          }
        }
      });

      fallingPetals.geometry.dispose();
      fallingPetals.material.dispose();

      if (scene.environment) {
        scene.environment.dispose();
      }

      renderer.dispose();

      if (
        container.contains(
          renderer.domElement
        )
      ) {
        container.removeChild(
          renderer.domElement
        );
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden"
    />
  );
}
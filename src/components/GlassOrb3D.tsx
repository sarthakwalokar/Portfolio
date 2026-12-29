import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface GlassOrb3DProps {
  className?: string;
}

/**
 * Interactive 3D refractive glass & metallic orb built with Three.js.
 * Uses a custom studio PMREM environment for realistic reflections & refraction,
 * purple (#8b7cff) and warm amber (#ffc46b) lighting, smooth floating motion,
 * and damped pointer-responsive parallax/rotation.
 */
export const GlassOrb3D: React.FC<GlassOrb3DProps> = ({ className = "" }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 480;

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.4);

    // WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // Build custom studio environment map via PMREMGenerator for crisp glass reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();

    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color("#07070b");

    const addStudioPanel = (
      color: string,
      intensity: number,
      pos: [number, number, number],
      scale: [number, number, number],
      lookAtCenter = true
    ) => {
      const geo = new THREE.PlaneGeometry(1, 1);
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(color).multiplyScalar(intensity),
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...pos);
      mesh.scale.set(...scale);
      if (lookAtCenter) mesh.lookAt(0, 0, 0);
      envScene.add(mesh);
    };

    // Studio softbox panels matching portfolio theme (purple, amber, pink, cyan, soft white)
    addStudioPanel("#8b7cff", 4.2, [-5, 4, 3], [6, 4, 1]);
    addStudioPanel("#ffc46b", 3.6, [5, -3.5, 3], [5, 4, 1]);
    addStudioPanel("#ff6bb5", 2.4, [-4, -4, -2], [4, 4, 1]);
    addStudioPanel("#5ee7ff", 2.2, [4, 4, -3], [4, 4, 1]);
    addStudioPanel("#f5f5f7", 2.8, [0, 6, 2], [7, 2.5, 1]);

    const envRT = pmremGenerator.fromScene(envScene, 0.04);
    scene.environment = envRT.texture;

    // Clean up temporary envScene resources
    envScene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        (obj.material as THREE.Material).dispose();
      }
    });
    pmremGenerator.dispose();

    // Scene Lighting
    const ambientLight = new THREE.AmbientLight("#d8d4ff", 0.45);
    scene.add(ambientLight);

    const purpleKeyLight = new THREE.PointLight("#8b7cff", 18, 16, 1.6);
    purpleKeyLight.position.set(-3.2, 2.8, 3.4);
    scene.add(purpleKeyLight);

    const amberRimLight = new THREE.PointLight("#ffc46b", 15, 16, 1.6);
    amberRimLight.position.set(3.4, -2.4, 2.8);
    scene.add(amberRimLight);

    const pinkBackLight = new THREE.PointLight("#ff6bb5", 8, 14, 1.8);
    pinkBackLight.position.set(0, 2.6, -3.5);
    scene.add(pinkBackLight);

    // Master Orb Group
    const orbGroup = new THREE.Group();
    scene.add(orbGroup);

    // 1. Inner Sculpted Metallic-Iridescent Core (refracted through outer glass)
    const coreGeo = new THREE.TorusKnotGeometry(0.46, 0.16, 160, 28, 2, 3);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#1f1b38"),
      metalness: 0.94,
      roughness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      iridescence: 0.85,
      iridescenceIOR: 1.4,
      emissive: new THREE.Color("#42289e"),
      emissiveIntensity: 0.45,
      envMapIntensity: 1.8,
    });
    const innerCore = new THREE.Mesh(coreGeo, coreMat);
    orbGroup.add(innerCore);

    // Subtle glowing heart inside the knot
    const heartGeo = new THREE.SphereGeometry(0.26, 32, 32);
    const heartMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#ffc46b"),
      transparent: true,
      opacity: 0.55,
    });
    const heartMesh = new THREE.Mesh(heartGeo, heartMat);
    orbGroup.add(heartMesh);

    // 2. Outer Refractive Crystal Glass Sphere
    const glassGeo = new THREE.SphereGeometry(1.18, 64, 64);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#ffffff"),
      transmission: 0.96,
      opacity: 1,
      transparent: true,
      roughness: 0.04,
      metalness: 0.02,
      ior: 1.52,
      thickness: 1.6,
      specularIntensity: 1.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      iridescence: 0.55,
      iridescenceIOR: 1.32,
      iridescenceThicknessRange: [140, 460],
      attenuationColor: new THREE.Color("#a78bfa"),
      attenuationDistance: 2.6,
      envMapIntensity: 1.65,
    });
    const glassSphere = new THREE.Mesh(glassGeo, glassMat);
    orbGroup.add(glassSphere);

    // 3. Precision Metallic Orbital Rings
    const ring1Geo = new THREE.TorusGeometry(1.48, 0.011, 16, 128);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#c4b5fd"),
      metalness: 0.92,
      roughness: 0.18,
      envMapIntensity: 1.6,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(Math.PI * 0.34, Math.PI * 0.16, 0);
    orbGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(1.66, 0.008, 16, 128);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#ffc46b"),
      metalness: 0.92,
      roughness: 0.2,
      envMapIntensity: 1.5,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-Math.PI * 0.28, -Math.PI * 0.22, Math.PI * 0.12);
    orbGroup.add(ring2);

    // 4. Floating Micro-Particles around the orb
    const particleGroup = new THREE.Group();
    orbGroup.add(particleGroup);
    const particleGeo = new THREE.SphereGeometry(0.022, 12, 12);
    const purpleDotMat = new THREE.MeshBasicMaterial({
      color: "#c4b5fd",
      transparent: true,
      opacity: 0.75,
    });
    const amberDotMat = new THREE.MeshBasicMaterial({
      color: "#ffc46b",
      transparent: true,
      opacity: 0.8,
    });

    const particleCount = 22;
    for (let i = 0; i < particleCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 1.55 + (i % 3) * 0.2;
      const dot = new THREE.Mesh(
        particleGeo,
        i % 2 === 0 ? purpleDotMat : amberDotMat
      );
      dot.position.set(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.sin(phi) * Math.sin(theta),
        radius * Math.cos(phi)
      );
      const s = 0.65 + (i % 4) * 0.25;
      dot.scale.setScalar(s);
      particleGroup.add(dot);
    }

    // Pointer tracking state (normalized -1 to 1)
    let targetPointerX = 0;
    let targetPointerY = 0;
    let currentPointerX = 0;
    let currentPointerY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetPointerX = THREE.MathUtils.clamp(nx, -1.2, 1.2);
      targetPointerY = THREE.MathUtils.clamp(ny, -1.2, 1.2);
    };

    const handlePointerLeave = () => {
      targetPointerX = 0;
      targetPointerY = 0;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    container.addEventListener("pointerleave", handlePointerLeave);

    // Responsive resize observer — ensure full orb + orbital rings + particles never clip
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      const aspect = w / h;
      camera.aspect = aspect;
      const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(38 / 2));
      const requiredRadius = 2.35;
      const minZ = requiredRadius / (tanHalfFov * Math.min(aspect, 1));
      camera.position.z = Math.max(6.85, minZ);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    handleResize();

    // Pause rendering when off-screen for performance
    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    // Animation loop
    let animFrameId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      animFrameId = requestAnimationFrame(renderFrame);
      if (!isVisible) return;

      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        // Smoothly damp pointer
        currentPointerX += (targetPointerX - currentPointerX) * 0.055;
        currentPointerY += (targetPointerY - currentPointerY) * 0.055;

        // Gentle continuous float + pointer parallax
        orbGroup.position.y =
          Math.sin(elapsed * 0.95) * 0.09 - currentPointerY * 0.14;
        orbGroup.position.x = currentPointerX * 0.14;

        // Subtle rotation driven by time + mouse
        orbGroup.rotation.y = elapsed * 0.14 + currentPointerX * 0.42;
        orbGroup.rotation.x =
          Math.sin(elapsed * 0.5) * 0.08 + currentPointerY * 0.28;

        // Inner core & orbital rings counter-rotation
        innerCore.rotation.x = elapsed * 0.22;
        innerCore.rotation.y = -elapsed * 0.28;

        ring1.rotation.z = elapsed * 0.18;
        ring2.rotation.z = -elapsed * 0.14;
        particleGroup.rotation.y = -elapsed * 0.1;

        // Subtle light shift on pointer movement for dynamic speculars
        purpleKeyLight.position.x = -3.2 + currentPointerX * 1.1;
        purpleKeyLight.position.y = 2.8 - currentPointerY * 1.1;
        amberRimLight.position.x = 3.4 - currentPointerX * 0.9;
      }

      renderer.render(scene, camera);
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();

      coreGeo.dispose();
      coreMat.dispose();
      heartGeo.dispose();
      heartMat.dispose();
      glassGeo.dispose();
      glassMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      particleGeo.dispose();
      purpleDotMat.dispose();
      amberDotMat.dispose();
      envRT.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`hero-orb-canvas ${className}`}
      aria-label="Interactive 3D glass orb"
      role="img"
    />
  );
};

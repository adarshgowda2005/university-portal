"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function KnowledgeNetwork() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;
    const container = mountRef.current;

    // 1. Scene Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

    // 2. Dynamic Canvas Sizing — match the full viewport
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    const mouse = new THREE.Vector2(-1000, -1000);
    const mouse3D = new THREE.Vector3();
    let isMouseMoving = false;
    let mouseTimeout: NodeJS.Timeout;

    const onMouseMove = (event: MouseEvent) => {
      isMouseMoving = true;
      mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
      clearTimeout(mouseTimeout);
      mouseTimeout = setTimeout(() => { isMouseMoving = false; }, 100);
    };
    window.addEventListener("mousemove", onMouseMove);

    // 3. Particles & Spring Physics
    const particleCount = 250;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const originalPositions = new Float32Array(particleCount * 3);
    const velocities: { x: number; y: number; z: number }[] = [];

    for (let i = 0; i < particleCount; i++) {
      const x = (Math.random() - 0.5) * 40;
      const y = (Math.random() - 0.5) * 40;
      const z = (Math.random() - 0.5) * 20;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      originalPositions[i * 3] = x;
      originalPositions[i * 3 + 1] = y;
      originalPositions[i * 3 + 2] = z;

      velocities.push({ x: 0, y: 0, z: 0 });
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({
      color: 0x007aff,
      size: 0.12,
      transparent: true,
      opacity: 0.9,
    });
    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x007aff,
      transparent: true,
      opacity: 0.15,
    });
    const lineGeometry = new THREE.BufferGeometry();
    const linesMesh = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(linesMesh);

    camera.position.z = 12;

    // 4. Animation Loop
    let frameId: number;
    const animate = () => {
      frameId = requestAnimationFrame(animate);

      mouse3D.set(mouse.x, mouse.y, 0.5);
      mouse3D.unproject(camera);
      const dir = mouse3D.sub(camera.position).normalize();
      const distanceToPlane = -camera.position.z / dir.z;
      const cursorPosition = camera.position.clone().add(dir.multiplyScalar(distanceToPlane));

      const positionsAttr = particles.geometry.attributes.position.array as Float32Array;
      const linePositions: number[] = [];

      for (let i = 0; i < particleCount; i++) {
        if (isMouseMoving) {
          const dxMouse = positionsAttr[i * 3] - cursorPosition.x;
          const dyMouse = positionsAttr[i * 3 + 1] - cursorPosition.y;
          const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);

          if (distMouse < 4.0) {
            const force = (4.0 - distMouse) * 0.04;
            velocities[i].x += (dxMouse / distMouse) * force;
            velocities[i].y += (dyMouse / distMouse) * force;
          }
        }

        velocities[i].x += (originalPositions[i * 3] - positionsAttr[i * 3]) * 0.002;
        velocities[i].y += (originalPositions[i * 3 + 1] - positionsAttr[i * 3 + 1]) * 0.002;
        velocities[i].z += (originalPositions[i * 3 + 2] - positionsAttr[i * 3 + 2]) * 0.002;

        positionsAttr[i * 3] += velocities[i].x;
        positionsAttr[i * 3 + 1] += velocities[i].y;
        positionsAttr[i * 3 + 2] += velocities[i].z;

        velocities[i].x *= 0.90;
        velocities[i].y *= 0.90;
        velocities[i].z *= 0.90;

        for (let j = i + 1; j < particleCount; j++) {
          const dx = positionsAttr[i * 3] - positionsAttr[j * 3];
          const dy = positionsAttr[i * 3 + 1] - positionsAttr[j * 3 + 1];
          const dz = positionsAttr[i * 3 + 2] - positionsAttr[j * 3 + 2];
          const distNodes = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (distNodes < 2.5) {
            linePositions.push(
              positionsAttr[i * 3], positionsAttr[i * 3 + 1], positionsAttr[i * 3 + 2],
              positionsAttr[j * 3], positionsAttr[j * 3 + 1], positionsAttr[j * 3 + 2]
            );
          }
        }
      }

      particles.geometry.attributes.position.needsUpdate = true;
      linesMesh.geometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(linePositions, 3)
      );

      scene.rotation.y += 0.0003;
      scene.rotation.x += 0.0001;

      renderer.render(scene, camera);
    };

    animate();

    // 5. Dynamic Resize Listener — keeps canvas matching viewport
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(frameId);
      clearTimeout(mouseTimeout);
      container.removeChild(renderer.domElement);
      geometry.dispose();
      material.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  // Fix 1: CSS — fixed, inset: 0, 100dvh, z-index: -1
  return <div ref={mountRef} style={{ width: '100%', height: '100%', background: 'rgba(0,0,0,0.9)' }} />;
}

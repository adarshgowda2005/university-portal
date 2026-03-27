"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function ParticleBackground() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // Setup scene
    const scene = new THREE.Scene();
    
    // Transparent background to blend with Next.js page
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    // Animation Style: Floating Knowledge Particles
    // Colors: Deep Blue & Neon Accents (matching a premium academic look)
    const geometry = new THREE.SphereGeometry(0.1, 16, 16);
    const material = new THREE.MeshStandardMaterial({ 
        color: 0x007AFF, 
        emissive: 0x007AFF, 
        emissiveIntensity: 0.5,
        roughness: 0.2,
        metalness: 0.8
    });

    // Add lighting for the material
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    // Logic: Create 150 particles that "bubble" up and fade
    const particles = new THREE.Group();
    for (let i = 0; i < 150; i++) {
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(
            (Math.random() - 0.5) * 15,
            (Math.random() - 0.5) * 15,
            (Math.random() - 0.5) * 10 - 5 // Spread in Z space
        );
        particles.add(mesh);
    }
    
    scene.add(particles);

    camera.position.z = 5;

    // Handle resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    // Animation Loop: Bubbling effect
    let frameId: number;
    const animate = () => {
        frameId = requestAnimationFrame(animate);
        
        particles.children.forEach((p: THREE.Object3D) => {
            p.position.y += 0.01; // Floating up
            if (p.position.y > 7) p.position.y = -7; // Reset position
            p.rotation.x += 0.01;
            p.rotation.y += 0.01;
        });

        renderer.render(scene, camera);
    };
    
    animate();

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(frameId);
      if (mountRef.current) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        mountRef.current.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 -z-10 pointer-events-none overflow-hidden" />;
}

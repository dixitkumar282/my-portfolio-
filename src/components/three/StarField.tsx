"use client";
import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

function Stars() {
  const ref = useRef<THREE.Points>(null!);
  const mouseRef = useRef({ x: 0, y: 0 });

  // Generate random star positions
  const positions = useMemo(() => {
    const pos = new Float32Array(6000 * 3);
    for (let i = 0; i < 6000; i++) {
      const r = Math.random() * 2 + 0.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3]     = r * Math.sin(phi) * Math.cos(theta) * 3;
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 3;
      pos[i * 3 + 2] = r * Math.cos(phi) * 3;
    }
    return pos;
  }, []);

  // Track mouse for parallax
  if (typeof window !== "undefined") {
    window.addEventListener("mousemove", (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth  - 0.5) * 0.4;
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 0.4;
    }, { passive: true });
  }

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    // Slow rotation
    ref.current.rotation.x += 0.00015;
    ref.current.rotation.y += 0.00010;
    // Mouse parallax
    ref.current.rotation.x += (mouseRef.current.y * 0.1 - ref.current.rotation.x) * 0.05;
    ref.current.rotation.y += (mouseRef.current.x * 0.1 - ref.current.rotation.y) * 0.05;
    // Subtle breathing scale
    ref.current.scale.setScalar(1 + Math.sin(t * 0.3) * 0.01);
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        color="#818cf8"
        size={0.008}
        sizeAttenuation
        depthWrite={false}
        transparent
        opacity={0.85}
      />
    </Points>
  );
}

export default function StarField() {
  return (
    <Canvas
      camera={{ position: [0, 0, 1], fov: 75 }}
      style={{ width: "100%", height: "100%" }}
      gl={{ antialias: false, alpha: true }}
    >
      <Stars />
    </Canvas>
  );
}

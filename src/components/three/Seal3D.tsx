"use client";

import * as React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group } from "three";

function SealMesh({ spin }: { spin: boolean }) {
  const ref = React.useRef<Group>(null);

  useFrame((_, delta) => {
    if (!ref.current || !spin) return;
    ref.current.rotation.y += delta * 0.18;
    ref.current.rotation.x = 0.18;
  });

  return (
    <group ref={ref}>
      {/* Anneau métallique doré */}
      <mesh>
        <torusGeometry args={[1, 0.16, 48, 120]} />
        <meshPhysicalMaterial
          color="#E4B351"
          metalness={0.9}
          roughness={0.32}
          clearcoat={0.6}
          clearcoatRoughness={0.3}
        />
      </mesh>
      {/* Disque central */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.86, 0.86, 0.08, 64]} />
        <meshStandardMaterial color="#0E1A33" metalness={0.5} roughness={0.5} />
      </mesh>
      {/* Bouclier stylisé (forme extrudée simple) */}
      <mesh position={[0, 0, 0.09]}>
        <circleGeometry args={[0.5, 48]} />
        <meshStandardMaterial
          color="#E4B351"
          metalness={0.85}
          roughness={0.4}
        />
      </mesh>
    </group>
  );
}

export default function Seal3D({ spin = true }: { spin?: boolean }) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 3.4], fov: 34 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      style={{ display: "block" }}
    >
      <ambientLight intensity={0.45} />
      <directionalLight
        position={[3, 4, 5]}
        intensity={1.7}
        color="#F2CF7A"
      />
      <pointLight position={[-4, -2, 2]} intensity={0.6} color="#4F6EA8" />
      <SealMesh spin={spin} />
    </Canvas>
  );
}

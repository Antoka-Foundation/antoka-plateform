"use client";

import * as React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group } from "three";

function Seal({ float }: { float: boolean }) {
  const group = React.useRef<Group>(null);

  useFrame((state, delta) => {
    if (!group.current) return;
    if (float) {
      group.current.rotation.y += delta * 0.22;
      const t = state.clock.elapsedTime;
      group.current.position.y = Math.sin(t * 0.9) * 0.05;
      group.current.rotation.x = 0.16 + Math.sin(t * 0.6) * 0.06;
    } else {
      group.current.rotation.y = 0.35;
      group.current.rotation.x = 0.16;
    }
  });

  return (
    <group ref={group}>
      {/* Anneau extérieur métallique */}
      <mesh>
        <torusGeometry args={[1, 0.13, 48, 180]} />
        <meshPhysicalMaterial
          color="#E4B351"
          metalness={0.95}
          roughness={0.28}
          clearcoat={0.7}
          clearcoatRoughness={0.25}
          emissive="#3a2a08"
          emissiveIntensity={0.35}
        />
      </mesh>
      {/* Deuxième anneau fin */}
      <mesh>
        <torusGeometry args={[0.82, 0.02, 24, 180]} />
        <meshStandardMaterial color="#F2CF7A" metalness={0.9} roughness={0.4} />
      </mesh>
      {/* Disque central sombre */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.8, 0.8, 0.14, 96]} />
        <meshStandardMaterial color="#0E1A33" metalness={0.6} roughness={0.55} />
      </mesh>
      {/* Emblème Λ (deux barres en relief) */}
      <mesh position={[-0.17, 0.02, 0.11]} rotation={[0, 0, 0.42]}>
        <boxGeometry args={[0.11, 0.74, 0.09]} />
        <meshPhysicalMaterial
          color="#E4B351"
          metalness={0.9}
          roughness={0.3}
          clearcoat={0.5}
        />
      </mesh>
      <mesh position={[0.17, 0.02, 0.11]} rotation={[0, 0, -0.42]}>
        <boxGeometry args={[0.11, 0.74, 0.09]} />
        <meshPhysicalMaterial
          color="#E4B351"
          metalness={0.9}
          roughness={0.3}
          clearcoat={0.5}
        />
      </mesh>
    </group>
  );
}

export default function Seal3D({ float = true }: { float?: boolean }) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 3.4], fov: 34 }}
      gl={{ antialias: true, powerPreference: "high-performance", alpha: true }}
      style={{ display: "block" }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[4, 6, 4]}
        intensity={1.9}
        color="#F8D99A"
      />
      <directionalLight
        position={[-5, -1, -3]}
        intensity={0.9}
        color="#5b76b8"
      />
      <Seal float={float} />
    </Canvas>
  );
}

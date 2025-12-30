"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Float,
  MeshDistortMaterial,
  Stars,
} from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

/* ================= SKILL NODE ================= */
function SkillNode({
  position,
  color,
  scale = 0.35,
}: {
  position: [number, number, number];
  color: string;
  scale?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.25;
    ref.current.rotation.y = state.clock.elapsedTime * 0.35;
  });

  return (
    <Float speed={1.2} floatIntensity={0.8}>
      <mesh ref={ref} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.75}
          metalness={1}
          roughness={0.2}
        />
      </mesh>
    </Float>
  );
}

/* ================= CORNER CORE (BACKGROUND) ================= */
function BackgroundCore({
  position,
}: {
  position: [number, number, number];
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.08;
  });

  return (
    <mesh ref={ref} position={position} scale={1.2}>
      <sphereGeometry args={[1, 48, 48]} />
      <MeshDistortMaterial
        color="#7c3aed"
        emissive="#7c3aed"
        emissiveIntensity={0.25}
        distort={0.15}
        speed={0.8}
        roughness={0.35}
        metalness={0.9}
      />
    </mesh>
  );
}

/* ================= MAIN SCENE ================= */
export default function Scene3D() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 55 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        {/* DARK BACKGROUND */}
        <color attach="background" args={["#020617"]} />

        {/* LIGHTING */}
        <ambientLight intensity={0.45} />

        <directionalLight
          position={[0, 6, 6]}
          intensity={0.8}
          color="#ffffff"
        />

        <pointLight position={[6, 6, 6]} intensity={1.2} color="#a855f7" />
        <pointLight position={[-6, -6, -6]} intensity={0.8} color="#06b6d4" />

        {/* STAR FIELD */}
        <Stars
          radius={90}
          depth={50}
          count={2200}
          factor={4}
          saturation={0}
          fade={false}
        />

        {/* ================= SIDE & CORNER ELEMENTS ================= */}

        {/* TOP LEFT */}
        <SkillNode position={[-4.8, 3, -3]} color="#3b82f6" />

        {/* TOP RIGHT */}
        <SkillNode position={[4.6, 3.2, -4]} color="#22c55e" />

        {/* LEFT SIDE */}
        <SkillNode position={[-5.4, 0.4, -5]} color="#ec4899" />

        {/* RIGHT SIDE */}
        <SkillNode position={[5.2, -0.2, -6]} color="#f59e0b" />

        {/* BOTTOM LEFT */}
        <SkillNode position={[-4.4, -3.5, -4]} color="#8b5cf6" />

        {/* BOTTOM RIGHT */}
        <SkillNode position={[4.8, -3.3, -5]} color="#06b6d4" />

        {/* FAR BACK – SUBTLE CORE (NOT CENTER) */}
        <BackgroundCore position={[0, -2, -11]} />

        {/* CONTROLS */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.15}
        />
      </Canvas>
    </div>
  );
}

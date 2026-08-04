"use client";

import React, { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

function InteractiveParticleField() {
  const pointsRef = useRef<THREE.Points>(null!);
  const meshRef = useRef<THREE.Mesh>(null!);
  const wireframeRef = useRef<THREE.Mesh>(null!);
  
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: -(e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Generate particle positions
  const count = 1200;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 3.5 + Math.random() * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      
      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi);
    }
    return pos;
  }, [count]);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.x += delta * 0.05;
      pointsRef.current.rotation.y += delta * 0.08;
      
      // Mouse interaction parallax
      pointsRef.current.rotation.x += (mouse.y * 0.2 - pointsRef.current.rotation.x) * 0.05;
      pointsRef.current.rotation.y += (mouse.x * 0.2 - pointsRef.current.rotation.y) * 0.05;
    }

    if (meshRef.current) {
      meshRef.current.rotation.x -= delta * 0.1;
      meshRef.current.rotation.y -= delta * 0.15;
    }

    if (wireframeRef.current) {
      wireframeRef.current.rotation.y += delta * 0.12;
      wireframeRef.current.rotation.z += delta * 0.06;
    }
  });

  return (
    <group>
      {/* Ambient and glowing lights */}
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#3b82f6" />
      <pointLight position={[-10, -10, -10]} intensity={0.8} color="#60a5fa" />
      <directionalLight position={[0, 5, 5]} intensity={1} color="#3b82f6" />

      {/* Floating 3D Cyber Core TorusKnot */}
      <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
        <mesh ref={meshRef} position={[2, 0, -1]}>
          <torusKnotGeometry args={[1.5, 0.35, 128, 32]} />
          <meshStandardMaterial
            color="#1e3a8a"
            emissive="#3b82f6"
            emissiveIntensity={0.6}
            roughness={0.2}
            metalness={0.8}
            wireframe={true}
            transparent={true}
            opacity={0.45}
          />
        </mesh>
      </Float>

      {/* Outer Floating Ring Mesh */}
      <Float speed={1.5} rotationIntensity={1} floatIntensity={1.5}>
        <mesh ref={wireframeRef} position={[2, 0, -1]}>
          <icosahedronGeometry args={[2.8, 2]} />
          <meshBasicMaterial
            color="#60a5fa"
            wireframe={true}
            transparent={true}
            opacity={0.15}
          />
        </mesh>
      </Float>

      {/* Interactive Glowing Particles */}
      <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#60a5fa"
          size={0.045}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.75}
        />
      </Points>
    </group>
  );
}

export default function HeroCanvas3D() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null;
  }

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-80">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ width: "100%", height: "100%" }}
      >
        <InteractiveParticleField />
      </Canvas>
    </div>
  );
}

"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const FloatingShape = ({ color, position }: { color: string; position: [number, number, number] }) => {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    meshRef.current.rotation.x = t * 0.15;
    meshRef.current.rotation.y = t * 0.18;
    meshRef.current.position.y = position[1] + Math.sin(t + position[0]) * 0.35;
  });

  return (
    <mesh ref={meshRef} position={position} castShadow receiveShadow>
      <dodecahedronGeometry args={[0.9, 0]} />
      <meshStandardMaterial
        color={color}
        roughness={0.2}
        metalness={0.8}
        emissive={color}
        emissiveIntensity={0.35}
        wireframe
      />
    </mesh>
  );
};

const Particles = () => {
  const count = 600;
  const positions = useMemo(() => {
    const array = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      array[i * 3] = (Math.random() - 0.5) * 15;
      array[i * 3 + 1] = (Math.random() - 0.5) * 10;
      array[i * 3 + 2] = (Math.random() - 0.5) * 15;
    }
    return array;
  }, [count]);

  const pointsRef = useRef<THREE.Points>(null!);
  useFrame(({ clock }) => {
    pointsRef.current.rotation.y = clock.elapsedTime * 0.03;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#22d3ee" sizeAttenuation opacity={0.55} transparent />
    </points>
  );
};

const ThreeScene = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 9], fov: 45 }} gl={{ alpha: true }}>
        <color attach="background" args={["#050508"]} />
        <ambientLight intensity={0.25} />
        <pointLight position={[6, 6, 6]} intensity={1.2} color="#22d3ee" />
        <pointLight position={[-6, -4, -6]} intensity={0.8} color="#a855f7" />
        <Particles />
        <FloatingShape color="#22d3ee" position={[-2.2, 0.6, -2]} />
        <FloatingShape color="#a855f7" position={[2.5, -0.4, 1.5]} />
        <FloatingShape color="#60a5fa" position={[0, 1.4, 3]} />
        <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
      </Canvas>
    </div>
  );
};

export default ThreeScene;



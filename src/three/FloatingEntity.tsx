import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Float, MeshWobbleMaterial } from '@react-three/drei';
import * as THREE from 'three';

export default function FloatingEntity() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.x = Math.cos(t / 4) / 4;
    meshRef.current.rotation.y = Math.sin(t / 4) / 4;
    meshRef.current.rotation.z = Math.sin(t / 4) / 4;
    meshRef.current.position.y = Math.sin(t / 2) / 4;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef}>
        <octahedronGeometry args={[1.5, 2]} />
        <MeshDistortMaterial
          color="#FF8AFD"
          speed={2}
          distort={0.4}
          radius={1}
          emissive="#FF4081"
          emissiveIntensity={0.5}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      <mesh scale={1.1}>
        <octahedronGeometry args={[1.5, 2]} />
        <meshBasicMaterial color="#00FFFF" wireframe transparent opacity={0.2} />
      </mesh>
    </Float>
  );
}

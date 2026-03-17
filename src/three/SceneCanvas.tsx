import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei';
import FloatingEntity from './FloatingEntity';
import ParticlesField from './ParticlesField';

export default function SceneCanvas() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#FF4081" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00FFFF" />
        <spotLight position={[0, 5, 0]} intensity={0.5} color="#FFFF00" />
        
        <FloatingEntity />
        <ParticlesField />
        
        <Environment preset="night" />
        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          autoRotate 
          autoRotateSpeed={0.5}
          makeDefault
        />
      </Canvas>
    </div>
  );
}

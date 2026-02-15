import { Suspense, useRef } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Html } from '@react-three/drei';
import * as THREE from 'three';
import { Vessel } from '@/types/vessel';
import truckImage from '@/assets/truck-3d-branded.png';

interface TruckModelProps {
  vessel: Vessel | null;
}

// 3D Truck representation using planes and boxes
const TruckModel = ({ vessel }: TruckModelProps) => {
  const groupRef = useRef<THREE.Group>(null);
  
  // Subtle floating animation
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.03;
    }
  });

  const hasAlert = vessel?.sos || vessel?.flame;
  const cargoColor = hasAlert ? '#ef4444' : '#dc2626';
  const cabColor = '#2563eb';

  return (
    <group ref={groupRef} rotation={[0, -0.5, 0]}>
      {/* Ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.8, 0]} receiveShadow>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#374151" opacity={0.3} transparent />
      </mesh>

      {/* Road markings */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.79, 0]}>
        <planeGeometry args={[0.1, 4]} />
        <meshStandardMaterial color="#fbbf24" />
      </mesh>

      {/* Chassis */}
      <mesh position={[0, -0.4, 0]} castShadow>
        <boxGeometry args={[4, 0.15, 1.2]} />
        <meshStandardMaterial color="#1f2937" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Cargo Container */}
      <mesh position={[-0.5, 0.3, 0]} castShadow>
        <boxGeometry args={[2.5, 1.3, 1.4]} />
        <meshStandardMaterial 
          color={cargoColor} 
          metalness={0.1} 
          roughness={0.6}
        />
      </mesh>
      
      {/* Cargo Container Roof Shine */}
      <mesh position={[-0.5, 0.96, 0]} castShadow>
        <boxGeometry args={[2.5, 0.02, 1.4]} />
        <meshStandardMaterial 
          color="#b91c1c" 
          metalness={0.4} 
          roughness={0.3}
        />
      </mesh>

      {/* Cargo vertical lines */}
      {[-1.4, -0.8, -0.2, 0.4].map((x, i) => (
        <mesh key={i} position={[x, 0.3, 0.71]} castShadow>
          <boxGeometry args={[0.02, 1.2, 0.01]} />
          <meshStandardMaterial color="#991b1b" />
        </mesh>
      ))}

      {/* Cab */}
      <mesh position={[1.5, 0.2, 0]} castShadow>
        <boxGeometry args={[1.3, 1.1, 1.3]} />
        <meshStandardMaterial color={cabColor} metalness={0.3} roughness={0.4} />
      </mesh>

      {/* Cab Roof */}
      <mesh position={[1.5, 0.8, 0]} castShadow>
        <boxGeometry args={[1.3, 0.15, 1.3]} />
        <meshStandardMaterial color="#3b82f6" metalness={0.4} roughness={0.3} />
      </mesh>

      {/* Windshield */}
      <mesh position={[2.1, 0.25, 0]} rotation={[0, 0, -0.15]} castShadow>
        <boxGeometry args={[0.05, 0.8, 1.1]} />
        <meshStandardMaterial 
          color="#93c5fd" 
          metalness={0.9} 
          roughness={0.1}
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Side Windows */}
      <mesh position={[1.4, 0.35, 0.66]} castShadow>
        <boxGeometry args={[0.6, 0.5, 0.02]} />
        <meshStandardMaterial color="#bfdbfe" metalness={0.8} roughness={0.1} transparent opacity={0.6} />
      </mesh>
      <mesh position={[1.4, 0.35, -0.66]} castShadow>
        <boxGeometry args={[0.6, 0.5, 0.02]} />
        <meshStandardMaterial color="#bfdbfe" metalness={0.8} roughness={0.1} transparent opacity={0.6} />
      </mesh>

      {/* Headlights */}
      <mesh position={[2.15, -0.1, 0.4]}>
        <boxGeometry args={[0.05, 0.15, 0.2]} />
        <meshStandardMaterial color="#fef08a" emissive="#fef08a" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[2.15, -0.1, -0.4]}>
        <boxGeometry args={[0.05, 0.15, 0.2]} />
        <meshStandardMaterial color="#fef08a" emissive="#fef08a" emissiveIntensity={0.5} />
      </mesh>

      {/* Grille */}
      <mesh position={[2.16, -0.15, 0]} castShadow>
        <boxGeometry args={[0.02, 0.3, 0.6]} />
        <meshStandardMaterial color="#1f2937" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Front Bumper */}
      <mesh position={[2.2, -0.35, 0]} castShadow>
        <boxGeometry args={[0.15, 0.12, 1.4]} />
        <meshStandardMaterial color="#374151" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Rear Wheels - Left */}
      <mesh position={[-1.3, -0.5, 0.7]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.35, 0.35, 0.25, 24]} />
        <meshStandardMaterial color="#1f2937" roughness={0.9} />
      </mesh>
      <mesh position={[-1.3, -0.5, 0.7]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.26, 8]} />
        <meshStandardMaterial color="#6b7280" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Rear Wheels - Left Inner */}
      <mesh position={[-0.7, -0.5, 0.7]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.35, 0.35, 0.25, 24]} />
        <meshStandardMaterial color="#1f2937" roughness={0.9} />
      </mesh>
      <mesh position={[-0.7, -0.5, 0.7]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.26, 8]} />
        <meshStandardMaterial color="#6b7280" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Rear Wheels - Right */}
      <mesh position={[-1.3, -0.5, -0.7]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.35, 0.35, 0.25, 24]} />
        <meshStandardMaterial color="#1f2937" roughness={0.9} />
      </mesh>
      <mesh position={[-1.3, -0.5, -0.7]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.26, 8]} />
        <meshStandardMaterial color="#6b7280" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Rear Wheels - Right Inner */}
      <mesh position={[-0.7, -0.5, -0.7]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.35, 0.35, 0.25, 24]} />
        <meshStandardMaterial color="#1f2937" roughness={0.9} />
      </mesh>
      <mesh position={[-0.7, -0.5, -0.7]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.26, 8]} />
        <meshStandardMaterial color="#6b7280" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Front Wheels */}
      <mesh position={[1.6, -0.5, 0.7]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.35, 0.35, 0.25, 24]} />
        <meshStandardMaterial color="#1f2937" roughness={0.9} />
      </mesh>
      <mesh position={[1.6, -0.5, 0.7]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.26, 8]} />
        <meshStandardMaterial color="#6b7280" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[1.6, -0.5, -0.7]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.35, 0.35, 0.25, 24]} />
        <meshStandardMaterial color="#1f2937" roughness={0.9} />
      </mesh>
      <mesh position={[1.6, -0.5, -0.7]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.26, 8]} />
        <meshStandardMaterial color="#6b7280" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Side Mirrors */}
      <mesh position={[1.9, 0.4, 0.75]} castShadow>
        <boxGeometry args={[0.15, 0.08, 0.1]} />
        <meshStandardMaterial color="#1f2937" />
      </mesh>
      <mesh position={[1.9, 0.4, -0.75]} castShadow>
        <boxGeometry args={[0.15, 0.08, 0.1]} />
        <meshStandardMaterial color="#1f2937" />
      </mesh>

      {/* Exhaust Pipe */}
      <mesh position={[1.0, 0.7, 0.65]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.4, 12]} />
        <meshStandardMaterial color="#4b5563" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* License Plate */}
      <mesh position={[2.17, -0.2, 0]}>
        <boxGeometry args={[0.02, 0.12, 0.4]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
    </group>
  );
};

// Loading fallback
const LoadingSpinner = () => (
  <Html center>
    <div className="flex flex-col items-center gap-2">
      <div className="w-8 h-8 border-2 border-fleet-primary border-t-transparent rounded-full animate-spin" />
      <span className="text-xs text-muted-foreground">Loading 3D Model...</span>
    </div>
  </Html>
);

interface Truck3DViewerProps {
  vessel: Vessel | null;
}

const Truck3DViewer = ({ vessel }: Truck3DViewerProps) => {
  return (
    <div className="w-full h-full relative">
      <Canvas
        shadows
        camera={{ position: [5, 3, 5], fov: 45 }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={<LoadingSpinner />}>
          {/* Lighting */}
          <ambientLight intensity={0.4} />
          <directionalLight
            position={[10, 10, 5]}
            intensity={1}
            castShadow
            shadow-mapSize={[2048, 2048]}
          />
          <directionalLight position={[-5, 5, -5]} intensity={0.3} />
          <pointLight position={[0, 5, 0]} intensity={0.2} />

          {/* Environment for reflections */}
          <Environment preset="city" />

          {/* Truck Model */}
          <TruckModel vessel={vessel} />

          {/* Ground shadow */}
          <ContactShadows
            position={[0, -0.8, 0]}
            opacity={0.4}
            scale={10}
            blur={2}
            far={4}
          />

          {/* Orbit Controls - Tesla-like smooth rotation */}
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            minDistance={3}
            maxDistance={10}
            minPolarAngle={Math.PI / 6}
            maxPolarAngle={Math.PI / 2.2}
            autoRotate
            autoRotateSpeed={0.5}
            dampingFactor={0.05}
            rotateSpeed={0.5}
          />
        </Suspense>
      </Canvas>

      {/* Control hints */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs text-muted-foreground bg-background/60 backdrop-blur px-3 py-1 rounded-full">
        Drag to rotate • Scroll to zoom
      </div>
    </div>
  );
};

export default Truck3DViewer;

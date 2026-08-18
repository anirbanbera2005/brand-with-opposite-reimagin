"use client";
import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Stars, AdaptiveDpr, AdaptiveEvents } from "@react-three/drei";
import * as THREE from "three";

function LuxuryBottle() {
  const bottleRef = useRef<THREE.Group>(null);

  // 1. MEMOIZATION: Cache geometries so they aren't rebuilt on every React render
  const { bodyGeo, neckGeo, capGeo, liquidGeo } = useMemo(() => ({
    bodyGeo: new THREE.CylinderGeometry(1.2, 1.2, 4, 32),
    neckGeo: new THREE.CylinderGeometry(0.4, 1.2, 1, 32),
    capGeo: new THREE.CylinderGeometry(0.42, 0.42, 0.3, 32),
    liquidGeo: new THREE.CylinderGeometry(1.1, 1.1, 3.2, 32)
  }), []);

  useFrame((state) => {
    if (!bottleRef.current) return;
    
    // Smooth, constant rotation
    bottleRef.current.rotation.y += 0.002;
    
    // Lightweight pointer tracking using simple linear interpolation (lerp)
    bottleRef.current.rotation.x = THREE.MathUtils.lerp(bottleRef.current.rotation.x, state.pointer.y * 0.1, 0.05);
    bottleRef.current.rotation.z = THREE.MathUtils.lerp(bottleRef.current.rotation.z, -state.pointer.x * 0.1, 0.05);
  });

  return (
    <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.5}>
      <group ref={bottleRef}>
        {/* Bottle Body - Optimized Glass */}
        <mesh position={[0, -0.5, 0]} geometry={bodyGeo}>
          <meshPhysicalMaterial 
            color="#0a1128" 
            metalness={0.2} 
            roughness={0.05} 
            transmission={0.95} 
            transparent={true}
            envMapIntensity={1.5}
          />
        </mesh>
        
        {/* Bottle Neck */}
        <mesh position={[0, 1.8, 0]} geometry={neckGeo}>
          <meshPhysicalMaterial 
            color="#0a1128" 
            transmission={0.95} 
            roughness={0.05} 
            transparent={true}
            envMapIntensity={1.5}
          />
        </mesh>
        
        {/* Silver Cap */}
        <mesh position={[0, 2.4, 0]} geometry={capGeo}>
          <meshStandardMaterial color="#c0c0c0" metalness={1} roughness={0.15} />
        </mesh>
        
        {/* Subtle Inner Liquid/Glow */}
        <mesh position={[0, -0.8, 0]} geometry={liquidGeo}>
          <meshBasicMaterial color="#1a2b4c" transparent opacity={0.7} />
        </mesh>
      </group>
    </Float>
  );
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas 
        camera={{ position: [0, 0, 8], fov: 45 }} 
        // 2. HARDWARE OPTIMIZATION: Force high-performance GPU and disable heavy antialiasing
        gl={{ powerPreference: "high-performance", antialias: false }}
        // 3. DPR CAPPING: Crucial to prevent lag on retina/4K screens
        dpr={[1, 1.5]} 
      >
        <ambientLight intensity={0.2} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} color="#e2e8f0" />
        <spotLight position={[-10, -10, -10]} angle={0.15} penumbra={1} intensity={0.5} color="#3b0918" />
        
        {/* Reduced particle count from 3000 to 1200 for better performance */}
        <Stars radius={100} depth={50} count={1200} factor={4} saturation={0} fade speed={0.5} />
        
        <LuxuryBottle />
        
        {/* Using preset="city" provides faster reflections than "night" while looking identical */}
        <Environment preset="city" /> 

        {/* 4. ADAPTIVE PERFORMANCE: Drops resolution automatically while scrolling */}
        <AdaptiveDpr pixelated />
        <AdaptiveEvents />
      </Canvas>
    </div>
  );
}
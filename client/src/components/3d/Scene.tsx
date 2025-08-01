import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { OrbitControls, Stars, Text3D, Float } from "@react-three/drei";
import * as THREE from "three";
import FloatingElements from "./FloatingElements";

interface SceneProps {
  currentSection: number;
}

export default function Scene({ currentSection }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  // Create enhanced particle system
  const particlesGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(500 * 3);
    
    for (let i = 0; i < 500; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 80;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40;
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geometry;
  }, []);

  const particlesMaterial = useMemo(() => {
    return new THREE.PointsMaterial({
      color: '#60a5fa',
      size: 0.1,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });
  }, []);

  // Enhanced animation loop
  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.1;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.5;
    }
    
    if (particlesRef.current) {
      particlesRef.current.rotation.x += delta * 0.08;
      particlesRef.current.rotation.y += delta * 0.05;
      particlesRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.2) * 2;
    }
  });

  // Dynamic color based on section
  const sectionColors = [
    '#3b82f6', // Home - Blue
    '#8b5cf6', // About - Purple
    '#06b6d4', // Education - Cyan
    '#10b981', // Skills - Green
    '#f59e0b', // Projects - Amber
    '#ef4444', // Certifications - Red
    '#f97316', // Achievements - Orange
    '#ec4899', // Contact - Pink
  ];

  const currentColor = sectionColors[currentSection] || '#3b82f6';

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.4} color={currentColor} />
      <directionalLight
        position={[10, 10, 5]}
        intensity={0.8}
        color={currentColor}
        castShadow
      />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#ffffff" />

      {/* Stars Background */}
      <Stars
        radius={100}
        depth={50}
        count={5000}
        factor={4}
        saturation={0}
        fade
        speed={1}
      />

      {/* Animated Group */}
      <group ref={groupRef}>
        {/* Floating Elements */}
        <FloatingElements currentSection={currentSection} />

        {/* Geometric Shapes */}
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          <mesh position={[-8, 3, -5]} rotation={[0.5, 0, 0]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial 
              color={currentColor} 
              transparent 
              opacity={0.3} 
              wireframe 
            />
          </mesh>
        </Float>

        <Float speed={1.5} rotationIntensity={0.8} floatIntensity={0.3}>
          <mesh position={[8, -2, -3]} rotation={[0, 0.5, 0]}>
            <octahedronGeometry args={[1.5]} />
            <meshStandardMaterial 
              color={currentColor} 
              transparent 
              opacity={0.4} 
              emissive={currentColor}
              emissiveIntensity={0.1}
            />
          </mesh>
        </Float>

        <Float speed={3} rotationIntensity={0.3} floatIntensity={0.8}>
          <mesh position={[0, 5, -8]} rotation={[1, 0, 0]}>
            <torusGeometry args={[2, 0.5, 8, 16]} />
            <meshStandardMaterial 
              color={currentColor} 
              transparent 
              opacity={0.2} 
              wireframe 
            />
          </mesh>
        </Float>

        {/* Additional floating objects */}
        <Float speed={4} rotationIntensity={0.6} floatIntensity={1.2}>
          <mesh position={[-12, 2, -6]} rotation={[0.5, 0.5, 0]}>
            <dodecahedronGeometry args={[1.2]} />
            <meshStandardMaterial 
              color={currentColor} 
              transparent 
              opacity={0.3} 
              emissive={currentColor}
              emissiveIntensity={0.2}
            />
          </mesh>
        </Float>

        <Float speed={2.5} rotationIntensity={0.4} floatIntensity={0.9}>
          <mesh position={[12, -3, -4]} rotation={[0, 1, 0.5]}>
            <icosahedronGeometry args={[0.8]} />
            <meshStandardMaterial 
              color={currentColor} 
              transparent 
              opacity={0.4} 
              wireframe 
            />
          </mesh>
        </Float>

        <Float speed={1.8} rotationIntensity={0.7} floatIntensity={0.6}>
          <mesh position={[-6, -4, -2]} rotation={[0.8, 0, 0.3]}>
            <tetrahedronGeometry args={[1.5]} />
            <meshStandardMaterial 
              color={currentColor} 
              transparent 
              opacity={0.25} 
              emissive={currentColor}
              emissiveIntensity={0.15}
            />
          </mesh>
        </Float>

        <Float speed={3.5} rotationIntensity={0.8} floatIntensity={1.1}>
          <mesh position={[6, 6, -5]} rotation={[0.3, 0.8, 0]}>
            <cylinderGeometry args={[0.5, 1, 2, 8]} />
            <meshStandardMaterial 
              color={currentColor} 
              transparent 
              opacity={0.35} 
              wireframe 
            />
          </mesh>
        </Float>
      </group>

      {/* Particle System */}
      <points ref={particlesRef} geometry={particlesGeometry} material={particlesMaterial} />

      {/* Camera Controls */}
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        enableRotate={true}
        autoRotate
        autoRotateSpeed={0.5}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 3}
      />
    </>
  );
}

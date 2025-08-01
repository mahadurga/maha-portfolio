import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Text } from "@react-three/drei";
import * as THREE from "three";

interface FloatingElementsProps {
  currentSection: number;
}

export default function FloatingElements({ currentSection }: FloatingElementsProps) {
  const groupRef = useRef<THREE.Group>(null);
  
  // Create enhanced floating geometric elements
  const elements = useMemo(() => {
    const count = 25;
    const positions = [];
    const rotations = [];
    const scales = [];
    const types = [];
    
    for (let i = 0; i < count; i++) {
      positions.push([
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 25
      ]);
      rotations.push([
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      ]);
      scales.push(0.1 + Math.random() * 0.6);
      types.push(Math.floor(Math.random() * 6)); // 6 different geometry types
    }
    
    return { positions, rotations, scales, types };
  }, []);

  // Section-based colors and themes
  const sectionThemes = {
    0: { color: '#3b82f6', emissive: '#1e40af' }, // Home - Blue
    1: { color: '#8b5cf6', emissive: '#7c3aed' }, // About - Purple
    2: { color: '#06b6d4', emissive: '#0891b2' }, // Education - Cyan
    3: { color: '#10b981', emissive: '#059669' }, // Skills - Green
    4: { color: '#f59e0b', emissive: '#d97706' }, // Projects - Amber
    5: { color: '#ef4444', emissive: '#dc2626' }, // Certifications - Red
    6: { color: '#f97316', emissive: '#ea580c' }, // Achievements - Orange
    7: { color: '#ec4899', emissive: '#db2777' }, // Contact - Pink
  };

  const currentTheme = sectionThemes[currentSection as keyof typeof sectionThemes] || sectionThemes[0];

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.08;
      groupRef.current.rotation.x += delta * 0.03;
      
      // Enhanced bobbing motion with multiple wave frequencies
      groupRef.current.position.y = 
        Math.sin(state.clock.elapsedTime * 0.5) * 0.3 +
        Math.sin(state.clock.elapsedTime * 1.2) * 0.1;
      
      groupRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.5;
    }
  });

  return (
    <group ref={groupRef}>
      {elements.positions.map((position, index) => (
        <Float
          key={index}
          speed={1.5 + index * 0.15}
          rotationIntensity={0.6 + index * 0.1}
          floatIntensity={0.4 + index * 0.15}
        >
          <mesh
            position={position as [number, number, number]}
            rotation={elements.rotations[index] as [number, number, number]}
            scale={elements.scales[index]}
          >
            {/* Enhanced geometry variety */}
            {elements.types[index] === 0 && <boxGeometry args={[1, 1, 1]} />}
            {elements.types[index] === 1 && <sphereGeometry args={[0.8, 12, 12]} />}
            {elements.types[index] === 2 && <octahedronGeometry args={[0.9]} />}
            {elements.types[index] === 3 && <tetrahedronGeometry args={[1.1]} />}
            {elements.types[index] === 4 && <dodecahedronGeometry args={[0.7]} />}
            {elements.types[index] === 5 && <icosahedronGeometry args={[0.8]} />}
            
            <meshStandardMaterial
              color={currentTheme.color}
              emissive={currentTheme.emissive}
              emissiveIntensity={0.15 + (index % 3) * 0.05}
              transparent
              opacity={0.25 + (index % 4) * 0.1}
              wireframe={index % 3 === 0}
              roughness={0.3}
              metalness={0.2}
            />
          </mesh>
        </Float>
      ))}

      {/* Section-specific decorative elements */}
      {currentSection === 0 && (
        <Float speed={2} rotationIntensity={0.8} floatIntensity={0.5}>
          <Text
            position={[5, 2, -3]}
            fontSize={1}
            color={currentTheme.color}
            anchorX="center"
            anchorY="middle"
          >
            Welcome
          </Text>
        </Float>
      )}

      {currentSection === 3 && (
        <>
          <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.7}>
            <mesh position={[-4, 1, -2]}>
              <cylinderGeometry args={[0.3, 0.3, 2, 6]} />
              <meshStandardMaterial color={currentTheme.color} transparent opacity={0.5} />
            </mesh>
          </Float>
        </>
      )}

      {currentSection === 4 && (
        <Float speed={2.5} rotationIntensity={0.6} floatIntensity={0.4}>
          <mesh position={[3, -1, -4]} rotation={[Math.PI / 4, 0, Math.PI / 4]}>
            <coneGeometry args={[0.8, 2, 8]} />
            <meshStandardMaterial color={currentTheme.color} transparent opacity={0.4} />
          </mesh>
        </Float>
      )}

      {currentSection === 6 && (
        <>
          {/* Trophy-like elements for achievements */}
          <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.6}>
            <mesh position={[2, 3, -5]}>
              <sphereGeometry args={[0.5, 8, 8]} />
              <meshStandardMaterial 
                color="#ffd700" 
                emissive="#ffed4e" 
                emissiveIntensity={0.2}
                transparent 
                opacity={0.7} 
              />
            </mesh>
          </Float>
        </>
      )}

      {currentSection === 7 && (
        <>
          {/* Heart shapes for contact */}
          {[...Array(3)].map((_, i) => (
            <Float key={i} speed={2 + i * 0.3} rotationIntensity={0.2} floatIntensity={0.8}>
              <mesh position={[i * 2 - 2, i - 1, -6 - i]}>
                <sphereGeometry args={[0.3, 8, 8]} />
                <meshStandardMaterial 
                  color="#ec4899" 
                  emissive="#f43f5e" 
                  emissiveIntensity={0.2}
                  transparent 
                  opacity={0.6} 
                />
              </mesh>
            </Float>
          ))}
        </>
      )}
    </group>
  );
}

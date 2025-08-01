import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

interface Icon3DProps {
  type: "home" | "about" | "education" | "skills" | "projects" | "certifications" | "achievements" | "contact";
  position?: [number, number, number];
  scale?: number;
  animated?: boolean;
}

export default function Icon3D({ type, position = [0, 0, 0], scale = 1, animated = true }: Icon3DProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current && animated) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  const getIconGeometry = () => {
    switch (type) {
      case "home":
        return (
          <group>
            {/* House base */}
            <mesh position={[0, -0.2, 0]}>
              <boxGeometry args={[1, 0.8, 1]} />
              <meshStandardMaterial color="#3b82f6" />
            </mesh>
            {/* Roof */}
            <mesh position={[0, 0.4, 0]} rotation={[0, Math.PI / 4, 0]}>
              <coneGeometry args={[0.8, 0.6, 4]} />
              <meshStandardMaterial color="#ef4444" />
            </mesh>
          </group>
        );

      case "about":
        return (
          <group>
            {/* Person silhouette */}
            <mesh position={[0, 0.3, 0]}>
              <sphereGeometry args={[0.3, 8, 8]} />
              <meshStandardMaterial color="#8b5cf6" />
            </mesh>
            <mesh position={[0, -0.2, 0]}>
              <cylinderGeometry args={[0.2, 0.4, 0.8, 8]} />
              <meshStandardMaterial color="#8b5cf6" />
            </mesh>
          </group>
        );

      case "education":
        return (
          <group>
            {/* Graduation cap */}
            <mesh position={[0, 0, 0]}>
              <cylinderGeometry args={[0.5, 0.5, 0.1, 8]} />
              <meshStandardMaterial color="#06b6d4" />
            </mesh>
            <mesh position={[0, 0.1, 0]}>
              <boxGeometry args={[1, 0.05, 1]} />
              <meshStandardMaterial color="#06b6d4" />
            </mesh>
            {/* Tassel */}
            <mesh position={[0.4, 0.2, 0]}>
              <sphereGeometry args={[0.1, 6, 6]} />
              <meshStandardMaterial color="#fbbf24" />
            </mesh>
          </group>
        );

      case "skills":
        return (
          <group>
            {/* Gear/cog */}
            <mesh>
              <cylinderGeometry args={[0.4, 0.4, 0.2, 8]} />
              <meshStandardMaterial color="#10b981" />
            </mesh>
            {[...Array(8)].map((_, i) => (
              <mesh
                key={i}
                position={[
                  Math.cos((i * Math.PI * 2) / 8) * 0.5,
                  0,
                  Math.sin((i * Math.PI * 2) / 8) * 0.5
                ]}
              >
                <boxGeometry args={[0.1, 0.3, 0.1]} />
                <meshStandardMaterial color="#10b981" />
              </mesh>
            ))}
          </group>
        );

      case "projects":
        return (
          <group>
            {/* Briefcase */}
            <mesh>
              <boxGeometry args={[0.8, 0.6, 0.3]} />
              <meshStandardMaterial color="#f59e0b" />
            </mesh>
            <mesh position={[0, 0.35, 0]}>
              <boxGeometry args={[0.2, 0.1, 0.1]} />
              <meshStandardMaterial color="#92400e" />
            </mesh>
          </group>
        );

      case "certifications":
        return (
          <group>
            {/* Certificate scroll */}
            <mesh>
              <cylinderGeometry args={[0.05, 0.05, 0.8, 8]} />
              <meshStandardMaterial color="#ef4444" />
            </mesh>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.4, 0.4, 0.05, 8]} />
              <meshStandardMaterial color="#fef3c7" />
            </mesh>
            {/* Ribbon */}
            <mesh position={[0, -0.5, 0]}>
              <boxGeometry args={[0.3, 0.2, 0.02]} />
              <meshStandardMaterial color="#dc2626" />
            </mesh>
          </group>
        );

      case "achievements":
        return (
          <group>
            {/* Trophy */}
            <mesh position={[0, 0.2, 0]}>
              <sphereGeometry args={[0.3, 8, 8]} />
              <meshStandardMaterial color="#fbbf24" />
            </mesh>
            <mesh position={[0, -0.1, 0]}>
              <cylinderGeometry args={[0.2, 0.3, 0.4, 8]} />
              <meshStandardMaterial color="#fbbf24" />
            </mesh>
            <mesh position={[0, -0.4, 0]}>
              <boxGeometry args={[0.5, 0.2, 0.3]} />
              <meshStandardMaterial color="#92400e" />
            </mesh>
            {/* Handles */}
            <mesh position={[-0.4, 0.1, 0]}>
              <torusGeometry args={[0.15, 0.05, 4, 8]} />
              <meshStandardMaterial color="#fbbf24" />
            </mesh>
            <mesh position={[0.4, 0.1, 0]}>
              <torusGeometry args={[0.15, 0.05, 4, 8]} />
              <meshStandardMaterial color="#fbbf24" />
            </mesh>
          </group>
        );

      case "contact":
        return (
          <group>
            {/* Envelope */}
            <mesh>
              <boxGeometry args={[0.8, 0.6, 0.1]} />
              <meshStandardMaterial color="#ec4899" />
            </mesh>
            {/* Envelope flap */}
            <mesh position={[0, 0.15, 0.06]} rotation={[Math.PI / 6, 0, 0]}>
              <boxGeometry args={[0.8, 0.4, 0.02]} />
              <meshStandardMaterial color="#be185d" />
            </mesh>
          </group>
        );

      default:
        return (
          <mesh>
            <boxGeometry args={[0.5, 0.5, 0.5]} />
            <meshStandardMaterial color="#6b7280" />
          </mesh>
        );
    }
  };

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
      <group ref={groupRef} position={position} scale={scale}>
        {getIconGeometry()}
      </group>
    </Float>
  );
}
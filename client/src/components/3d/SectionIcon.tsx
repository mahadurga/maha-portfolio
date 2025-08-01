import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import Icon3D from "./Icon3D";

interface SectionIconProps {
  type: "home" | "about" | "education" | "skills" | "projects" | "certifications" | "achievements" | "contact";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function SectionIcon({ type, size = "md", className = "" }: SectionIconProps) {
  const sizeMap = {
    sm: "w-8 h-8",
    md: "w-12 h-12", 
    lg: "w-16 h-16"
  };

  const scaleMap = {
    sm: 0.8,
    md: 1,
    lg: 1.3
  };

  return (
    <div className={`${sizeMap[size]} ${className}`}>
      <Canvas camera={{ position: [0, 0, 3], fov: 50 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.6} />
          <pointLight position={[2, 2, 2]} intensity={0.8} />
          <pointLight position={[-2, -2, 2]} intensity={0.3} color="#60a5fa" />
          <Icon3D 
            type={type} 
            scale={scaleMap[size]}
            animated={true}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
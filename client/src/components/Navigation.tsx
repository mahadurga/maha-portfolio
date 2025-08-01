import { motion } from "framer-motion";
import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import Icon3D from "./3d/Icon3D";

interface NavigationProps {
  currentSection: number;
  setCurrentSection: (section: number) => void;
}

const navItems = [
  { name: "Home", icon: "home" as const },
  { name: "About", icon: "about" as const },
  { name: "Education", icon: "education" as const },
  { name: "Skills", icon: "skills" as const },
  { name: "Projects", icon: "projects" as const },
  { name: "Certifications", icon: "certifications" as const },
  { name: "Achievements", icon: "achievements" as const },
  { name: "Contact", icon: "contact" as const }
];

export default function Navigation({ currentSection, setCurrentSection }: NavigationProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.nav
      className="fixed top-6 left-1/2 transform -translate-x-1/2 z-30"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
    >
      <motion.div
        className="bg-black/20 backdrop-blur-lg rounded-full px-6 py-3 border border-white/10"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex items-center space-x-4">
          {navItems.map((item, index) => (
            <motion.button
              key={index}
              onClick={() => setCurrentSection(index)}
              className={`relative flex items-center space-x-2 px-3 py-2 rounded-full transition-all duration-300 ${
                currentSection === index
                  ? "bg-white/20 text-white"
                  : "text-gray-400 hover:text-white"
              }`}
              whileHover={{ 
                scale: 1.1,
                rotateZ: [0, -2, 2, 0],
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="w-8 h-8 relative">
                <Canvas camera={{ position: [0, 0, 3], fov: 50 }}>
                  <Suspense fallback={null}>
                    <ambientLight intensity={0.6} />
                    <pointLight position={[2, 2, 2]} intensity={0.8} />
                    <Icon3D 
                      type={item.icon} 
                      scale={currentSection === index ? 1.2 : 1}
                      animated={currentSection === index}
                    />
                  </Suspense>
                </Canvas>
              </div>
              
              <motion.span
                className={`text-sm font-medium transition-all duration-300 ${
                  isHovered || currentSection === index ? "opacity-100 w-auto" : "opacity-0 w-0"
                }`}
                style={{ overflow: "hidden", whiteSpace: "nowrap" }}
              >
                {item.name}
              </motion.span>

              {currentSection === index && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-full"
                  layoutId="activeSection"
                  transition={{ duration: 0.4, ease: "easeOut" }}
                />
              )}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </motion.nav>
  );
}

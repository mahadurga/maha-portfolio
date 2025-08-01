import { motion } from "framer-motion";
import { useState } from "react";

interface NavigationProps {
  currentSection: number;
  setCurrentSection: (section: number) => void;
}

const navItems = [
  { name: "Home", icon: "🏠" },
  { name: "About", icon: "👤" },
  { name: "Education", icon: "🎓" },
  { name: "Skills", icon: "🛠" },
  { name: "Projects", icon: "💼" },
  { name: "Certifications", icon: "📜" },
  { name: "Achievements", icon: "🏆" },
  { name: "Contact", icon: "📩" }
];

export default function Navigation({ currentSection, setCurrentSection }: NavigationProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Only show navigation on home page (section 0)
  if (currentSection !== 0) return null;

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
              <motion.span
                className="text-lg"
                animate={{
                  rotateY: currentSection === index ? [0, 360] : 0,
                  scale: currentSection === index ? [1, 1.2, 1] : 1
                }}
                transition={{ duration: 0.6 }}
              >
                {item.icon}
              </motion.span>
              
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

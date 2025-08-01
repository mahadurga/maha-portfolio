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

  return (
    <motion.nav
      className="fixed top-1/2 right-6 transform -translate-y-1/2 z-30"
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
    >
      <motion.div
        className="bg-black/20 backdrop-blur-lg rounded-2xl px-3 py-4 border border-white/10"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex flex-col items-center space-y-3">
          {navItems.map((item, index) => (
            <motion.button
              key={index}
              onClick={() => setCurrentSection(index)}
              className={`relative group flex flex-col items-center px-2 py-2 rounded-lg transition-all duration-300 ${
                currentSection === index
                  ? "bg-white/20 text-white"
                  : "text-gray-400 hover:text-white"
              }`}
              whileHover={{ 
                scale: 1.1,
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.95 }}
              title={item.name}
            >
              <motion.span
                className="text-xl mb-1"
                animate={{
                  scale: currentSection === index ? [1, 1.2, 1] : 1
                }}
                transition={{ duration: 0.6 }}
              >
                {item.icon}
              </motion.span>
              
              <motion.span
                className={`text-xs font-medium transition-all duration-300 text-center ${
                  isHovered || currentSection === index ? "opacity-100" : "opacity-0"
                }`}
                style={{ 
                  minHeight: isHovered || currentSection === index ? "auto" : "0",
                  overflow: "hidden" 
                }}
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

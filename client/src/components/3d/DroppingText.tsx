import { motion } from "framer-motion";
import { useMemo } from "react";

interface DroppingTextProps {
  text: string;
  className?: string;
  delay?: number;
}

export default function DroppingText({ text, className = "", delay = 0 }: DroppingTextProps) {
  // Split text into words for individual animations
  const words = useMemo(() => text.split(" "), [text]);

  return (
    <div className={`overflow-visible ${className}`}>
      {words.map((word, wordIndex) => (
        <motion.span
          key={wordIndex}
          className="inline-block mr-2"
          initial={{ 
            y: -100, 
            opacity: 0, 
            rotateX: -90,
            scale: 0.5
          }}
          animate={{ 
            y: 0, 
            opacity: 1, 
            rotateX: 0,
            scale: 1
          }}
          transition={{
            type: "spring",
            stiffness: 100,
            damping: 15,
            mass: 0.8,
            delay: delay + wordIndex * 0.1,
            duration: 0.8
          }}
          whileHover={{
            scale: 1.05,
            rotateZ: [0, -2, 2, 0],
            color: "#60a5fa",
            textShadow: "0 0 20px rgba(96, 165, 250, 0.5)",
            transition: { duration: 0.3 }
          }}
        >
          {word.split("").map((char, charIndex) => (
            <motion.span
              key={charIndex}
              className="inline-block"
              initial={{ 
                y: -50, 
                opacity: 0,
                rotateZ: Math.random() * 20 - 10
              }}
              animate={{ 
                y: 0, 
                opacity: 1,
                rotateZ: 0
              }}
              transition={{
                type: "spring",
                stiffness: 150,
                damping: 12,
                delay: delay + wordIndex * 0.1 + charIndex * 0.03,
                duration: 0.6
              }}
              whileHover={{
                y: [-5, 0, -5],
                rotateZ: [0, 10, -10, 0],
                scale: [1, 1.1, 1],
                transition: { 
                  duration: 0.4,
                  repeat: 1,
                  ease: "easeInOut"
                }
              }}
            >
              {char}
            </motion.span>
          ))}
        </motion.span>
      ))}
    </div>
  );
}

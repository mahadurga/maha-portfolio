import { motion } from "framer-motion";
import DroppingText from "../3d/DroppingText";

export default function About() {
  return (
    <div className="w-full max-w-4xl mx-auto text-center">
      <DroppingText 
        text="About Me" 
        className="text-5xl md:text-6xl font-bold text-white mb-12"
        delay={0.2}
      />

      <motion.div
        className="space-y-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        viewport={{ once: false, amount: 0.3 }}
      >
        {[
          "To look for a position in a cutting-edge, competitive setting where I can push my limits and learn more about computer science all the while contributing to the company's dynamism.",
          "Eager to expand my theoretical knowledge and collaborate on exciting projects in a growth-oriented environment."
        ].map((text, index) => (
          <motion.p
            key={index}
            className="text-lg md:text-xl text-gray-300 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.6, 
              delay: 0.8 + index * 0.3,
              ease: [0.25, 0.46, 0.45, 0.94]
            }}
            viewport={{ once: false, amount: 0.5 }}
            whileHover={{
              scale: 1.02,
              transition: { duration: 0.3 }
            }}
          >
            {text}
          </motion.p>
        ))}
      </motion.div>

      {/* Enhanced Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute ${
              i % 4 === 0 ? "w-16 h-16 border-2 border-purple-400/15 rounded-full" :
              i % 4 === 1 ? "w-12 h-12 border border-blue-400/10 rounded-lg rotate-45" :
              i % 4 === 2 ? "w-20 h-20 border border-cyan-400/8 rounded-full" :
              "w-8 h-8 border-2 border-pink-400/20 rounded-sm"
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              rotate: [0, 360],
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.4, 0.1],
              x: [0, Math.sin(i) * 30, 0],
              y: [0, Math.cos(i) * 20, 0],
            }}
            transition={{
              duration: 6 + i * 1.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5
            }}
          />
        ))}
        
        {/* Floating text elements */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`text-${i}`}
            className="absolute text-purple-300/10 text-6xl font-bold select-none"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              transform: `rotate(${Math.random() * 45 - 22.5}deg)`,
            }}
            animate={{
              opacity: [0.05, 0.15, 0.05],
              scale: [1, 1.1, 1],
              rotate: [0, 10, 0],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 1.2
            }}
          >
            {i % 3 === 0 ? "◯" : i % 3 === 1 ? "△" : "◽"}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

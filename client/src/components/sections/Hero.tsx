import { motion } from "framer-motion";
import DroppingText from "../3d/DroppingText";

export default function Hero() {
  return (
    <div className="w-full max-w-6xl mx-auto text-center relative">
      {/* Main Heading with Dropping Animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative z-10"
      >
        <DroppingText 
          text="Hi, I'm Mahadurga" 
          className="text-6xl md:text-8xl font-bold text-white mb-8"
          delay={0.5}
        />
      </motion.div>

      {/* Subtext with Bounce Animation */}
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
          duration: 0.8, 
          delay: 1.2,
          ease: [0.25, 0.46, 0.45, 0.94] 
        }}
        className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed"
      >
        I attend Panimalar Engineering College Chennai City Campus as a CSE student.
      </motion.p>

      {/* CTA Button with Hover Physics */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ 
          duration: 0.6, 
          delay: 1.8,
          ease: "easeOut"
        }}
      >
        <motion.button
          className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-2xl"
          whileHover={{ 
            scale: 1.05,
            rotateZ: [0, -1, 1, 0],
            boxShadow: "0 20px 40px rgba(59, 130, 246, 0.4)",
            transition: { duration: 0.3 }
          }}
          whileTap={{ 
            scale: 0.95,
            transition: { duration: 0.1 }
          }}
          onClick={() => {
            // Add contact scroll or modal logic here
            console.log("Work with me clicked");
          }}
        >
          <motion.span
            className="inline-block"
            whileHover={{
              y: [-2, 0, -2],
              transition: { duration: 0.6, repeat: Infinity }
            }}
          >
            Work with Me
          </motion.span>
        </motion.button>
      </motion.div>

      {/* Enhanced Floating Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full ${
              i % 4 === 0 ? "w-3 h-3 bg-blue-400/30" :
              i % 4 === 1 ? "w-2 h-2 bg-purple-400/25" :
              i % 4 === 2 ? "w-4 h-4 bg-cyan-400/20" :
              "w-1 h-1 bg-pink-400/40"
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30 - i * 5, 0],
              x: [0, Math.sin(i) * 20, 0],
              opacity: [0.3, 0.9, 0.3],
              scale: [1, 1.5, 1],
              rotate: [0, 360, 0],
            }}
            transition={{
              duration: 4 + i * 0.7,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "easeInOut"
            }}
          />
        ))}
        
        {/* Floating geometric shapes */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`shape-${i}`}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          >
            <motion.div
              className={`${
                i % 3 === 0 ? "w-6 h-6 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full" :
                i % 3 === 1 ? "w-4 h-4 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rotate-45" :
                "w-5 h-5 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-sm rotate-12"
              } border border-white/10`}
              animate={{
                y: [0, -40, 0],
                rotate: [0, 180, 360],
                scale: [1, 1.3, 1],
                opacity: [0.2, 0.7, 0.2],
              }}
              transition={{
                duration: 5 + i * 0.8,
                repeat: Infinity,
                delay: i * 0.6,
                ease: "easeInOut"
              }}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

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
        I attend Panimalar Engineering College's Chennai City Campus as a CSE student.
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

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-blue-400/20 rounded-full"
            style={{
              left: `${20 + i * 10}%`,
              top: `${30 + (i % 2) * 20}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.8,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
    </div>
  );
}

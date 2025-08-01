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
          "To look for a position in a cutting-edge, competitive setting where I can push my limits and learn more about computer science — all the while contributing to the company's dynamism.",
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

      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-20 h-20 border border-purple-500/10 rounded-full"
            style={{
              left: `${10 + i * 20}%`,
              top: `${20 + (i % 2) * 40}%`,
            }}
            animate={{
              rotate: [0, 360],
              scale: [1, 1.1, 1],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>
    </div>
  );
}

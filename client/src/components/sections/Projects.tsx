import { motion } from "framer-motion";
import DroppingText from "../3d/DroppingText";

const projectsData = [
  {
    title: "Automated Language Translation System",
    description: "Multilingual translator using NLP and parallel corpora.",
    metrics: "BLEU Score: 0.75",
    tech: ["Python", "NLP Libraries"],
    icon: "🌐"
  },
  {
    title: "AI Cricket Commentary Generator",
    description: "Real-time cricket commentary generator.",
    metrics: "BLEU Score: 0.68",
    tech: ["Python", "Flask", "OpenCV", "YOLOv8"],
    icon: "🏏"
  },
  {
    title: "Employee Management System",
    description: "Full CRUD system using Java Spring Boot.",
    metrics: "Complete Database Operations",
    tech: ["Java", "MySQL"],
    icon: "👥"
  }
];

export default function Projects() {
  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <DroppingText 
          text="Projects" 
          className="text-5xl md:text-6xl font-bold text-white mb-4"
          delay={0.2}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projectsData.map((project, index) => (
          <motion.div
            key={index}
            className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 group cursor-pointer"
            initial={{ opacity: 0, y: 50, rotateX: -20 }}
            whileInView={{ 
              opacity: 1, 
              y: 0, 
              rotateX: 0,
              transition: { 
                duration: 0.8, 
                delay: index * 0.2,
                ease: [0.25, 0.46, 0.45, 0.94]
              }
            }}
            viewport={{ once: false, amount: 0.3 }}
            whileHover={{
              scale: 1.05,
              rotateY: 10,
              z: 30,
              boxShadow: "0 25px 50px rgba(0,0,0,0.4)",
              transition: { duration: 0.4 }
            }}
          >
            {/* Project Icon */}
            <motion.div
              className="text-4xl mb-4 text-center"
              whileHover={{
                rotate: [0, -10, 10, 0],
                scale: [1, 1.2, 1],
                transition: { duration: 0.6 }
              }}
            >
              {project.icon}
            </motion.div>

            {/* Project Title */}
            <motion.h3
              className="text-xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors duration-300"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
            >
              {project.title}
            </motion.h3>

            {/* Project Description */}
            <motion.p
              className="text-gray-300 mb-4 leading-relaxed"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 + 0.4 }}
            >
              {project.description}
            </motion.p>

            {/* Metrics */}
            <motion.div
              className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-sm font-medium mb-4 inline-block"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ 
                opacity: 1, 
                scale: 1,
                transition: {
                  type: "spring",
                  stiffness: 200,
                  damping: 10,
                  delay: index * 0.2 + 0.5
                }
              }}
            >
              {project.metrics}
            </motion.div>

            {/* Technologies */}
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech, techIndex) => (
                <motion.span
                  key={techIndex}
                  className="bg-blue-500/20 text-blue-300 px-2 py-1 rounded text-xs font-medium border border-blue-500/30"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ 
                    opacity: 1, 
                    x: 0,
                    transition: { 
                      duration: 0.4, 
                      delay: index * 0.2 + 0.6 + techIndex * 0.1 
                    }
                  }}
                  whileHover={{
                    scale: 1.1,
                    backgroundColor: "rgba(59, 130, 246, 0.3)",
                    transition: { duration: 0.2 }
                  }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>

            {/* Hover Glow Effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              initial={false}
            />
          </motion.div>
        ))}
      </div>

      {/* Enhanced Floating Project Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute ${
              i % 4 === 0 ? "w-6 h-6 bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-full" :
              i % 4 === 1 ? "w-8 h-8 border border-purple-400/15 rounded-lg rotate-45" :
              i % 4 === 2 ? "w-4 h-4 bg-gradient-to-r from-orange-500/25 to-red-500/25 rounded-full" :
              "w-10 h-10 border-2 border-cyan-400/10 rounded-sm"
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -35 - i * 3, 0],
              x: [0, Math.cos(i) * 25, 0],
              rotate: [0, 270, 0],
              scale: [1, 1.4, 1],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 6 + i * 0.9,
              repeat: Infinity,
              delay: i * 0.7,
              ease: "easeInOut"
            }}
          />
        ))}
        
        {/* Project-themed floating icons */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`icon-${i}`}
            className="absolute text-green-300/20 text-4xl select-none"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              transform: `rotate(${Math.random() * 30 - 15}deg)`,
            }}
            animate={{
              opacity: [0.1, 0.4, 0.1],
              scale: [1, 1.3, 1],
              rotate: [0, 25, 0],
              y: [0, -30, 0],
            }}
            transition={{
              duration: 8 + i * 1.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 1.1
            }}
          >
            {i % 6 === 0 ? "🚀" : 
             i % 6 === 1 ? "💡" : 
             i % 6 === 2 ? "⚡" : 
             i % 6 === 3 ? "🔧" :
             i % 6 === 4 ? "🎯" : "✨"}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

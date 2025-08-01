import { motion } from "framer-motion";
import DroppingText from "../3d/DroppingText";

const skillsData = {
  languages: ["Java", "SQL"],
  coursework: ["DSA", "OOP", "DBMS"],
  softSkills: ["Problem Solving", "Teamwork", "Adaptability", "Communication", "Presentation", "Self-learning"]
};

const SkillCategory = ({ title, skills, delay }: { title: string; skills: string[]; delay: number }) => (
  <motion.div
    className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10"
    initial={{ opacity: 0, y: 50, scale: 0.9 }}
    whileInView={{ 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { 
        duration: 0.8, 
        delay,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }}
    viewport={{ once: false, amount: 0.3 }}
    whileHover={{
      scale: 1.05,
      rotateY: 5,
      z: 20,
      transition: { duration: 0.3 }
    }}
  >
    <motion.h3
      className="text-2xl font-bold text-white mb-6 text-center"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: delay + 0.2 }}
    >
      {title}
    </motion.h3>
    
    <div className="flex flex-wrap gap-3 justify-center">
      {skills.map((skill, index) => (
        <motion.span
          key={index}
          className="bg-gradient-to-r from-blue-500/20 to-purple-600/20 text-white px-4 py-2 rounded-full text-sm font-medium border border-white/10"
          initial={{ opacity: 0, scale: 0, rotate: -180 }}
          whileInView={{ 
            opacity: 1, 
            scale: 1, 
            rotate: 0,
            transition: {
              type: "spring",
              stiffness: 150,
              damping: 8,
              delay: delay + 0.4 + index * 0.1
            }
          }}
          viewport={{ once: false, amount: 0.5 }}
          whileHover={{
            scale: 1.1,
            rotate: [0, -5, 5, 0],
            backgroundColor: "rgba(59, 130, 246, 0.3)",
            transition: { duration: 0.3 }
          }}
          whileTap={{ scale: 0.95 }}
        >
          {skill}
        </motion.span>
      ))}
    </div>
  </motion.div>
);

export default function Skills() {
  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <DroppingText 
          text="Skills" 
          className="text-5xl md:text-6xl font-bold text-white mb-4"
          delay={0.2}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <SkillCategory 
          title="Languages" 
          skills={skillsData.languages} 
          delay={0.3}
        />
        <SkillCategory 
          title="Relevant Coursework" 
          skills={skillsData.coursework} 
          delay={0.5}
        />
        <SkillCategory 
          title="Soft Skills" 
          skills={skillsData.softSkills} 
          delay={0.7}
        />
      </div>

      {/* Enhanced Floating skill elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute ${
              i % 5 === 0 ? "w-6 h-6 bg-gradient-to-r from-blue-500/25 to-cyan-500/25 rounded-full" :
              i % 5 === 1 ? "w-4 h-4 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg rotate-45" :
              i % 5 === 2 ? "w-8 h-8 border border-green-400/15 rounded-full" :
              i % 5 === 3 ? "w-3 h-3 bg-gradient-to-r from-yellow-500/30 to-orange-500/30 rounded-sm" :
              "w-10 h-10 border-2 border-cyan-400/10 rounded-full"
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -40 - i * 2, 0],
              x: [0, Math.sin(i) * 30, 0],
              rotate: [0, 360, 0],
              scale: [1, 1.6, 1],
              opacity: [0.2, 0.7, 0.2],
            }}
            transition={{
              duration: 5 + i * 0.7,
              repeat: Infinity,
              delay: i * 0.6,
              ease: "easeInOut"
            }}
          />
        ))}
        
        {/* Code symbols floating around */}
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={`symbol-${i}`}
            className="absolute text-blue-300/15 text-3xl font-mono select-none"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              transform: `rotate(${Math.random() * 45 - 22.5}deg)`,
            }}
            animate={{
              opacity: [0.1, 0.4, 0.1],
              scale: [1, 1.3, 1],
              rotate: [0, 20, 0],
              y: [0, -25, 0],
              x: [0, Math.sin(i) * 15, 0],
            }}
            transition={{
              duration: 7 + i * 1.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.8
            }}
          >
            {i % 6 === 0 ? "{}" : 
             i % 6 === 1 ? "</>" : 
             i % 6 === 2 ? "[]" : 
             i % 6 === 3 ? "()" :
             i % 6 === 4 ? "★" : "◆"}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

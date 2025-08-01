import { motion } from "framer-motion";
import DroppingText from "../3d/DroppingText";
import SectionIcon from "../3d/SectionIcon";

const educationData = [
  {
    title: "B.E. Computer Science & Engineering",
    institution: "Panimalar Engineering College, Chennai City Campus",
    period: "2022–2026",
    grade: "CGPA: 9.006",
    icon: "education" as const
  },
  {
    title: "Senior Secondary (XII)",
    institution: "King's Matriculation Hr. Sec. School",
    period: "2022",
    grade: "83.6%",
    icon: "education" as const
  },
  {
    title: "Secondary School (X)",
    institution: "King's Matriculation Hr. Sec. School",
    period: "2020",
    grade: "81.4%",
    icon: "education" as const
  }
];

export default function Education() {
  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <DroppingText 
          text="Education" 
          className="text-5xl md:text-6xl font-bold text-white mb-4"
          delay={0.2}
        />
      </div>

      <div className="space-y-8">
        {educationData.map((edu, index) => (
          <motion.div
            key={index}
            className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 md:p-8 border border-white/10"
            initial={{ opacity: 0, x: -50, rotateY: -15 }}
            whileInView={{ 
              opacity: 1, 
              x: 0, 
              rotateY: 0,
              transition: { 
                duration: 0.8, 
                delay: index * 0.2,
                ease: [0.25, 0.46, 0.45, 0.94]
              }
            }}
            viewport={{ once: false, amount: 0.3 }}
            whileHover={{
              scale: 1.02,
              rotateX: 2,
              z: 10,
              boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
              transition: { duration: 0.3 }
            }}
          >
            <div className="flex items-start space-x-4">
              <motion.div
                whileHover={{
                  rotate: [0, -10, 10, 0],
                  scale: [1, 1.2, 1],
                  transition: { duration: 0.5 }
                }}
              >
                <SectionIcon type={edu.icon} size="md" />
              </motion.div>
              
              <div className="flex-1">
                <motion.h3
                  className="text-xl md:text-2xl font-bold text-white mb-2"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                >
                  {edu.title}
                </motion.h3>
                
                <motion.p
                  className="text-blue-300 text-lg mb-2"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.2 + 0.4 }}
                >
                  {edu.institution}
                </motion.p>
                
                <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4">
                  <motion.span
                    className="text-gray-400"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.2 + 0.5 }}
                  >
                    {edu.period}
                  </motion.span>
                  
                  <motion.span
                    className="text-green-400 font-semibold"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ 
                      opacity: 1, 
                      scale: 1,
                      transition: {
                        type: "spring",
                        stiffness: 200,
                        damping: 10,
                        delay: index * 0.2 + 0.6
                      }
                    }}
                  >
                    {edu.grade}
                  </motion.span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

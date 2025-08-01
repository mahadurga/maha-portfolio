import { motion } from "framer-motion";
import DroppingText from "../3d/DroppingText";
import SectionIcon from "../3d/SectionIcon";

const achievementsData = [
  {
    title: "Runner-up – Naan Mudhalvan Hackathon",
    organization: "Guvi & HCL",
    description: "Secured second place in a competitive hackathon showcasing innovative technology solutions",
    icon: "achievements" as const,
    color: "from-silver-400 to-gray-500"
  },
  {
    title: "3rd Rank in Semester",
    organization: "Academic Excellence",
    description: "Achieved 3rd rank with GPA 9.21 and received ₹10,000 award for outstanding academic performance",
    icon: "achievements" as const,
    color: "from-yellow-400 to-orange-500"
  }
];

export default function Achievements() {
  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <DroppingText 
          text="Achievements" 
          className="text-5xl md:text-6xl font-bold text-white mb-4"
          delay={0.2}
        />
      </div>

      <div className="space-y-8">
        {achievementsData.map((achievement, index) => (
          <motion.div
            key={index}
            className="bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-white/10 relative overflow-hidden group"
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            whileInView={{ 
              opacity: 1, 
              y: 0, 
              scale: 1,
              transition: { 
                duration: 0.8, 
                delay: index * 0.3,
                ease: [0.25, 0.46, 0.45, 0.94]
              }
            }}
            viewport={{ once: false, amount: 0.3 }}
            whileHover={{
              scale: 1.02,
              rotateX: 3,
              z: 20,
              boxShadow: "0 30px 60px rgba(0,0,0,0.4)",
              transition: { duration: 0.4 }
            }}
          >
            {/* Animated Background Gradient */}
            <motion.div
              className={`absolute inset-0 bg-gradient-to-r ${achievement.color} opacity-10 group-hover:opacity-20 transition-opacity duration-500`}
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 5, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />

            <div className="relative z-10 flex items-start space-x-6">
              {/* Trophy/Medal Icon */}
              <motion.div
                className="flex-shrink-0"
                whileHover={{
                  rotate: [0, -10, 10, 0],
                  scale: [1, 1.2, 1],
                  transition: { duration: 0.8 }
                }}
                initial={{ opacity: 0, scale: 0, rotate: -180 }}
                whileInView={{ 
                  opacity: 1, 
                  scale: 1, 
                  rotate: 0,
                  transition: {
                    type: "spring",
                    stiffness: 150,
                    damping: 8,
                    delay: index * 0.3 + 0.3
                  }
                }}
              >
                <SectionIcon type={achievement.icon} size="lg" />
              </motion.div>

              <div className="flex-1">
                {/* Title */}
                <motion.h3
                  className="text-2xl md:text-3xl font-bold text-white mb-2 group-hover:text-yellow-300 transition-colors duration-300"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.3 + 0.4 }}
                >
                  {achievement.title}
                </motion.h3>

                {/* Organization */}
                <motion.p
                  className="text-lg text-blue-300 font-medium mb-4"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.3 + 0.5 }}
                >
                  {achievement.organization}
                </motion.p>

                {/* Description */}
                <motion.p
                  className="text-gray-300 leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.3 + 0.6 }}
                >
                  {achievement.description}
                </motion.p>
              </div>
            </div>

            {/* Floating Particles */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-yellow-400/30 rounded-full"
                  style={{
                    left: `${20 + i * 15}%`,
                    top: `${30 + (i % 2) * 30}%`,
                  }}
                  animate={{
                    y: [0, -20, 0],
                    opacity: [0.3, 1, 0.3],
                    scale: [1, 1.5, 1],
                  }}
                  transition={{
                    duration: 2 + i * 0.5,
                    repeat: Infinity,
                    delay: i * 0.5,
                    ease: "easeInOut"
                  }}
                />
              ))}
            </div>

            {/* Success Burst Animation */}
            <motion.div
              className="absolute top-4 right-4 text-yellow-400"
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ 
                scale: [0, 1.5, 1], 
                opacity: [0, 1, 0.8],
                rotate: [0, 180, 360] 
              }}
              transition={{ 
                duration: 1.2, 
                delay: index * 0.3 + 0.8,
                ease: "easeOut"
              }}
            >
              ⭐
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Celebratory Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -50, 0],
              rotate: [0, 360, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: i * 1.5,
              ease: "easeInOut"
            }}
          >
            {i % 2 === 0 ? "🎉" : "🎊"}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

import { motion } from "framer-motion";
import DroppingText from "../3d/DroppingText";
import SectionIcon from "../3d/SectionIcon";

const certificationsData = [
  {
    title: "Software Programmer – Java",
    organization: "Nasscom",
    date: "Aug 2024",
    status: "Completed",
    icon: "certifications" as const
  },
  {
    title: "OCI Generative AI",
    organization: "Oracle",
    date: "July 2024",
    status: "Completed",
    icon: "certifications" as const
  },
  {
    title: "Data Science for Beginners",
    organization: "Nasscom",
    date: "July 2024",
    status: "Completed",
    icon: "certifications" as const
  },
  {
    title: "Programming in Java",
    organization: "NPTEL",
    date: "Completed",
    status: "Completed",
    icon: "certifications" as const
  }
];

export default function Certifications() {
  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <DroppingText 
          text="Certifications" 
          className="text-5xl md:text-6xl font-bold text-white mb-4"
          delay={0.2}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {certificationsData.map((cert, index) => (
          <motion.div
            key={index}
            className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 relative overflow-hidden group"
            initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
            whileInView={{ 
              opacity: 1, 
              scale: 1, 
              rotateY: 0,
              transition: { 
                duration: 0.8, 
                delay: index * 0.15,
                ease: [0.25, 0.46, 0.45, 0.94]
              }
            }}
            viewport={{ once: false, amount: 0.3 }}
            whileHover={{
              scale: 1.03,
              rotateX: 5,
              z: 20,
              transition: { duration: 0.3 }
            }}
          >
            {/* Status Badge */}
            <motion.div
              className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold ${
                cert.status === "Completed" 
                  ? "bg-green-500/20 text-green-300 border border-green-500/30" 
                  : "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30"
              }`}
              initial={{ opacity: 0, scale: 0, rotate: -90 }}
              whileInView={{ 
                opacity: 1, 
                scale: 1, 
                rotate: 0,
                transition: {
                  type: "spring",
                  stiffness: 200,
                  damping: 12,
                  delay: index * 0.15 + 0.5
                }
              }}
            >
              {cert.status}
            </motion.div>

            {/* Icon */}
            <motion.div
              className="mb-4 flex justify-center"
              whileHover={{
                rotate: [0, -15, 15, 0],
                scale: [1, 1.2, 1],
                transition: { duration: 0.8 }
              }}
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 + 0.2 }}
            >
              <SectionIcon type={cert.icon} size="lg" />
            </motion.div>

            {/* Title */}
            <motion.h3
              className="text-xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors duration-300"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 + 0.3 }}
            >
              {cert.title}
            </motion.h3>

            {/* Organization */}
            <motion.p
              className="text-purple-300 font-medium mb-3"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 + 0.4 }}
            >
              {cert.organization}
            </motion.p>

            {/* Date */}
            <motion.p
              className="text-gray-400 text-sm"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 + 0.5 }}
            >
              {cert.date}
            </motion.p>

            {/* Animated Border Glow */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-purple-500/20 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear"
              }}
            />

            {/* Completion Animation for Completed Certs */}
            {cert.status === "Completed" && (
              <motion.div
                className="absolute bottom-2 right-2 text-green-400"
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ 
                  scale: [0, 1.2, 1], 
                  opacity: [0, 1, 1],
                  rotate: [0, 360, 360] 
                }}
                transition={{ 
                  duration: 1, 
                  delay: index * 0.15 + 0.8,
                  ease: "easeOut"
                }}
              >
                ✓
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

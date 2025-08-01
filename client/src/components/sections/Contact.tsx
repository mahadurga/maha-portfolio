import { motion } from "framer-motion";
import DroppingText from "../3d/DroppingText";
import SectionIcon from "../3d/SectionIcon";

const contactData = [
  {
    type: "Email",
    value: "durgamaha17@gmail.com",
    icon: "contact" as const,
    link: "mailto:durgamaha17@gmail.com",
    color: "from-red-400 to-pink-500"
  },
  {
    type: "LinkedIn",
    value: "www.linkedin.com/in/mahadurga-p-5bb258258",
    icon: "contact" as const,
    link: "https://www.linkedin.com/in/mahadurga-p-5bb258258",
    color: "from-blue-400 to-blue-600"
  }
];

export default function Contact() {
  return (
    <div className="w-full max-w-4xl mx-auto text-center">
      <div className="mb-16">
        <DroppingText 
          text="Let's Connect" 
          className="text-5xl md:text-6xl font-bold text-white mb-8"
          delay={0.2}
        />
        
        <motion.p
          className="text-xl text-gray-300 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          Ready to collaborate on exciting projects? Let's get in touch!
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {contactData.map((contact, index) => (
          <motion.a
            key={index}
            href={contact.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 group cursor-pointer text-left relative overflow-hidden"
            initial={{ opacity: 0, y: 50, rotateY: -20 }}
            whileInView={{ 
              opacity: 1, 
              y: 0, 
              rotateY: 0,
              transition: { 
                duration: 0.8, 
                delay: index * 0.2 + 0.3,
                ease: [0.25, 0.46, 0.45, 0.94]
              }
            }}
            viewport={{ once: false, amount: 0.3 }}
            whileHover={{
              scale: 1.05,
              rotateX: 5,
              z: 20,
              boxShadow: "0 25px 50px rgba(0,0,0,0.4)",
              transition: { duration: 0.3 }
            }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Animated Background */}
            <motion.div
              className={`absolute inset-0 bg-gradient-to-r ${contact.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "linear"
              }}
            />

            <div className="relative z-10">
              {/* Icon */}
              <motion.div
                className="mb-4 flex justify-center"
                whileHover={{
                  rotate: [0, -10, 10, 0],
                  scale: [1, 1.2, 1],
                  transition: { duration: 0.6 }
                }}
              >
                <SectionIcon type={contact.icon} size="lg" />
              </motion.div>

              {/* Type */}
              <motion.h3
                className="text-2xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors duration-300"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 + 0.5 }}
              >
                {contact.type}
              </motion.h3>

              {/* Value */}
              <motion.p
                className="text-gray-300 group-hover:text-white transition-colors duration-300 break-all"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 + 0.6 }}
              >
                {contact.value}
              </motion.p>

              {/* Hover Arrow */}
              <motion.div
                className="absolute top-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                whileHover={{
                  x: [0, 5, 0],
                  transition: { duration: 0.5, repeat: Infinity }
                }}
              >
                →
              </motion.div>
            </div>
          </motion.a>
        ))}
      </div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        viewport={{ once: false, amount: 0.3 }}
      >
        <motion.button
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-2xl"
          whileHover={{ 
            scale: 1.05,
            rotateZ: [0, -1, 1, 0],
            boxShadow: "0 20px 40px rgba(168, 85, 247, 0.4)",
            transition: { duration: 0.3 }
          }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            window.open("mailto:durgamaha17@gmail.com", "_blank");
          }}
        >
          <motion.span
            className="inline-block"
            whileHover={{
              y: [-2, 0, -2],
              transition: { duration: 0.6, repeat: Infinity }
            }}
          >
            Start a Conversation
          </motion.span>
        </motion.button>
      </motion.div>

      {/* Floating Hearts */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-pink-400/20 text-2xl"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 360, 0],
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.8,
              ease: "easeInOut"
            }}
          >
            💖
          </motion.div>
        ))}
      </div>
    </div>
  );
}

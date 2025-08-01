import { motion } from "framer-motion";
import DroppingText from "../3d/DroppingText";

const contactData = [
  {
    type: "Email",
    value: "durgamaha17@gmail.com",
    icon: "📧",
    link: "mailto:durgamaha17@gmail.com",
    color: "from-red-400 to-pink-500"
  },
  {
    type: "LinkedIn",
    value: "www.linkedin.com/in/mahadurga-p-5bb258258",
    icon: "💼",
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
                className="text-5xl mb-4"
                whileHover={{
                  rotate: [0, -10, 10, 0],
                  scale: [1, 1.2, 1],
                  transition: { duration: 0.6 }
                }}
              >
                {contact.icon}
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

      {/* Enhanced Floating Contact Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute ${
              i % 5 === 0 ? "w-5 h-5 bg-gradient-to-r from-pink-500/25 to-rose-500/25 rounded-full" :
              i % 5 === 1 ? "w-7 h-7 border border-purple-400/20 rounded-lg rotate-45" :
              i % 5 === 2 ? "w-4 h-4 bg-gradient-to-r from-blue-500/30 to-cyan-500/30 rounded-full" :
              i % 5 === 3 ? "w-6 h-6 border-2 border-pink-400/15 rounded-sm" :
              "w-8 h-8 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-full"
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -45 - i * 2, 0],
              x: [0, Math.sin(i) * 35, 0],
              rotate: [0, 180, 360],
              scale: [1, 1.5, 1],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 5 + i * 0.8,
              repeat: Infinity,
              delay: i * 0.6,
              ease: "easeInOut"
            }}
          />
        ))}
        
        {/* Communication-themed floating icons */}
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={`comm-${i}`}
            className="absolute text-pink-300/25 text-3xl select-none"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              transform: `rotate(${Math.random() * 40 - 20}deg)`,
            }}
            animate={{
              opacity: [0.15, 0.5, 0.15],
              scale: [1, 1.4, 1],
              rotate: [0, 30, 0],
              y: [0, -25, 0],
              x: [0, Math.cos(i) * 20, 0],
            }}
            transition={{
              duration: 7 + i * 1.3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.9
            }}
          >
            {i % 10 === 0 ? "💌" : 
             i % 10 === 1 ? "📱" : 
             i % 10 === 2 ? "✉️" : 
             i % 10 === 3 ? "💬" :
             i % 10 === 4 ? "🤝" : 
             i % 10 === 5 ? "💫" :
             i % 10 === 6 ? "🌟" :
             i % 10 === 7 ? "💖" :
             i % 10 === 8 ? "📩" : "🔗"}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

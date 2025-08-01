import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Education from "./sections/Education";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Certifications from "./sections/Certifications";
import Achievements from "./sections/Achievements";
import Contact from "./sections/Contact";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

interface PortfolioProps {
  currentSection: number;
  setCurrentSection: (section: number) => void;
}

const sections = [
  { component: Hero, name: "Home" },
  { component: About, name: "About" },
  { component: Education, name: "Education" },
  { component: Skills, name: "Skills" },
  { component: Projects, name: "Projects" },
  { component: Certifications, name: "Certifications" },
  { component: Achievements, name: "Achievements" },
  { component: Contact, name: "Contact" }
];

export default function Portfolio({ currentSection, setCurrentSection }: PortfolioProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollToSection } = useScrollAnimation(containerRef, setCurrentSection);

  useEffect(() => {
    scrollToSection(currentSection);
  }, [currentSection, scrollToSection]);

  return (
    <div 
      ref={containerRef}
      className="h-screen overflow-y-auto overflow-x-hidden scroll-smooth"
      style={{ scrollSnapType: 'y mandatory' }}
    >
      {sections.map((Section, index) => (
        <motion.section
          key={index}
          className="min-h-screen w-full flex items-center justify-center px-4 sm:px-8"
          style={{ scrollSnapAlign: 'start' }}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ 
            opacity: 1, 
            y: 0,
            transition: { 
              duration: 0.8, 
              ease: [0.25, 0.46, 0.45, 0.94],
              delay: index * 0.1 
            }
          }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <Section.component />
        </motion.section>
      ))}
    </div>
  );
}

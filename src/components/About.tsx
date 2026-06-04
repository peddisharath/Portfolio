import React from "react";
import { motion } from "framer-motion";
import aboutImg from "../assets/about.png";

export const About: React.FC = () => {
  return (
    <section id="about" className="bg-bg py-24 select-none border-t border-stroke relative overflow-hidden">
      {/* Background glow effect */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[250px] bg-[#4E85BF] blur-[150px] opacity-[0.03] rounded-full pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 relative z-10">
        
        {/* Main two-column container */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-20">
          
          {/* Left Column: Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
            className="w-full md:w-[55%] flex flex-col items-start text-left"
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-px bg-stroke" />
              <span className="text-[10px] text-muted uppercase tracking-[0.3em] font-semibold">
                About Me
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-4xl md:text-5xl font-light text-text-primary tracking-tight mb-6 leading-tight">
              A FEW <span className="font-display italic text-text-primary/95">WORDS</span>.
            </h2>

            {/* Description Paragraphs */}
            <div className="space-y-4 text-xs md:text-sm text-muted font-light leading-relaxed">
              <p>
                AI/ML-focused Computer Science student at SR University with hands-on internship
                experience in machine learning, web development, and cloud computing.
              </p>
              <p>
                Skilled in Python, JavaScript, SQL, and modern development tools, with a strong interest in building
                intelligent systems that solve real problems. Developed projects in NLP, recommendation systems,
                real-time data applications. 
              </p>
              <p>
                Currently exploring AI, Data Analytics, cloud technologies, and frontend development with the goal of 
                creating impactful and scalable products.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
            className="w-full md:w-[40%] flex justify-center"
          >
            {/* Visual Frame wrapper (completely borderless and floating) */}
            <div className="relative group w-full max-w-[320px] aspect-[4/5] rounded-[32px] overflow-hidden shadow-2xl">
              {/* Inner container */}
              <div className="w-full h-full rounded-[32px] overflow-hidden bg-bg relative">
                <img
                  src={aboutImg}
                  alt="Illustration"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

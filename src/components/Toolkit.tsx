import React from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaJs,
  FaGitAlt,
  FaPython,
  FaDatabase,
  FaAws,
} from "react-icons/fa";
import {
  SiMongodb,
  SiC,
} from "react-icons/si";

interface SkillItem {
  icon: React.ReactNode;
  name: string;
  color: string;
}

const skills: SkillItem[] = [
  { icon: <FaHtml5 />, name: "HTML", color: "#E34F26" },
  { icon: <FaCss3Alt />, name: "CSS", color: "#1572B6" },
  { icon: <FaReact />, name: "React", color: "#61DAFB" },
  { icon: <FaJs />, name: "JavaScript", color: "#F7DF1E" },
  { icon: <FaGitAlt />, name: "Git", color: "#F05032" },
  { icon: <SiMongodb />, name: "MongoDB", color: "#47A248" },
  { icon: <FaPython />, name: "Python", color: "#3776AB" },
  { icon: <FaDatabase />, name: "SQL", color: "#00758F" },
  { icon: <SiC />, name: "C", color: "#659AD2" },
  { icon: <FaAws />, name: "AWS", color: "#FF9900" },
];

export const Toolkit: React.FC = () => {
  return (
    <section id="skills" className="relative overflow-hidden py-24 bg-bg border-t border-stroke select-none">
      {/* Background glow (Subtle and dark theme compatible) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#4E85BF] blur-[150px] opacity-10 rounded-full pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-16 relative z-10 px-6">
        <div className="flex items-center justify-center gap-2 mb-3">
          <span className="w-8 h-px bg-stroke" />
          <span className="text-[10px] text-muted uppercase tracking-[0.3em] font-semibold">
            Technical Skills
          </span>
          <span className="w-8 h-px bg-stroke" />
        </div>

        <h2 className="text-4xl md:text-5xl font-light tracking-tight text-text-primary mt-2">
          My <span className="font-display italic text-text-primary/95">toolkit</span>
        </h2>

        <p className="text-xs md:text-sm text-muted mt-3 font-light max-w-sm mx-auto leading-relaxed">
          The stack I reach for when shipping products end-to-end.
        </p>
      </div>

      {/* Marquee Track Container */}
      <div className="relative w-full overflow-hidden py-4">
        {/* Soft edge blur transitions */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-bg to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-bg to-transparent z-10 pointer-events-none" />

        {/* Scrolling cards track */}
        <div className="flex animate-skills-scroll gap-5 w-max">
          {[...skills, ...skills, ...skills].map((skill, index) => (
            <div
              key={index}
              className="min-w-[110px] h-[110px] bg-surface/30 backdrop-blur-md border border-stroke shadow-md rounded-3xl flex flex-col items-center justify-center hover:scale-105 transition-all duration-300 group hover:border-white/10 cursor-default"
            >
              {/* Skill Icon with hover brand color activation */}
              <div
                className="text-3xl transition-all duration-300 opacity-60 filter grayscale group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110"
                style={{ color: skill.color }}
              >
                {skill.icon}
              </div>

              {/* Skill Name */}
              <p className="text-xs text-muted group-hover:text-text-primary mt-2 transition-colors duration-300 font-medium tracking-wide">
                {skill.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

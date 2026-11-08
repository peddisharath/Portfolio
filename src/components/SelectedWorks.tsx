import React from "react";
import { motion } from "framer-motion";

interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  link?: string;
  colSpan: string;
  aspectRatio: string;
}

const projects: Project[] = [
  {
    id: "automotive-motion",
    title: "Personalized News Recommendation",
    category: "Personalized News Recommendation",
    image: "https://i.pinimg.com/736x/8f/ec/8b/8fec8b8b067a47de440ea2bbdf9a6d8f.jpg",
    link: "https://github.com/peddisharath/Personalized-News-Recommendation-System-",
    colSpan: "md:col-span-7",
    aspectRatio: "aspect-[4/3] md:aspect-[16/10]"
  },
  {
    id: "urban-architecture",
    title: "Environmental Monitoring Dashboard",
    category: "Environmental Monitoring Dashboard",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLFyvvx7jEkyRq1NUvMIvY-maMDbSxLI83OQ&s",
    link: "https://github.com/peddisharath/Environmental-Monitoring-Dashboard",
    colSpan: "md:col-span-5",
    aspectRatio: "aspect-[4/3] md:aspect-square"
  },
  {
    id: "human-perspective",
    title: "Seasonal Agriculture Performance Analysis",
    category: "Seasonal Agriculture Performance Analysis",
    image: "https://i.pinimg.com/736x/a0/f7/14/a0f714b2a38a814eb885ee7f1b68912f.jpg",
    link: "https://github.com/peddisharath/Seasonal-Agriculture-Performance-Analysis",
    colSpan: "md:col-span-5",
    aspectRatio: "aspect-[4/3] md:aspect-square"
  },
  {
    id: "brand-identity",
    title: "Employee Salary Prediction",
    category: "Employee Salary Prediction",
    image: "https://i.pinimg.com/736x/bd/39/08/bd390886f9e2df936ae4c361acffc135.jpg",
    link: "https://github.com/peddisharath/Employee-Salary-Prediction",
    colSpan: "md:col-span-7",
    aspectRatio: "aspect-[4/3] md:aspect-[16/10]"
  }
];

export const SelectedWorks: React.FC = () => {
  return (
    <section id="work" className="bg-bg py-16 md:py-24 select-none">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        
        {/* Header with Framer Motion Entrance */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16"
        >
          <div className="max-w-xl">
            {/* Eyebrow */}
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-px bg-stroke" />
              <span className="text-[10px] text-muted uppercase tracking-[0.3em] font-semibold">
                Selected Work
              </span>
            </div>
            {/* Heading */}
            <h2 className="text-4xl md:text-5xl font-light text-text-primary tracking-tight mb-4">
              Featured <span className="font-display italic text-text-primary/95">projects</span>
            </h2>
            {/* Subtext */}
            <p className="text-sm md:text-base text-muted font-light leading-relaxed">
              A selection of projects I've worked on, from concept to launch.
            </p>
          </div>

          {/* View all work button (desktop only) */}
          <button className="hidden md:inline-flex items-center gap-2 rounded-full cursor-pointer transition-all duration-300 hover:scale-105 group relative overflow-hidden text-xs font-semibold px-5 py-2.5 bg-bg text-text-primary border border-stroke">
            <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-[1px] accent-gradient rounded-full">
              <span className="block w-full h-full bg-bg rounded-full" />
            </span>
            <span className="relative z-10 flex items-center gap-1.5 text-muted group-hover:text-text-primary transition-colors">
              View all work <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">→</span>
            </span>
          </button>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              className={`group relative overflow-hidden rounded-3xl border border-stroke bg-surface cursor-pointer ${project.colSpan} ${project.aspectRatio}`}
              onClick={() => project.link && window.open(project.link, "_blank")}
            >
              {/* Background Image */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />

              {/* Halftone Overlay */}
              <div className="absolute inset-0 halftone-overlay opacity-20 mix-blend-multiply pointer-events-none" />

              {/* Category tag in bottom-left */}
              <div className="absolute bottom-4 left-4 z-10 bg-bg/85 backdrop-blur-sm border border-white/10 px-3 py-1 rounded-full text-[10px] text-muted uppercase tracking-wider font-medium opacity-100 group-hover:opacity-0 transition-opacity duration-300">
                {project.category}
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-bg/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-lg flex items-center justify-center p-4">
                {/* Hover Label Pill */}
                <div
                  className="p-[1.5px] rounded-full shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 ease-out"
                  style={{
                    background: "linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)",
                  }}
                >
                  <div className="bg-white text-black text-xs font-semibold px-5 py-2.5 rounded-full flex items-center gap-1.5">
                    <span>View —</span>
                    <span className="font-display italic text-black font-bold">
                      {project.title}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

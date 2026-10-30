import React from "react";
import { motion } from "framer-motion";

interface StatItem {
  id: string;
  value: string;
  label: string;
  desc: string;
}

const stats: StatItem[] = [
  {
    id: "stat-1",
    value: "20+",
    label: "Years Experience",
    desc: "Crafting products that stand the test of time."
  },
  {
    id: "stat-2",
    value: "95+",
    label: "Projects Done",
    desc: "Shipped globally with attention to details."
  },
  {
    id: "stat-3",
    value: "200%",
    label: "Satisfied Clients",
    desc: "Exceptional feedback and long-term partnerships."
  }
];

export const Stats: React.FC = () => {
  return (
    <section id="stats" className="bg-bg py-20 md:py-32 select-none border-t border-stroke">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: "easeOut" }}
              className="flex flex-col items-center md:items-start text-center md:text-left gap-4"
            >
              {/* Stat Value (Accent Gradient styled text) */}
              <span 
                className="text-6xl md:text-7xl lg:text-8xl font-display font-light tracking-tight text-transparent bg-clip-text"
                style={{
                  backgroundImage: "linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)"
                }}
              >
                {stat.value}
              </span>

              {/* Label */}
              <h3 className="text-base md:text-lg font-medium text-text-primary tracking-tight">
                {stat.label}
              </h3>

              {/* Description */}
              <p className="text-xs md:text-sm text-muted font-light leading-relaxed max-w-xs">
                {stat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

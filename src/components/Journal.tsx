import React from "react";
import { motion } from "framer-motion";

interface JournalEntry {
  id: string;
  title: string;
  image: string;
}

const entries: JournalEntry[] = [
  {
    id: "sensing-space",
    title: "Oracle AI Foundations Associate - Oracle ",
    image: "https://i.pinimg.com/736x/72/fb/e6/72fbe62d3873c05f9f2df39e69597635.jpg"
  },
  {
    id: "evolution-interactive",
    title: "Introduction to Networks - Cisco Networking Academy ",
    image: "https://i.pinimg.com/736x/e1/b1/da/e1b1da1ecc074583a406202ea2731f73.jpg"
  },
  {
    id: "form-follows-feeling",
    title: "Cloud Web Application Builder - AWS",
    image: "https://i.pinimg.com/736x/81/67/fb/8167fbf1c5c31df8aba81d46ee3663ab.jpg"
  },
  {
    id: "understanding-nuance",
    title: "Introduction to Cryptography and Network Security - Saylor",
    image: "https://media.licdn.com/dms/image/v2/C4E22AQE-TDnkWIBE0w/feedshare-shrink_800/feedshare-shrink_800/0/1675879807306?e=2147483647&v=beta&t=ZP3MIfPe9vfXo-bX2MJUaAZlvthnOQhjUev0Xk4si8U"
  }
];

export const Journal: React.FC = () => {
  return (
    <section id="journal" className="bg-bg py-16 md:py-24 select-none">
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
                Certifications
              </span>
            </div>
            {/* Heading */}
            <h2 className="text-4xl md:text-5xl font-light text-text-primary tracking-tight mb-4">
              Credentials & <span className="font-display italic text-text-primary/95"> recognition</span>
            </h2>
            {/* Subtext */}
            <p className="text-sm md:text-base text-muted font-light leading-relaxed">
              Writing on technology, design thinking, and building products.
            </p>
          </div>

          {/* View all journal button */}
          <button className="hidden md:inline-flex items-center gap-2 rounded-full cursor-pointer transition-all duration-300 hover:scale-105 group relative overflow-hidden text-xs font-semibold px-5 py-2.5 bg-bg text-text-primary border border-stroke">
            <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-[1px] accent-gradient rounded-full">
              <span className="block w-full h-full bg-bg rounded-full" />
            </span>
            <span className="relative z-10 flex items-center gap-1.5 text-muted group-hover:text-text-primary transition-colors">
              View all certifications <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">→</span>
            </span>
          </button>
        </motion.div>

        {/* Entries List */}
        <div className="flex flex-col gap-4">
          {entries.map((entry, idx) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" }}
              className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 p-4 rounded-[32px] sm:rounded-full bg-surface/30 hover:bg-surface border border-stroke cursor-pointer transition-all duration-300 group"
            >
              {/* Entry Image */}
              <div className="w-16 h-16 sm:w-12 sm:h-12 rounded-2xl sm:rounded-full overflow-hidden shrink-0 border border-stroke">
                <img
                  src={entry.image}
                  alt={entry.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Title */}
              <span className="text-sm sm:text-base font-medium flex-1 text-text-primary text-center sm:text-left hover:text-text-primary/80 transition-colors">
                {entry.title}
              </span>

              {/* Date & read time removed */}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

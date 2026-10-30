import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface ExplorationCard {
  id: string;
  image: string;
  rotation: string; // Tailind class like "hover:rotate-0 -rotate-3"
  title: string;
  desc: string;
}

const leftColItems: ExplorationCard[] = [
  {
    id: "exp-1",
    image: "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=600&q=80",
    rotation: "-rotate-3 hover:rotate-0",
    title: "Abstract Geometry I",
    desc: "Sculptural forms floating in space."
  },
  {
    id: "exp-3",
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=600&q=80",
    rotation: "-rotate-2 hover:rotate-0",
    title: "Chroma Study III",
    desc: "Refraction of glass and lighting."
  },
  {
    id: "exp-5",
    image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=600&q=80",
    rotation: "-rotate-6 hover:rotate-0",
    title: "Fluid Simulation",
    desc: "Dynamic simulations of viscous fluid flow."
  }
];

const rightColItems: ExplorationCard[] = [
  {
    id: "exp-2",
    image: "https://images.unsplash.com/photo-1502691876148-a84978e59fa8?auto=format&fit=crop&w=600&q=80",
    rotation: "rotate-3 hover:rotate-0",
    title: "Monochrome Descent",
    desc: "Spiraling stairs casting deep geometric shadows."
  },
  {
    id: "exp-4",
    image: "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?auto=format&fit=crop&w=600&q=80",
    rotation: "rotate-4 hover:rotate-0",
    title: "Nebula Ink Study",
    desc: "Acrylic pigments dispersion in dense fluid."
  },
  {
    id: "exp-6",
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=600&q=80",
    rotation: "rotate-6 hover:rotate-0",
    title: "Brushed Tones",
    desc: "Thick oil paint canvas textures."
  }
];

export const Explorations: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const colLeftRef = useRef<HTMLDivElement>(null);
  const colRightRef = useRef<HTMLDivElement>(null);

  const [activeImage, setActiveImage] = useState<ExplorationCard | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Pinned Text Section using GSAP ScrollTrigger
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: contentRef.current,
        pinSpacing: false
      });

      // Parallax Left Column scrolls upward slightly faster
      gsap.fromTo(
        colLeftRef.current,
        { y: "10vh" },
        {
          y: "-20vh",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        }
      );

      // Parallax Right Column scrolls downward slightly slower
      gsap.fromTo(
        colRightRef.current,
        { y: "-10vh" },
        {
          y: "20vh",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="explorations"
      className="relative min-h-[300vh] bg-bg w-full flex flex-col select-none overflow-hidden"
    >
      {/* Layer 1: Pinned Center (z-10) */}
      <div
        ref={contentRef}
        className="absolute inset-0 h-screen flex flex-col justify-center items-center pointer-events-none z-10"
      >
        <div className="pointer-events-auto flex flex-col justify-center items-center text-center px-4 max-w-md">
          {/* Eyebrow */}
          <div className="text-[10px] text-muted uppercase tracking-[0.3em] font-semibold mb-3">
            Explorations
          </div>
          {/* Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-text-primary mb-4 leading-none">
            Visual <span className="font-display italic text-text-primary/95">playground</span>
          </h2>
          {/* Subtext */}
          <p className="text-xs md:text-sm text-muted mb-8 leading-relaxed font-light">
            A creative sandbox of experiments, typography layouts, and design explorations.
          </p>

          {/* removed Dribbble button per request */}
        </div>
      </div>

      {/* Layer 2: Parallax Columns (z-20) */}
      <div className="absolute inset-x-0 top-0 min-h-[300vh] pointer-events-none z-20 flex justify-center items-start pt-32 pb-32">
        <div className="grid grid-cols-2 gap-8 md:gap-40 max-w-[1200px] w-full px-6">
          
          {/* Left Column */}
          <div ref={colLeftRef} className="flex flex-col gap-24 md:gap-48 pointer-events-auto">
            {leftColItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setActiveImage(item)}
                className={`w-full max-w-[280px] md:max-w-[320px] aspect-square rounded-3xl overflow-hidden border border-stroke bg-surface cursor-pointer shadow-lg transform transition-all duration-500 ease-out origin-center ${item.rotation}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          {/* Right Column */}
          <div ref={colRightRef} className="flex flex-col gap-24 md:gap-48 pointer-events-auto mt-40 md:mt-80">
            {rightColItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setActiveImage(item)}
                className={`w-full max-w-[280px] md:max-w-[320px] aspect-square rounded-3xl overflow-hidden border border-stroke bg-surface cursor-pointer shadow-lg transform transition-all duration-500 ease-out origin-center ${item.rotation}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Lightbox modal with Framer Motion */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveImage(null)}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex flex-col items-center justify-center p-6 cursor-zoom-out"
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-6 right-6 text-muted hover:text-text-primary transition-colors cursor-pointer bg-white/5 hover:bg-white/10 p-2 rounded-full border border-white/10"
              aria-label="Close lightbox"
            >
              <X size={20} />
            </button>

            {/* Inner Content */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()} // Stop propagation to keep modal open on content click
              className="relative max-w-3xl w-full flex flex-col items-center cursor-default gap-4"
            >
              {/* Image Frame */}
              <div className="relative rounded-2xl overflow-hidden border border-stroke bg-surface aspect-square w-full max-h-[70vh]">
                <img
                  src={activeImage.image}
                  alt={activeImage.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Title & Info */}
              <div className="text-center max-w-md pt-2">
                <h3 className="text-xl font-display italic text-text-primary mb-1">
                  {activeImage.title}
                </h3>
                <p className="text-xs text-muted font-light leading-relaxed">
                  {activeImage.desc}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

import React, { useEffect, useRef } from "react";
import Hls from "hls.js";
import gsap from "gsap";
import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { Mail } from "lucide-react";

export const Footer: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  // Video Streaming Load (Vertical Flip)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const streamUrl = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";
    let hls: Hls | null = null;

    if (Hls.isSupported()) {
      hls = new Hls({
        maxMaxBufferLength: 10,
        enableWorker: true
      });
      hls.loadSource(streamUrl);
      hls.attachMedia(video);
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = streamUrl;
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, []);

  // GSAP Marquee scroll
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".marquee-track", {
        xPercent: -50,
        duration: 25,
        ease: "none",
        repeat: -1
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      id="resume"
      className="relative bg-bg pt-20 md:pt-32 pb-8 md:pb-12 overflow-hidden px-6 md:px-10 lg:px-16 flex flex-col justify-between border-t border-stroke select-none"
    >
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full -z-20 bg-bg">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 scale-y-[-1]"
        />
        {/* Heavier dark overlay */}
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* GSAP Marquee Wrapper */}
      <div className="w-full overflow-hidden mb-16 md:mb-24">
        <div className="marquee-track flex whitespace-nowrap">
          {/* Track segment 1 */}
          <div className="flex shrink-0">
            {Array(10)
              .fill("BUILDING THE FUTURE • ")
              .map((text, idx) => (
                <span
                  key={idx}
                  className="text-4xl md:text-6xl lg:text-7xl font-display italic font-semibold text-stroke/40 mr-8 uppercase select-none"
                >
                  {text}
                </span>
              ))}
          </div>
          {/* Track segment 2 (for seamless loop) */}
          <div className="flex shrink-0">
            {Array(10)
              .fill("BUILDING THE FUTURE • ")
              .map((text, idx) => (
                <span
                  key={idx + 10}
                  className="text-4xl md:text-6xl lg:text-7xl font-display italic font-semibold text-stroke/40 mr-8 uppercase select-none"
                >
                  {text}
                </span>
              ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col items-center justify-center max-w-xl mx-auto text-center mb-16 md:mb-24">
        <h2 className="text-4xl md:text-5xl font-light tracking-tight text-text-primary mb-4 leading-tight">
          Let's create something <span className="font-display italic text-text-primary/95">extraordinary</span>
        </h2>
        <p className="text-sm text-muted font-light mb-8 max-w-sm">
          Reach out — always up for a good collab
        </p>

        {/* CTA Email Button */}
        <a
          href="mailto:sharathpeddi2006@gmail.com"
          className="relative rounded-full text-base font-semibold transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3 cursor-pointer border border-stroke bg-bg/70 backdrop-blur-sm text-text-primary px-8 py-4 group"
        >
          <span className="absolute inset-[-1.5px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-[1.5px] accent-gradient rounded-full -z-10" />
          <Mail aria-hidden="true" size={17} />
          <span className="relative z-10">sharathpeddi2006@gmail.com</span>
        </a>

        <a
          href="https://www.linkedin.com/in/sharath-peddi/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Connect on LinkedIn"
          className="mt-3 relative rounded-full text-base font-semibold transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3 cursor-pointer border border-stroke bg-bg/70 backdrop-blur-sm text-text-primary px-8 py-4 group"
        >
          <span className="absolute inset-[-1.5px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-[1.5px] accent-gradient rounded-full -z-10" />
          <FaLinkedinIn aria-hidden="true" size={17} />
          <span className="relative z-10">Peddi Sharath</span>
        </a>
      </div>

      {/* Footer Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-t border-stroke/40 pt-8 text-xs text-muted w-full">
        {/* Availability pulse */}
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>Available for projects</span>
        </div>

        {/* Socials */}
        <div className="flex items-center gap-6">
          <a
            href="https://x.com/Sharath9951"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
            className="flex items-center gap-2 hover:text-text-primary transition-colors duration-200 font-medium"
          >
            <FaXTwitter aria-hidden="true" size={14} />
            Twitter
          </a>
          <a
            href="https://www.linkedin.com/in/sharath-peddi/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex items-center gap-2 hover:text-text-primary transition-colors duration-200 font-medium"
          >
            <FaLinkedinIn aria-hidden="true" size={14} />
            LinkedIn
          </a>
          <a
            href="https://github.com/peddisharath"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex items-center gap-2 hover:text-text-primary transition-colors duration-200 font-medium"
          >
            <FaGithub aria-hidden="true" size={14} />
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
};

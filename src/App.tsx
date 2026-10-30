import { useState, useEffect } from "react";
import { LoadingScreen } from "./components/LoadingScreen";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { SelectedWorks } from "./components/SelectedWorks";
import { Toolkit } from "./components/Toolkit";
import { Journal } from "./components/Journal";
import { Footer } from "./components/Footer";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("home");

  // Track scroll section intersection for Navbar highlighting
  useEffect(() => {
    if (isLoading) return;

    const sections = ["home", "about", "work", "skills", "resume"];
    const observers = sections.map((sectionId) => {
      const el = document.getElementById(sectionId);
      if (!el) return null;

      // Use different rootMargin for footer to ensure better detection
      const rootMargin = sectionId === "resume" ? "-30% 0px -30% 0px" : "-45% 0px -45% 0px";

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              // Map "resume" to "connect" for navbar display
              setActiveSection(sectionId === "resume" ? "connect" : sectionId);
            }
          });
        },
        { rootMargin }
      );
      observer.observe(el);
      return { el, observer };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) {
          obs.observer.unobserve(obs.el);
        }
      });
    };
  }, [isLoading]);

  // Smooth scroll helper
  const handleScrollTo = (sectionId: string) => {
    // Map "connect" to "resume" (footer section)
    const targetId = sectionId === "connect" ? "resume" : sectionId;
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen bg-bg text-text-primary selection:bg-accent/20 selection:text-text-primary overflow-x-hidden font-body">
      {isLoading ? (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      ) : (
        <>
          <Navbar activeSection={activeSection} onNavClick={handleScrollTo} />
          <main>
            <Hero onScrollTo={handleScrollTo} />
            <About />
            <SelectedWorks />
            <Toolkit />
            <Journal />
            <Footer />
          </main>
        </>
      )}
    </div>
  );
}

export default App;

import { useEffect, useState } from "react";
import { BrainCircuit } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      setScrollProgress(totalScroll / windowHeight);
      setScrolled(totalScroll > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <div className="fixed top-0 left-0 w-full h-1 bg-primary/10 z-50">
        <div
          className="h-full bg-primary transition-all duration-150"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>
      <nav
        className={`fixed top-1 left-0 w-full z-40 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur-md border-b border-border shadow-sm py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => scrollToSection("hero")}
          >
            <BrainCircuit className="w-6 h-6 text-primary" />
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1">
              <span className="font-bold text-xl tracking-tight text-foreground">
                ADCDC
              </span>
              <span className="text-xs text-muted-foreground hidden sm:inline">
                AI & Data Career Development Centre
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <button
              onClick={() => scrollToSection("curriculum")}
              className="text-foreground/70 hover:text-primary transition-colors"
            >
              Curriculum
            </button>
            <button
              onClick={() => scrollToSection("faq")}
              className="text-foreground/70 hover:text-primary transition-colors"
            >
              FAQ
            </button>
            <button
              onClick={() => scrollToSection("enroll")}
              className="text-foreground/70 hover:text-primary transition-colors"
            >
              Enroll
            </button>
          </div>

          <button
            onClick={() => scrollToSection("enroll")}
            className="inline-flex items-center justify-center h-9 px-5 rounded-md bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors shadow-sm"
          >
            Apply Now
          </button>
        </div>
      </nav>
    </>
  );
}

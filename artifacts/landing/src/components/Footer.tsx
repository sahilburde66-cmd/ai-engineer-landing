import { BrainCircuit, Mail, Linkedin } from "lucide-react";

const navLinks = [
  { label: "Curriculum", section: "curriculum" },
  { label: "FAQ", section: "faq" },
  { label: "Apply Now", section: "enroll" },
];

export function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <BrainCircuit className="w-6 h-6 text-primary" />
              <span className="font-bold text-lg text-foreground">ADCDC</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              AI & Data Career Development Centre — empowering the next generation of AI Engineers through structured, mentor-led bootcamps.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-1">
              Navigation
            </p>
            {navLinks.map((link) => (
              <button
                key={link.section}
                onClick={() => scrollTo(link.section)}
                className="text-sm text-muted-foreground hover:text-primary transition-colors text-left"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-1">
              Contact
            </p>
            <a
              href="mailto:sahilburde66@gmail.com"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <Mail className="w-4 h-4" />
              hello@adcdc.in
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn — ADCDC
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border text-center">
          <p className="text-muted-foreground text-sm">
            &copy; 2026 AI & Data Career Development Centre (ADCDC). All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

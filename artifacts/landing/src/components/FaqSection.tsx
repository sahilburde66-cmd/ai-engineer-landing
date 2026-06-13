import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Who is this program designed for?",
    answer:
      "This bootcamp is ideal for students, graduates, and early-career professionals who want to break into AI Engineering. Whether you are from a computer science background or a non-technical field, the program starts from Python basics and progressively builds up to production-level AI skills.",
  },
  {
    question: "Do I need prior programming experience?",
    answer:
      "No prior experience is required. Week 1 covers Python basics from scratch — syntax, variables, loops, and conditionals — before advancing to AI-specific Python libraries like NumPy and Pandas.",
  },
  {
    question: "What is the maximum batch size?",
    answer:
      "Each cohort is capped at 20 students to ensure every participant receives personalised attention, direct mentorship, and detailed feedback on their projects.",
  },
  {
    question: "What technologies and tools will I learn?",
    answer:
      "You will work hands-on with Python, NumPy, Pandas, NLTK, spaCy, HuggingFace Transformers, OpenAI API, LangChain, Pinecone, and the SpeechRecognition library — the full modern AI engineering stack.",
  },
  {
    question: "What does the Capstone Project involve?",
    answer:
      "In Week 4, students build and present a complete, portfolio-ready AI project. This includes a project showcase and Q&A session, resulting in an industry-ready artefact you can demonstrate to employers.",
  },
  {
    question: "How do I apply and secure my seat?",
    answer:
      "Fill in the enrollment form at the top of this page with your details and learning goals. Our team at ADCDC will review your application and get in touch with next steps. Seats are limited to 20 per batch, so early applications are encouraged.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="py-20 bg-white border-t border-border">
      <div className="container mx-auto px-6 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground">
            Everything you need to know before applying.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="bg-background border border-border rounded-xl px-5 data-[state=open]:border-primary/40 data-[state=open]:shadow-sm transition-all"
              >
                <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary hover:no-underline py-4 text-sm">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}

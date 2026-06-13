import { motion } from "framer-motion";
import { Users, BookOpen, Lightbulb, Clock } from "lucide-react";

const highlights = [
  {
    icon: Clock,
    title: "4-Week Intensive",
    description:
      "A focused, structured programme designed to take you from Python basics to deploying real AI applications.",
  },
  {
    icon: BookOpen,
    title: "12 Comprehensive Modules",
    description:
      "Covering Intro to AI, Python, NLP, LLMs, LangChain, Vector DBs, Speech Recognition, RAG, and more.",
  },
  {
    icon: Lightbulb,
    title: "12+ Hands-On Projects",
    description:
      "Build real deliverables including AI chatbots, document Q&A assistants, and a full capstone portfolio project.",
  },
  {
    icon: Users,
    title: "Max 20 Students",
    description:
      "Small cohorts ensure personalised mentorship, detailed feedback, and direct access to instructors.",
  },
];

export function StatsSection() {
  return (
    <section id="features" className="py-20 bg-white border-t border-border">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-3">
            Why Choose ADCDC?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            An industry-aligned bootcamp built for aspiring AI Engineers — practical, mentor-led, and career-focused.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-background border border-border rounded-xl p-6 hover:shadow-md hover:border-primary/30 transition-all"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

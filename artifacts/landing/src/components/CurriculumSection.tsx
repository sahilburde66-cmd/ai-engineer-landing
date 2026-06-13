import { motion } from "framer-motion";

const weeks = [
  {
    week: "Week 1",
    subtitle: "Foundations",
    headerColor: "bg-blue-600",
    rowEven: "bg-blue-50/60",
    rowOdd: "bg-white/60",
    border: "border-blue-200",
    modules: [
      {
        name: "Intro to AI",
        topics: "AI basics, ML types, Generative AI, GPT, Gemini, Claude, Llama",
        practical: "Explore ChatGPT & AI tools",
        outcome: "Understand AI ecosystem",
      },
      {
        name: "Python Basics",
        topics: "Python syntax, variables, loops, conditionals",
        practical: "Mini coding exercises",
        outcome: "Write basic Python programs",
      },
      {
        name: "Python for AI",
        topics: "Functions, collections, NumPy, Pandas, file handling",
        practical: "CSV handling & mini data analysis",
        outcome: "Develop Python for AI",
      },
    ],
  },
  {
    week: "Week 2",
    subtitle: "Language & Models",
    headerColor: "bg-indigo-600",
    rowEven: "bg-indigo-50/60",
    rowOdd: "bg-white/60",
    border: "border-indigo-200",
    modules: [
      {
        name: "Intro to NLP",
        topics: "Text preprocessing, tokenization, stemming, sentiment analysis",
        practical: "NLTK and spaCy demos",
        outcome: "Understand NLP fundamentals",
      },
      {
        name: "Intro to LLMs",
        topics: "Transformers, GPT, BERT, HuggingFace",
        practical: "Run HuggingFace models",
        outcome: "Understand LLM architecture",
      },
      {
        name: "LLM APIs",
        topics: "OpenAI API, prompt engineering, hallucinations",
        practical: "Build a basic AI chatbot",
        outcome: "Use APIs for AI apps",
      },
    ],
  },
  {
    week: "Week 3",
    subtitle: "Advanced Applications",
    headerColor: "bg-violet-600",
    rowEven: "bg-violet-50/60",
    rowOdd: "bg-white/60",
    border: "border-violet-200",
    modules: [
      {
        name: "LangChain Apps",
        topics: "Chains, agents, memory, prompt templates",
        practical: "Create AI Q&A systems",
        outcome: "Build AI workflows",
      },
      {
        name: "Vector Databases",
        topics: "Embeddings, Pinecone, semantic search",
        practical: "Embedding generation & Pinecone demo",
        outcome: "Understand retrieval systems",
      },
      {
        name: "Mini Project",
        topics: "AI Document Q&A Assistant",
        practical: "LangChain + Pinecone integration",
        outcome: "Build AI document assistant",
      },
    ],
  },
  {
    week: "Week 4",
    subtitle: "Production & Capstone",
    headerColor: "bg-sky-600",
    rowEven: "bg-sky-50/60",
    rowOdd: "bg-white/60",
    border: "border-sky-200",
    modules: [
      {
        name: "Speech Recognition",
        topics: "Audio processing, speech-to-text systems",
        practical: "SpeechRecognition library demo",
        outcome: "Build speech-enabled systems",
      },
      {
        name: "Advanced AI Concepts",
        topics: "RAG, AI agents, deployment, evaluation",
        practical: "Deploy a simple AI app",
        outcome: "Understand AI engineering workflows",
      },
      {
        name: "Capstone Project",
        topics: "Portfolio projects and presentations",
        practical: "Project showcase and Q&A",
        outcome: "Complete industry-ready AI project",
      },
    ],
  },
];

export function CurriculumSection() {
  return (
    <section id="curriculum" className="py-20 bg-background border-t border-border">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-3">
            Course Curriculum
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A comprehensive 4-week journey — from Python Basics to Production AI Applications.
          </p>
        </motion.div>

        <div className="space-y-8">
          {weeks.map((week, wi) => (
            <motion.div
              key={week.week}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: wi * 0.08 }}
              className={`rounded-2xl border overflow-hidden ${week.border}`}
            >
              <div className={`${week.headerColor} text-white px-6 py-4 flex items-center gap-3`}>
                <span className="text-base font-bold">{week.week}</span>
                <span className="text-sm opacity-80">— {week.subtitle}</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-white/70 border-b border-current/10">
                      <th className="text-left px-5 py-3 font-semibold text-foreground w-40">Module</th>
                      <th className="text-left px-5 py-3 font-semibold text-foreground">Topics Covered</th>
                      <th className="text-left px-5 py-3 font-semibold text-foreground">Practical Session</th>
                      <th className="text-left px-5 py-3 font-semibold text-foreground">Learning Outcome</th>
                    </tr>
                  </thead>
                  <tbody>
                    {week.modules.map((mod, mi) => (
                      <tr
                        key={mod.name}
                        className={`border-b border-current/10 last:border-0 ${
                          mi % 2 === 0 ? week.rowEven : week.rowOdd
                        }`}
                      >
                        <td className="px-5 py-4 font-semibold text-foreground align-top whitespace-nowrap">
                          {mod.name}
                        </td>
                        <td className="px-5 py-4 text-muted-foreground align-top">{mod.topics}</td>
                        <td className="px-5 py-4 text-muted-foreground align-top">{mod.practical}</td>
                        <td className="px-5 py-4 align-top">
                          <span className="inline-block px-2 py-0.5 rounded-full text-xs font-medium bg-white border border-border text-foreground">
                            {mod.outcome}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

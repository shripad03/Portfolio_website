"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Cloud, Cpu, Server, ShieldCheck, Sparkles, Users } from "lucide-react"

const skillCategories = [
  {
    title: "Agentic AI",
    icon: Sparkles,
    skills: ["LangGraph", "LangChain", "AutoGen", "Tool & Function Calling", "Planning", "Checkpointed State", "Multi-Agent Workflows", "Human-in-the-Loop"],
    color: "text-purple-500",
  },
  {
    title: "LLM & RAG",
    icon: Cpu,
    skills: ["OpenAI & Claude APIs", "Multi-Provider LLMs", "RAG Pipelines", "Chunking & Ingestion", "Embeddings", "Vector Search (Pinecone, ChromaDB)", "Citations", "Hallucination Checks"],
    color: "text-cyan-500",
  },
  {
    title: "Governance & Security",
    icon: ShieldCheck,
    skills: ["Permission-Aware Tools", "Audit Logging", "Customer-Data Isolation", "Output Validation", "Prompt-Injection Screening", "STRIDE Threat Modelling", "Decision Records", "Rate Limiting"],
    color: "text-green-500",
  },
  {
    title: "Backend & Integration",
    icon: Server,
    skills: ["Python", "FastAPI", "REST APIs", "OAuth2 / SSO", "Salesforce Marketing Cloud", "OneTrust Workflows", "SQL", "Node.js", "GraphQL"],
    color: "text-blue-500",
  },
  {
    title: "Cloud, DevOps & Evaluation",
    icon: Cloud,
    skills: ["AWS", "Docker", "Render", "Vercel", "GitHub Actions", "GitLab CI", "Jenkins", "Labelled Eval Harnesses", "Regression Testing", "Smoke Testing"],
    color: "text-orange-500",
  },
  {
    title: "Leadership & Frontend",
    icon: Users,
    skills: ["Team Leadership (up to 12)", "Mentoring", "Agile Delivery", "Angular", "React", "TypeScript", "Claude Code", "GitHub Copilot", "Cursor"],
    color: "text-pink-500",
  },
]

export default function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section id="skills" className="py-24 bg-muted/40 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 opacity-20">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-secondary/20 rounded-full blur-3xl" />
      </div>

      <div className="container px-4 md:px-6">
        <div className="text-center mb-16 space-y-4">
          <Badge variant="outline" className="px-3 py-1 text-sm border-primary/20 bg-primary/5 text-primary">
            Expertise
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
            Technical Skills
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Agentic AI and RAG systems built with the governance, evaluation and delivery discipline of 12+ years in regulated industries.
          </p>
        </div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {skillCategories.map((category, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full border-muted-foreground/10 bg-card/50 backdrop-blur-sm hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
                <CardHeader className="flex flex-row items-center gap-4 pb-2">
                  <div className={`p-2 rounded-lg bg-background/50 border border-muted ${category.color}`}>
                    <category.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl font-bold">{category.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {category.skills.map((skill, idx) => (
                      <Badge key={idx} variant="secondary" className="px-2 py-1 text-sm font-normal bg-secondary/50 hover:bg-secondary transition-colors">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}


"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { FileText } from "lucide-react"

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container px-4 md:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row gap-12 items-center"
        >
          <div className="md:w-1/2">
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/0 animate-rotate" />
              <div className="absolute inset-[6px] rounded-xl overflow-hidden bg-background">
                <Image
                  src="/img1.jpeg"
                  alt="Shreepad Avhad"
                  width={600}
                  height={600}
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
          </div>

          <div className="md:w-1/2 space-y-6">
            <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">About Me</div>

            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              From Enterprise Engineering to Agentic AI
            </h2>

            <p className="text-muted-foreground">
              I'm a Senior Gen AI Engineer with 12+ years of software engineering experience across banking,
              wealth-management and insurance, and 2 years of hands-on Python building agentic AI and RAG systems with
              LangGraph, LangChain, FastAPI and vector search.
            </p>

            <p className="text-muted-foreground">
              I design for production: bounded tool use, human-in-the-loop escalation, guardrails, audit-ready records,
              labelled evaluations and threat models. I have led engineering teams of up to 12 and explain trade-offs
              clearly to technical and non-technical stakeholders. Based in Mumbai, open to remote and immediate joining.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div>
                <div className="text-3xl font-bold text-primary">12+</div>
                <div className="text-sm text-muted-foreground">Years of Experience</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">12</div>
                <div className="text-sm text-muted-foreground">Engineers Led at Peak</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">100K+</div>
                <div className="text-sm text-muted-foreground">Daily Users Served (Financial Services)</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">89%</div>
                <div className="text-sm text-muted-foreground">Live Eval Pass Rate, AI Support Agent</div>
              </div>
            </div>

            <Button variant="outline" className="gap-2 mt-4" onClick={() => window.open("/resume.pdf", "_blank")}>
              <FileText className="h-4 w-4" />
              Download Resume
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}


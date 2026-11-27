"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Briefcase, Calendar, MapPin } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const experiences = [
  {
    id: 1,
    role: "Senior Gen AI Engineer",
    company: "Visvero (client: Iterforge)",
    location: "Remote · Contract",
    period: "Jul 2026 - Present",
    description: [
      "Designed and developed LLM-powered applications, including RAG pipelines and multi-step autonomous agents using LangChain and LangGraph.",
      "Built and optimised retrieval architectures with vector databases such as ChromaDB to improve LLM response accuracy.",
      "Served as the technical point of contact for clients, covering AI solution delivery and feasibility assessments.",
      "Led the migration of legacy JavaScript and Vue.js header components to zoneless, latest Angular on a healthcare e-commerce product platform, and built a React shell application from scratch in parallel.",
      "Managed Amplience CMS changes and maintenance across development, test and production; led a team of 7 engineers through unit testing and code reviews.",
    ],
    technologies: ["LangGraph", "LangChain", "RAG", "ChromaDB", "Angular", "React", "Amplience CMS"],
  },
  {
    id: 2,
    role: "Software Engineering Specialist",
    company: "NiCE",
    location: "Pune, India · Hybrid",
    period: "May 2025 - Jul 2026",
    description: [
      "Led adoption of AI-powered coding tools (GitHub Copilot, Claude Code, ChatGPT plugins) for scaffolding, test generation and code review, raising team productivity by 20%.",
      "Ran team sessions on reviewing and validating AI-generated code and on catching AI failure modes; mentored 6 engineers.",
      "Delivered enterprise applications for financial-services clients serving 100K+ daily active users, with backend REST API integration and 95%+ uptime SLAs.",
      "Set engineering standards with GitHub Actions CI/CD, unit and Playwright tests, 80%+ coverage gates and SonarQube thresholds, cutting production bugs by 45%.",
    ],
    technologies: ["GitHub Copilot", "Claude Code", "GitHub Actions", "Playwright", "SonarQube", "REST APIs"],
  },
  {
    id: 3,
    role: "Senior Software Engineer (Engineering Manager)",
    company: "Netcore Cloud",
    location: "Mumbai, India · Hybrid",
    period: "Nov 2022 - May 2025",
    description: [
      "Evaluated the AI coding-agent stack (Cursor, Claude Code, GitHub Copilot, Windsurf, Gemini CLI, Codex) in live workflows and built team criteria for correctness, edge cases, security and performance in AI-generated output.",
      "Integrated REST and GraphQL APIs with OpenAPI contract validation and connected the platform with third-party and ERP systems; worked across the stack with Node.js and MongoDB.",
      "Built CI/CD on GitHub Actions, Docker and AWS that cut deployment time from 2 hours to 15 minutes; grew the team from 6 to 12 engineers, with 3 direct reports promoted.",
    ],
    technologies: ["Node.js", "MongoDB", "GraphQL", "OpenAPI", "Docker", "AWS", "GitHub Actions"],
  },
  {
    id: 4,
    role: "Senior Frontend Developer (Technical Lead)",
    company: "Xoriant",
    location: "Pune, India · Remote",
    period: "Jun 2020 - Oct 2022",
    description: [
      "Technical lead across three parallel projects for insurance and financial-services clients; mentored 4 engineers through code review in Agile sprints.",
      "Established a TDD culture and CI quality gates (85%+ coverage, SonarQube), reducing production defects by 40%.",
    ],
    technologies: ["Angular", "TypeScript", "RxJS", "TDD", "SonarQube"],
  },
  {
    id: 5,
    role: "Senior Software Engineer",
    company: "Zensar Technologies",
    location: "Pune, India · On-site",
    period: "Mar 2019 - Jun 2020",
    description: [
      "Delivered a customer-facing insurance enrollment portal for 50K+ users with REST API integration and NgRx state management; mentored 2 junior developers.",
    ],
    technologies: ["Angular", "NgRx", "REST APIs"],
  },
  {
    id: 6,
    role: "UI / JavaScript Developer",
    company: "Infosys (Infosys BPM)",
    location: "Pune, India · On-site",
    period: "Oct 2016 - Mar 2019",
    description: [
      "Built modules for UBS wealth-management portals in a regulated financial environment; integrated SSO/OAuth2 and maintained Jenkins CI pipelines.",
    ],
    technologies: ["JavaScript", "SSO / OAuth2", "Jenkins"],
  },
  {
    id: 7,
    role: "Application / Frontend Developer",
    company: "Inautix Technologies (BNY Mellon)",
    location: "Pune, India · On-site",
    period: "Jan 2014 - Aug 2016",
    description: [
      "Developed data-intensive frontend modules end-to-end for BNY Mellon's Pershing platform.",
    ],
    technologies: ["JavaScript", "Frontend"],
  },
]

export default function Experience() {
  const [sectionRef, sectionInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [itemInViewStates, setItemInViewStates] = useState(experiences.map(() => false))
  const itemRefs = useRef<(HTMLDivElement | null)[]>(experiences.map(() => null))

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setItemInViewStates((prev) => {
              const newState = [...prev]
              newState[index] = true
              return newState
            })
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -100px 0px"
      },
    )

    itemRefs.current.forEach((ref) => {
      if (ref) {
        observer.observe(ref)
      }
    })

    return () => {
      observer.disconnect()
    }
  }, [])

  return (
    <section id="experience" className="py-20 bg-muted/30" ref={sectionRef}>
      <div className="container px-4 md:px-6">
        <div className="text-center mb-12">
          <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary mb-4">
            Work Experience
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">My Professional Journey</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            12+ years across banking, wealth-management, insurance and product companies, now focused on agentic AI and RAG systems.
          </p>
        </div>

        <div className="relative max-w-3xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

          {experiences.map((exp, index) => {
            return (
              <motion.div
                key={exp.id}
                ref={el => {
                  if (el) itemRefs.current[index] = el
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className={`relative flex flex-col md:flex-row gap-8 mb-12 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 top-0 w-6 h-6 rounded-full bg-primary -translate-x-1/2 z-10" />

                {/* Content */}
                <div className={`md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                  <div className="bg-background border rounded-lg p-6 shadow-sm">
                    <div className="flex flex-col gap-4">
                      <div>
                        <h3 className="text-xl font-bold">{exp.role}</h3>
                        <div className="flex flex-wrap gap-x-4 gap-y-2 mt-2 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Briefcase className="h-4 w-4" />
                            <span>{exp.company}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            <span>{exp.location}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span>{exp.period}</span>
                          </div>
                        </div>
                      </div>

                      <ul className="space-y-2 text-muted-foreground">
                        {exp.description.map((item, i) => (
                          <li key={i} className="flex items-start">
                            <span className="mr-2">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2 mt-2">
                        {exp.technologies.map((tech, i) => (
                          <span key={i} className="bg-primary/10 text-primary text-xs px-2 py-1 rounded-full">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-4">
          Education: B.E. Information Technology, University of Pune (2011 - 2014)
        </p>
      </div>
    </section>
  )
}


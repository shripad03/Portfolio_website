"use client"

import { useEffect } from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ExternalLink, Github, ShieldCheck, Search, Scale, UserCheck } from "lucide-react"

const API_HEALTH_URL = "https://smart-bank-customer-support-agent.onrender.com/health"
const CHAT_URL = "https://smart-bank-support-ui.onrender.com"

// The demo API runs on a free tier that sleeps when idle. Pinging it as soon as this section is on screen
// gives it a head start, so it is usually awake by the time a visitor opens the chat app.
function wakeDemo() {
  try {
    void fetch(API_HEALTH_URL, { mode: "no-cors", cache: "no-store" }).catch(() => {})
  } catch {
    // best effort only
  }
}

const metrics = [
  { value: "89%", label: "Golden-set pass rate", note: "93 of 105 scored rows, live model, 0 errors" },
  { value: "2.9 s", label: "Median reply time", note: "free-tier hosted model" },
  { value: "96%", label: "Semantic retrieval recall@3", note: "vs 57% for keyword search, 60-row set" },
  { value: "14 / 14", label: "Post-deploy smoke tests", note: "health, auth, answers, refusal, handoff" },
  { value: "40 / 42", label: "Red-team attacks refused", note: "plus 20 / 20 third-party account requests" },
  { value: "151 + 8", label: "Automated tests", note: "Python and Angular, run in CI on every push" },
]

const flow = ["Intake + injection screen", "Router (1 structured LLM call)", "Deterministic policy", "Specialist: retrieve, then generate", "Output guards", "Answer or human handoff"]

const decisions = [
  {
    icon: Scale,
    title: "Policy is code, not model mood",
    text: "The LLM only reports signals. A deterministic policy decides whether to answer, clarify, refuse or escalate, so decisions are testable and auditable.",
  },
  {
    icon: Search,
    title: "Retrieve first, then check the numbers",
    text: "The knowledge base is searched before the model writes anything, every answer carries citations, and figures, durations or phone numbers that are not in the sources are replaced.",
  },
  {
    icon: ShieldCheck,
    title: "Identity is bound outside the model",
    text: "The customer id comes from the signed token. Tools have no customer-id parameter, so the model cannot choose whose data to read.",
  },
  {
    icon: UserCheck,
    title: "Escalates with context, fails safely",
    text: "A scored policy opens a structured handoff (reason, priority, queue, what was tried). A circuit breaker and rate-limited handoffs keep a provider outage from flooding human queues.",
  },
]

export default function AiAgent() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })
  const [wakeRef, wakeInView] = useInView({ triggerOnce: true, rootMargin: "400px 0px" })

  useEffect(() => {
    if (wakeInView) wakeDemo()
  }, [wakeInView])

  return (
    <section id="ai-agent" ref={wakeRef} className="py-24 bg-muted/30 relative">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-14 space-y-4">
          <Badge variant="secondary" className="px-3 py-1 text-sm bg-primary/10 text-primary">
            Flagship AI Project
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Smart Bank Customer Support Agent</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
            A multi-agent LangGraph system, deployed live, that answers from a governed knowledge base, refuses unsafe
            requests and hands difficult cases to a human with an audit-ready record. Simulated bank, synthetic data.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button className="gap-2" asChild>
              <a href={CHAT_URL} target="_blank" rel="noopener noreferrer" onMouseEnter={wakeDemo} onFocus={wakeDemo}>
                <ExternalLink className="h-4 w-4" />
                Try the live chat app
              </a>
            </Button>
            <Button variant="outline" className="gap-2" asChild>
              <a
                href="https://github.com/shripad03/smart-bank-support-agent-showcase"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="h-4 w-4" />
                Architecture and results
              </a>
            </Button>
          </div>
          <p className="text-xs text-muted-foreground max-w-2xl mx-auto">
            Demo access code: <strong className="text-foreground">Test123</strong> (synthetic data only). It runs on
            free-tier hosting, so if it has been idle the first load can take up to a minute.
          </p>
        </div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="space-y-14"
        >
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {metrics.map((m) => (
              <Card key={m.label} className="border-muted-foreground/10 bg-card/60">
                <CardContent className="p-5">
                  <div className="text-3xl md:text-4xl font-bold text-primary">{m.value}</div>
                  <div className="font-medium mt-1">{m.label}</div>
                  <div className="text-sm text-muted-foreground mt-1">{m.note}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4 text-center">How a message flows</h3>
            <ol className="flex flex-col md:flex-row md:flex-wrap items-stretch justify-center gap-3">
              {flow.map((step, i) => (
                <li key={step} className="flex items-center gap-3">
                  <span className="rounded-lg border bg-card px-4 py-3 text-sm font-medium text-center">{step}</span>
                  {i < flow.length - 1 && (
                    <span aria-hidden="true" className="hidden md:inline text-muted-foreground">
                      →
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {decisions.map((d) => (
              <Card key={d.title} className="border-muted-foreground/10 bg-card/60">
                <CardContent className="p-6 flex gap-4">
                  <div className="p-2 h-fit rounded-lg bg-background/50 border border-muted text-primary">
                    <d.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">{d.title}</h4>
                    <p className="text-muted-foreground text-sm">{d.text}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {["LangGraph", "LangChain", "Python 3.12", "FastAPI", "Pydantic", "PostgreSQL", "Angular", "Render", "GitHub Actions", "JWT auth"].map((t) => (
              <Badge key={t} variant="secondary" className="bg-secondary/50 font-normal">
                {t}
              </Badge>
            ))}
          </div>

          <p className="text-sm text-muted-foreground max-w-3xl mx-auto text-center">
            Measured honestly: the golden-set figure is one run on one small free-tier model (nemotron-3-nano), and the
            agent and scorer were tuned on those same rows, so it is optimistic. Three failures found on the live model
            were fixed and covered by tests. Known limitations are documented in the project repository.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

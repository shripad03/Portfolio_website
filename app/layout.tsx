import type { Metadata } from 'next'
import './globals.css'
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  metadataBase: new URL('https://shreepad-avhad.vercel.app'),
  title: 'Shreepad Avhad | Senior Gen AI Engineer',
  description:
    'Portfolio of Shreepad Avhad, Senior Gen AI Engineer: agentic AI, RAG and LLMOps with LangGraph, Python and FastAPI, backed by 12+ years of enterprise engineering. Based in Mumbai, India.',
  openGraph: {
    title: 'Shreepad Avhad | Senior Gen AI Engineer',
    description:
      'Agentic AI, RAG and LLMOps with LangGraph, Python and FastAPI. 12+ years of enterprise engineering.',
    url: '/',
    siteName: 'Shreepad Avhad',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Shreepad Avhad | Senior Gen AI Engineer',
    description:
      'Agentic AI, RAG and LLMOps with LangGraph, Python and FastAPI. 12+ years of enterprise engineering.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased text-foreground selection:bg-primary/20 selection:text-primary"
        )}
      >
        {children}
      </body>
    </html>
  )
}

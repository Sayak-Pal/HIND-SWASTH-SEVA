"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useLanguage } from "@/components/i18n/language-context"
import { LanguageSelect } from "@/components/language-select"
import { Bot, Send, User, RefreshCcw, Sparkles, Stethoscope } from "lucide-react"
import { cn } from "@/lib/utils"

const fetcher = async (url: string, body?: any) => {
  try {
    const res = await fetch(url, {
      method: body ? "POST" : "GET",
      headers: { "Content-Type": "application/json" },
      body: body ? JSON.stringify(body) : undefined,
    })
    const contentType = res.headers.get("content-type") || ""
    const isJson = contentType.includes("application/json")
    const data = isJson ? await res.json().catch(() => null) : null

    if (!res.ok) {
      return { answer: "I'm having trouble connecting to my medical database right now. Please try again or seek a real doctor if it's urgent.", demo: true, reason: "http_error" }
    }
    return data ?? { answer: "Service unavailable. Please consult a doctor immediately if this is an emergency.", demo: true, reason: "no_data" }
  } catch (err: any) {
    return { answer: "Connection error. Please check your internet.", demo: true, reason: "network_error" }
  }
}

interface Message {
  role: "user" | "assistant"
  text: string
}

export function NurseMaya() {
  const [query, setQuery] = useState("")
  const [history, setHistory] = useState<Message[]>([])
  const [loading, setLoading] = useState(false)
  const [demo, setDemo] = useState(false)
  const [demoReason, setDemoReason] = useState<string | null>(null)
  const { lang } = useLanguage()
  const scrollRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [history, loading])

  const ask = async () => {
    if (!query.trim()) return
    
    const userMsg: Message = { role: "user", text: query }
    setHistory((prev) => [...prev, userMsg])
    setQuery("")
    setLoading(true)

    // Simulate a bit of "thinking" time for natural feel
    const startTime = Date.now()

    const res = await fetcher("/api/triage", {
      question: userMsg.text,
      history: [...history, userMsg],
      lang,
    })

    // Ensure at least 600ms loading state so it doesn't flicker
    const elapsed = Date.now() - startTime
    if (elapsed < 600) await new Promise(r => setTimeout(r, 600 - elapsed))

    setDemo(!!res?.demo)
    setDemoReason(res?.reason ?? null)
    setHistory((prev) => [...prev, { role: "assistant", text: res?.answer ?? "I apologize, I couldn't process that request." }])
    setLoading(false)
  }

  const clearChat = () => {
    setHistory([])
    setDemo(false)
    setDemoReason(null)
  }

  return (
    <Card className="w-full overflow-hidden border-2 border-[var(--brand-primary)]/10 shadow-xl bg-white/50 backdrop-blur-sm">
      {/* Header */}
      <div className="bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] p-4 text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center size-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 shadow-inner">
             <Stethoscope className="size-6 text-white" />
             <div className="absolute bottom-0 right-0 size-2.5 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
          </div>
          <div>
            <h2 className="font-bold text-lg leading-none flex items-center gap-2">
              Nurse Maya
              {demo && <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded-full font-normal">Demo Mode</span>}
            </h2>
            <p className="text-xs text-white/80 font-medium">AI Symptom Triage</p>
          </div>
        </div>
        
        <div className="flex items-center gap-1">
          <div className="hidden sm:block">
             <LanguageSelect />
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={clearChat}
            className="text-white hover:bg-white/20 rounded-full"
            title="Reset Conversation"
          >
            <RefreshCcw className="size-4" />
          </Button>
        </div>
      </div>

      {/* Chat Area */}
      <div 
        ref={scrollRef}
        className="h-[400px] overflow-y-auto p-4 space-y-4 bg-slate-50/50 scroll-smooth"
      >
        {history.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-4 opacity-60">
            <div className="size-16 rounded-full bg-blue-100 flex items-center justify-center">
              <Sparkles className="size-8 text-blue-500" />
            </div>
            <div className="space-y-1">
              <p className="font-medium text-slate-900">How can I help you today?</p>
              <p className="text-sm text-slate-500 max-w-xs mx-auto">
                Describe your symptoms (e.g., "I have a headache and fever for 2 days")
              </p>
            </div>
          </div>
        )}

        {history.map((m, i) => (
          <div
            key={i}
            className={cn(
              "flex w-full",
              m.role === "user" ? "justify-end" : "justify-start"
            )}
          >
            <div
              className={cn(
                "relative max-w-[85%] px-4 py-2.5 rounded-2xl shadow-sm text-sm leading-relaxed",
                m.role === "user"
                  ? "bg-[var(--brand-primary)] text-white rounded-br-none"
                  : "bg-white text-slate-800 border border-slate-100 rounded-bl-none"
              )}
            >
              {m.role === "assistant" && (
                <Bot className="absolute -left-8 bottom-0 size-6 text-[var(--brand-primary)] opacity-50 p-1 bg-blue-100 rounded-full" />
              )}
              {m.text}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start w-full">
             <div className="bg-white border border-slate-100 px-4 py-3 rounded-2xl rounded-bl-none shadow-sm flex items-center gap-1">
                <span className="size-2 bg-[var(--brand-primary)] rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                <span className="size-2 bg-[var(--brand-primary)] rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="size-2 bg-[var(--brand-primary)] rounded-full animate-bounce"></span>
             </div>
          </div>
        )}

        {/* Demo Errors */}
        {demo && demoReason && (
          <div className="text-center my-2">
            <span className="text-[10px] bg-amber-50 text-amber-600 px-2 py-1 rounded-full border border-amber-200">
               ⚠️ System Alert: {demoReason}
            </span>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-3 bg-white border-t border-slate-100">
        <form 
          onSubmit={(e) => { e.preventDefault(); ask(); }}
          className="flex gap-2 items-end"
        >
          <Input
            placeholder="Type your symptoms here..."
            className="flex-1 min-h-[44px] bg-slate-50 border-slate-200 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-0 rounded-xl"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Button
            type="submit"
            disabled={!query.trim() || loading}
            className={cn(
              "size-11 rounded-xl shrink-0 transition-all duration-200",
              query.trim() 
                ? "bg-[var(--brand-primary)] hover:bg-[var(--brand-accent)] text-white shadow-md hover:shadow-lg hover:-translate-y-0.5" 
                : "bg-slate-100 text-slate-400"
            )}
          >
            <Send className={cn("size-5", query.trim() && "ml-0.5")} />
          </Button>
        </form>
        
        <p className="text-[10px] text-center text-muted-foreground mt-2">
          Disclaimer: AI generated. Not medical advice. For emergencies call 112/911.
        </p>
      </div>
    </Card>
  )
}

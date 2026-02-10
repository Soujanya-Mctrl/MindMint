"use client"

import * as React from "react"
import { SendHorizontal, Sparkles, MessageSquare, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { Skeleton } from "@/components/ui/skeleton"

export function ChatPanel() {
    const [input, setInput] = React.useState("")
    const [messages, setMessages] = React.useState([
        { role: 'ai', text: "Hello! I'm ready to help you analyze your documents. What are we studying today?" }
    ])
    const [isThinking, setIsThinking] = React.useState(false)
    const [tokensUsed, setTokensUsed] = React.useState(1240)
    const tokenLimit = 8000
    const scrollRef = React.useRef<HTMLDivElement>(null)

    // Auto-scroll to bottom on new messages
    React.useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight
        }
    }, [messages, isThinking])

    const handleSend = (e?: React.FormEvent) => {
        e?.preventDefault()
        if (!input.trim()) return

        const userMsg = input.trim()
        setInput("")
        setMessages(prev => [...prev, { role: 'user', text: userMsg }])
        setTokensUsed(prev => Math.min(tokenLimit, prev + Math.floor(userMsg.length / 4)))

        // Trigger AI response
        setIsThinking(true)
        setTimeout(() => {
            setIsThinking(false)
            const response = getMockResponse(userMsg)
            setMessages(prev => [...prev, {
                role: 'ai',
                text: response
            }])
            setTokensUsed(prev => Math.min(tokenLimit, prev + Math.floor(response.length / 4)))
        }, 1500)
    }

    const getMockResponse = (query: string) => {
        const lower = query.toLowerCase()
        if (lower.includes("summarize")) return "Based on the provided lecture notes, the core concepts revolve around 'Mind Mapping' and 'Cognitive Load Theory'. I've identified 3 key takeaways: Retention optimization, Visual cues, and Spaced repetition."
        if (lower.includes("hello") || lower.includes("hi")) return "Hi there! I'm scanning your current workspace. Let me know if you need help with specific concepts."
        return "That's an interesting question. Looking at your study patterns, I'd suggest focusing on the relational data between these two topics."
    }

    return (
        <div className="flex h-full flex-col bg-card/20 backdrop-blur-sm">
            <header className="flex h-14 items-center justify-between border-b border-border px-4 bg-card/50 backdrop-blur-md sticky top-0 z-10 shrink-0">
                <div className="flex flex-col justify-center">
                    <h2 className="font-bold text-[11px] flex items-center gap-2 tracking-widest text-foreground/80">
                        <MessageSquare className="h-3.5 w-3.5 text-accent" />
                        AI COMPANION
                    </h2>
                    <div className="flex items-center gap-1.5 mt-0.5">
                        <div className="h-0.5 w-16 bg-muted rounded-full overflow-hidden">
                            <div
                                className="h-full bg-accent/70 transition-all duration-500"
                                style={{ width: `${(tokensUsed / tokenLimit) * 100}%` }}
                            />
                        </div>
                        <span className="text-[7px] font-black uppercase tracking-tighter text-muted-foreground/60">
                            {tokensUsed} / {tokenLimit}
                        </span>
                    </div>
                </div>

                <div className="flex items-center gap-2 bg-background/50 px-2 py-1 rounded-full border border-border/50">
                    <div className="h-1.5 w-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)] animate-pulse" />
                    <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Active</span>
                </div>
            </header>

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                {messages.map((msg, i) => (
                    <div key={i} className={cn("flex gap-3", msg.role === 'user' ? "flex-row-reverse" : "")}>
                        <div className={cn(
                            "h-8 w-8 rounded-full flex items-center justify-center shrink-0 border text-xs font-bold shadow-sm",
                            msg.role === 'ai' ? "bg-accent/20 border-accent/30 text-accent" : "bg-primary/20 border-primary/30 text-primary"
                        )}>
                            {msg.role === 'ai' ? 'AI' : 'ME'}
                        </div>
                        <div className={cn("space-y-2 max-w-[85%]", msg.role === 'user' ? "text-right" : "")}>
                            <div className={cn(
                                "rounded-2xl px-4 py-2 text-sm shadow-sm transition-all duration-300",
                                msg.role === 'ai'
                                    ? "rounded-tl-none bg-card border border-border"
                                    : "rounded-tr-none bg-primary text-primary-foreground shadow-md"
                            )}>
                                <p>{msg.text}</p>
                            </div>
                        </div>
                    </div>
                ))}

                {isThinking && (
                    <div className="flex gap-3 animate-in fade-in duration-300">
                        <div className="h-8 w-8 rounded-full bg-accent/20 flex items-center justify-center shrink-0 border border-accent/30 text-xs font-bold text-accent">
                            AI
                        </div>
                        <div className="flex-1 space-y-2 max-w-[80%]">
                            <div className="flex items-center gap-2 mb-1">
                                <Zap className="h-2 w-2 text-accent animate-bounce" />
                                <span className="text-[8px] font-bold text-accent uppercase tracking-wider">MindMint Thinking...</span>
                            </div>
                            <Skeleton className="h-4 w-full bg-muted/40 rounded-lg" />
                            <Skeleton className="h-4 w-[85%] bg-muted/30 rounded-lg" />
                            <Skeleton className="h-4 w-[60%] bg-muted/20 rounded-lg" />
                        </div>
                    </div>
                )}
            </div>

            <div className="p-4 border-t border-border bg-background/40">
                <form className="relative flex items-center" onSubmit={handleSend}>
                    <Input
                        placeholder="Ask anything..."
                        className="pr-12 bg-card/50 border-accent/20 focus-visible:ring-accent/50"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        disabled={isThinking}
                    />
                    <Button
                        size="icon"
                        variant="ghost"
                        type="submit"
                        className="absolute right-1 text-accent hover:text-accent hover:bg-accent/10 h-8 w-8"
                        disabled={!input.trim() || isThinking}
                    >
                        <SendHorizontal className="h-4 w-4" />
                    </Button>
                </form>
            </div>
        </div>
    )
}

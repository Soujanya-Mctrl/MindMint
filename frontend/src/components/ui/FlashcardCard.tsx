"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Sparkles } from "lucide-react"

interface FlashcardCardProps {
    question: string
    answer: string
    topic?: string
}

export function FlashcardCard({ question, answer, topic }: FlashcardCardProps) {
    const [isFlipped, setIsFlipped] = React.useState(false)

    return (
        <div
            className="group h-[240px] w-full [perspective:1000px] cursor-pointer"
            onClick={() => setIsFlipped(!isFlipped)}
        >
            <div className={cn(
                "relative h-full w-full rounded-2xl transition-all duration-500 [transform-style:preserve-3d] shadow-lg",
                isFlipped ? "[transform:rotateY(180deg)]" : ""
            )}>
                {/* Front */}
                <div className="absolute inset-0 h-full w-full rounded-2xl bg-card border border-border flex flex-col p-6 [backface-visibility:hidden]">
                    <div className="flex justify-between items-start mb-4">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-accent bg-accent/10 px-2 py-1 rounded">
                            {topic || "General"}
                        </span>
                        <Sparkles className="h-3 w-3 text-accent/40" />
                    </div>
                    <div className="flex-1 flex items-center justify-center text-center">
                        <h3 className="text-base font-semibold leading-tight">{question}</h3>
                    </div>
                    <div className="mt-4 text-[10px] text-center text-muted-foreground font-medium">
                        Click to reveal answer
                    </div>
                </div>

                {/* Back */}
                <div className="absolute inset-0 h-full w-full rounded-2xl bg-accent text-accent-foreground flex flex-col p-6 [backface-visibility:hidden] [transform:rotateY(180deg)] shadow-xl">
                    <div className="flex justify-between items-start mb-4">
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-white/20 px-2 py-1 rounded">
                            Answer
                        </span>
                    </div>
                    <div className="flex-1 flex items-center justify-center text-center overflow-y-auto custom-scrollbar">
                        <p className="text-sm font-medium leading-relaxed">{answer}</p>
                    </div>
                    <div className="mt-4 text-[10px] text-center text-accent-foreground/60 font-medium">
                        Click to flip back
                    </div>
                </div>
            </div>
        </div>
    )
}

"use client"

import * as React from "react"
import { FlashcardCard } from "@/components/ui/FlashcardCard"
import { QuizMode } from "@/components/features/QuizMode"
import { Button } from "@/components/ui/button"
import {
    BrainCircuit,
    Plus,
    Sparkles,
    Search,
    BookOpen,
    Trophy,
    GraduationCap
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

export function FlashcardManager() {
    const [searchQuery, setSearchQuery] = React.useState("")
    const [isGenerating, setIsGenerating] = React.useState(false)
    const [mode, setMode] = React.useState<'review' | 'quiz'>('review')

    const flashcards = [
        {
            question: "What is Cognitive Load Theory?",
            answer: "A theory that suggests our working memory has a finite capacity, and instructional design should avoid overloading it to maximize learning.",
            topic: "Psychology"
        },
        {
            question: "Explain Spaced Repetition.",
            answer: "A learning technique that incorporates increasing intervals of time between subsequent review of previously learned material.",
            topic: "Study Skills"
        },
        {
            question: "How does Mind Mapping improve retention?",
            answer: "By creating visual hierarchies and associations, it mimics how the brain naturally organizes information, making it easier to retrieve.",
            topic: "Visual Learning"
        },
        {
            question: "What are the three pillars of MindMint?",
            answer: "Synthesize, Visualize, and Optimize. Turning documents into interactive knowledge.",
            topic: "General"
        }
    ]

    const handleGenerate = () => {
        setIsGenerating(true)
        setTimeout(() => setIsGenerating(false), 2000)
    }

    return (
        <div className="h-full flex flex-col bg-background/50">
            <header className="h-14 flex items-center justify-between px-6 border-b border-border bg-background/50 backdrop-blur-md sticky top-0 z-20">
                <div className="flex items-center gap-2">
                    <BrainCircuit className="h-5 w-5 text-accent" />
                    <h2 className="font-semibold text-sm">Study Mode {mode === 'quiz' ? '— MCQ' : ''}</h2>
                </div>
                <div className="flex items-center gap-2">
                    <Button
                        variant="gradient"
                        size="sm"
                        className="gap-2"
                        onClick={handleGenerate}
                        disabled={isGenerating || mode === 'quiz'}
                    >
                        <Sparkles className={cn("h-4 w-4", isGenerating ? "animate-spin" : "")} />
                        {isGenerating ? "Generating..." : "Generate Cards"}
                    </Button>
                </div>
            </header>

            <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                <div className="max-w-6xl mx-auto space-y-8">
                    {/* Welcome Section */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div className="space-y-1">
                            <h1 className="text-2xl font-bold tracking-tight">
                                {mode === 'review' ? 'Your Flashcards' : 'Quick Quiz'}
                            </h1>
                            <p className="text-muted-foreground text-sm">
                                {mode === 'review'
                                    ? 'Review your generated snippets and prepare for Mastery.'
                                    : 'Test your knowledge with these automatically generated multiple choice questions.'}
                            </p>
                        </div>

                        <div className="flex items-center gap-4 bg-muted/30 p-1 rounded-xl border border-border/50">
                            <Button
                                variant="ghost"
                                size="sm"
                                className={cn("gap-2 rounded-lg transition-all", mode === 'review' ? "bg-background shadow-sm text-accent" : "text-muted-foreground hover:text-foreground")}
                                onClick={() => setMode('review')}
                            >
                                <BookOpen className="h-4 w-4" />
                                Review
                            </Button>
                            <Button
                                variant="ghost"
                                size="sm"
                                className={cn("gap-2 rounded-lg transition-all", mode === 'quiz' ? "bg-background shadow-sm text-accent" : "text-muted-foreground hover:text-foreground")}
                                onClick={() => setMode('quiz')}
                            >
                                <Trophy className="h-4 w-4" />
                                Quiz
                            </Button>
                            <Button variant="ghost" size="sm" className="gap-2 rounded-lg text-muted-foreground hover:text-foreground disabled:opacity-50" disabled>
                                <GraduationCap className="h-4 w-4" />
                                Mastery
                            </Button>
                        </div>
                    </div>

                    {mode === 'review' ? (
                        <>
                            {/* Stats Dashboard */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="bg-card/40 border border-border p-4 rounded-2xl flex items-center gap-4">
                                    <div className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center">
                                        <Plus className="h-5 w-5 text-accent" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-muted-foreground font-medium">Total Cards</p>
                                        <p className="text-xl font-bold">128</p>
                                    </div>
                                </div>
                                <div className="bg-card/40 border border-border p-4 rounded-2xl flex items-center gap-4">
                                    <div className="h-10 w-10 rounded-full bg-green-500/20 flex items-center justify-center">
                                        <Trophy className="h-5 w-5 text-green-500" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-muted-foreground font-medium">Mastered</p>
                                        <p className="text-xl font-bold">42</p>
                                    </div>
                                </div>
                                <div className="bg-card/40 border border-border p-4 rounded-2xl flex items-center gap-4">
                                    <div className="h-10 w-10 rounded-full bg-amber-500/20 flex items-center justify-center">
                                        <GraduationCap className="h-5 w-5 text-amber-500" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-muted-foreground font-medium">Next Session</p>
                                        <p className="text-xl font-bold text-amber-500">In 2h</p>
                                    </div>
                                </div>
                            </div>

                            {/* Search & Filter */}
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    placeholder="Filter by topic or keywords..."
                                    className="pl-9 bg-card/50 border-border/50 h-10"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>

                            {/* Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {flashcards.map((card, i) => (
                                    <FlashcardCard
                                        key={i}
                                        question={card.question}
                                        answer={card.answer}
                                        topic={card.topic}
                                    />
                                ))}
                            </div>
                        </>
                    ) : (
                        <QuizMode />
                    )}
                </div>
            </div>
        </div>
    )
}

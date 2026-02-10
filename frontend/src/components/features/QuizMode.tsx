"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
    CheckCircle2,
    XCircle,
    ChevronRight,
    RotateCcw,
    Timer,
    Flame
} from "lucide-react"

interface Question {
    id: number
    text: string
    options: string[]
    correctAnswer: number
    explanation: string
}

export function QuizMode() {
    const [currentStep, setCurrentStep] = React.useState(0)
    const [selectedOption, setSelectedOption] = React.useState<number | null>(null)
    const [isAnswered, setIsAnswered] = React.useState(false)
    const [score, setScore] = React.useState(0)
    const [isFinished, setIsFinished] = React.useState(false)

    const questions: Question[] = [
        {
            id: 1,
            text: "Which cognitive theory suggests that working memory has limited capacity?",
            options: [
                "Constructivism",
                "Cognitive Load Theory",
                "Social Learning Theory",
                "Behaviorism"
            ],
            correctAnswer: 1,
            explanation: "Cognitive Load Theory, developed by John Sweller, focuses on the load on working memory during instruction."
        },
        {
            id: 2,
            text: "What is the primary benefit of Spaced Repetition?",
            options: [
                "Faster reading speed",
                "Improved long-term retention",
                "Higher IQ scores",
                "Reduced focus requirements"
            ],
            correctAnswer: 1,
            explanation: "Spaced repetition leverages the spacing effect to dramatically improve long-term memory and recall."
        },
        {
            id: 3,
            text: "In the context of MindMint, what does 'Synthesize' refer to?",
            options: [
                "Deleting redundant files",
                "Converting raw documents into structured knowledge",
                "Translating text to other languages",
                "Recording audio notes"
            ],
            correctAnswer: 1,
            explanation: "Synthesis is the process of extracting the most important concepts and organizing them for better understanding."
        }
    ]

    const handleOptionSelect = (index: number) => {
        if (isAnswered) return
        setSelectedOption(index)
    }

    const handleCheck = () => {
        if (selectedOption === null) return
        setIsAnswered(true)
        if (selectedOption === questions[currentStep].correctAnswer) {
            setScore(prev => prev + 1)
        }
    }

    const handleNext = () => {
        if (currentStep < questions.length - 1) {
            setCurrentStep(prev => prev + 1)
            setSelectedOption(null)
            setIsAnswered(false)
        } else {
            setIsFinished(true)
        }
    }

    const resetQuiz = () => {
        setCurrentStep(0)
        setSelectedOption(null)
        setIsAnswered(false)
        setScore(0)
        setIsFinished(false)
    }

    if (isFinished) {
        return (
            <div className="flex flex-col items-center justify-center p-8 space-y-6 animate-in fade-in zoom-in duration-500">
                <div className="h-24 w-24 rounded-full bg-accent/20 flex items-center justify-center border-2 border-accent/50">
                    <Flame className="h-12 w-12 text-accent" />
                </div>
                <div className="text-center space-y-2">
                    <h2 className="text-3xl font-bold">Quiz Complete!</h2>
                    <p className="text-muted-foreground">You scored {score} out of {questions.length}</p>
                </div>
                <div className="flex gap-4">
                    <Button variant="outline" className="gap-2" onClick={resetQuiz}>
                        <RotateCcw className="h-4 w-4" />
                        Try Again
                    </Button>
                    <Button variant="gradient" className="gap-2">
                        View Analytics
                    </Button>
                </div>
            </div>
        )
    }

    const q = questions[currentStep]

    return (
        <div className="max-w-3xl mx-auto w-full p-6 space-y-8 animate-in slide-in-from-bottom-4 duration-500">
            {/* Progress Header */}
            <div className="flex items-center justify-between">
                <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-accent">Question {currentStep + 1} of {questions.length}</span>
                    <div className="h-1.5 w-48 bg-muted rounded-full overflow-hidden">
                        <div
                            className="h-full bg-accent transition-all duration-500"
                            style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
                        />
                    </div>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                    <Timer className="h-4 w-4" />
                    <span className="text-xs font-mono">02:45</span>
                </div>
            </div>

            {/* Question Card */}
            <div className="space-y-6">
                <h2 className="text-xl md:text-2xl font-semibold leading-tight">{q.text}</h2>

                <div className="grid gap-3">
                    {q.options.map((option, i) => {
                        const isSelected = selectedOption === i
                        const isCorrect = isAnswered && i === q.correctAnswer
                        const isWrong = isAnswered && isSelected && i !== q.correctAnswer

                        return (
                            <button
                                key={i}
                                onClick={() => handleOptionSelect(i)}
                                disabled={isAnswered}
                                className={cn(
                                    "flex items-center justify-between p-4 rounded-xl border-2 text-left transition-all duration-200 group",
                                    !isAnswered && !isSelected && "border-border bg-card hover:border-accent/40 hover:bg-accent/5",
                                    !isAnswered && isSelected && "border-accent bg-accent/10 shadow-md",
                                    isAnswered && isCorrect && "border-green-500 bg-green-500/10",
                                    isAnswered && isWrong && "border-destructive bg-destructive/10 opacity-80",
                                    isAnswered && !isCorrect && !isWrong && "border-border opacity-40"
                                )}
                            >
                                <span className="font-medium">{option}</span>
                                {isCorrect && <CheckCircle2 className="h-5 w-5 text-green-500" />}
                                {isWrong && <XCircle className="h-5 w-5 text-destructive" />}
                            </button>
                        )
                    })}
                </div>
            </div>

            {/* Feedback & Actions */}
            <div className="min-h-[100px] flex flex-col justify-end">
                {isAnswered && (
                    <div className="bg-muted/30 border border-border rounded-xl p-4 mb-6 animate-in fade-in slide-in-from-top-2">
                        <p className="text-sm italic text-muted-foreground">
                            <span className="font-bold text-foreground not-italic mr-2">Explanation:</span>
                            {q.explanation}
                        </p>
                    </div>
                )}

                <div className="flex justify-end gap-3">
                    {!isAnswered ? (
                        <Button
                            variant="gradient"
                            size="lg"
                            disabled={selectedOption === null}
                            onClick={handleCheck}
                            className="px-8 shadow-lg shadow-accent/20"
                        >
                            Check Answer
                        </Button>
                    ) : (
                        <Button
                            variant="gradient"
                            size="lg"
                            onClick={handleNext}
                            className="px-8 gap-2 shadow-lg shadow-accent/20"
                        >
                            {currentStep === questions.length - 1 ? "Finish Quiz" : "Next Question"}
                            <ChevronRight className="h-4 w-4" />
                        </Button>
                    )}
                </div>
            </div>
        </div>
    )
}

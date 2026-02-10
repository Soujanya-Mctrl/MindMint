"use client"


import { Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

interface EmptyStateProps {
    icon?: React.ReactNode
    title: string
    description?: string
    className?: string
}

export function EmptyState({ icon, title, description, className }: EmptyStateProps) {
    return (
        <div className={cn("flex flex-col items-center justify-center p-8 text-center", className)}>
            <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-accent/5 text-accent shadow-2xl shadow-accent/10 ring-1 ring-accent/20">
                {icon || <Sparkles className="h-10 w-10" />}
            </div>

            <h3 className="mb-2 text-2xl font-bold text-foreground">
                {title}
            </h3>

            {description && (
                <p className="max-w-xs text-muted-foreground">
                    {description}
                </p>
            )}
        </div>
    )
}

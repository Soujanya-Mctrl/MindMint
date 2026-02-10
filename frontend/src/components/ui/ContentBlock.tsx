"use client"

import { cn } from "@/lib/utils"
import { motion, HTMLMotionProps } from "framer-motion"

interface ContentBlockProps extends Omit<HTMLMotionProps<"div">, "children"> {
    title?: string
    active?: boolean
    children?: React.ReactNode
}

export function ContentBlock({ className, title, active, children, ...props }: ContentBlockProps) {
    return (
        <motion.div
            whileHover={{ y: -2, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.5)" }}
            className={cn(
                "relative overflow-hidden rounded-xl border bg-card/30 backdrop-blur-sm p-6 transition-all duration-300",
                active ? "border-accent/50 shadow-lg shadow-accent/5" : "border-border hover:border-accent/30",
                className
            )}
            {...props}
        >
            {active && (
                <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-accent to-primary" />
            )}

            {title && (
                <h3 className="mb-4 text-lg font-semibold tracking-tight text-foreground/90">
                    {title}
                </h3>
            )}

            {children}
        </motion.div>
    )
}

"use client"

import { motion } from "framer-motion"
import { FileText, MoreVertical, CheckCircle2, Loader2 } from "lucide-react"


interface FileCardProps {
    name: string
    status: "uploading" | "completed" | "error"
    size?: string
    index?: number
}

export function FileCard({ name, status, size = "2MB", index = 0 }: FileCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ delay: index * 0.1, duration: 0.3 }}
            className="group relative flex items-center justify-between rounded-lg border border-border bg-card/50 p-3 hover:bg-muted/50 transition-colors w-full mb-2 cursor-pointer"
            whileHover={{ scale: 1.02, x: 4 }}
        >
            <div className="flex items-center gap-3 overflow-hidden">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent group-hover:bg-accent/20 transition-colors">
                    <FileText className="h-5 w-5" />
                </div>
                <div className="flex flex-col min-w-0">
                    <span className="truncate text-sm font-medium text-foreground">{name}</span>
                    <span className="text-xs text-muted-foreground">{size}</span>
                </div>
            </div>

            <div className="flex items-center gap-2">
                {status === "uploading" && (
                    <Loader2 className="h-4 w-4 animate-spin text-accent" />
                )}
                {status === "completed" && (
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                )}
                <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-muted rounded text-muted-foreground">
                    <MoreVertical className="h-4 w-4" />
                </button>
            </div>
        </motion.div>
    )
}

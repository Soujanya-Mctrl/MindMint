"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

const DropdownMenuContext = React.createContext<{
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
} | null>(null)

export function DropdownMenu({ children }: { children: React.ReactNode }) {
    const [isOpen, setIsOpen] = React.useState(false)
    const containerRef = React.useRef<HTMLDivElement>(null)

    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false)
            }
        }
        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside)
        }
        return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [isOpen])

    return (
        <DropdownMenuContext.Provider value={{ isOpen, setIsOpen }}>
            <div ref={containerRef} className="relative inline-block text-left">
                {children}
            </div>
        </DropdownMenuContext.Provider>
    )
}

export function DropdownMenuTrigger({ asChild, children }: { asChild?: boolean, children: React.ReactNode }) {
    const context = React.useContext(DropdownMenuContext)
    if (!context) return children

    return (
        <div
            className="cursor-pointer"
            onClick={() => context.setIsOpen(!context.isOpen)}
        >
            {children}
        </div>
    )
}

export function DropdownMenuContent({ children, className }: { children: React.ReactNode, className?: string }) {
    const context = React.useContext(DropdownMenuContext)
    if (!context || !context.isOpen) return null

    return (
        <div className={cn(
            "absolute right-0 z-50 mt-2 w-56 origin-top-right rounded-xl border border-border bg-card/90 backdrop-blur-xl p-1.5 shadow-2xl animate-in fade-in zoom-in-95 duration-200 ring-1 ring-black/5",
            className
        )}>
            {children}
        </div>
    )
}

export function DropdownMenuItem({ onClick, children, className }: { onClick?: () => void, children: React.ReactNode, className?: string }) {
    const context = React.useContext(DropdownMenuContext)

    const handleClick = () => {
        onClick?.()
        context?.setIsOpen(false)
    }

    return (
        <button
            onClick={handleClick}
            className={cn(
                "flex w-full items-center rounded-lg px-3 py-2 text-sm font-medium transition-all hover:bg-accent hover:text-accent-foreground active:scale-[0.98]",
                className
            )}
        >
            {children}
        </button>
    )
}

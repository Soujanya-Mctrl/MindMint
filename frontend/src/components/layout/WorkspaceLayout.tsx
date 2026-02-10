"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { LayoutGrid, MessageSquare, FileText, BrainCircuit, ListChecks, NotebookPen } from "lucide-react"
import dynamic from "next/dynamic"

// Dynamic imports with loading skeletons
const UploadPanel = dynamic(() => import("@/components/features/UploadPanel").then(mod => mod.UploadPanel), {
    loading: () => <div className="h-full w-full bg-card/20 animate-pulse" />
})
const ChatPanel = dynamic(() => import("@/components/features/ChatPanel").then(mod => mod.ChatPanel), {
    loading: () => <div className="h-full w-full bg-card/20 animate-pulse" />
})
const WriterSpace = dynamic(() => import("@/components/features/WriterSpace").then(mod => mod.WriterSpace), {
    loading: () => <div className="h-full w-full bg-card/20 animate-pulse" />
})
const FlashcardManager = dynamic(() => import("@/components/features/FlashcardManager").then(mod => mod.FlashcardManager), {
    loading: () => <div className="h-full w-full bg-card/20 animate-pulse" />
})

export function WorkspaceLayout() {
    const [isMobile, setIsMobile] = React.useState(false)
    const [activeTab, setActiveTab] = React.useState("writer")
    const [isCollapsed, setIsCollapsed] = React.useState(false)
    const [isEditing, setIsEditing] = React.useState(false)

    const toggleSidebar = () => setIsCollapsed(!isCollapsed)
    const handleNewNote = () => {
        setIsEditing(true)
        setActiveTab("writer")
    }

    const handleGoHome = () => {
        setIsEditing(false)
        setActiveTab("writer")
    }

    React.useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768)
        checkMobile()
        window.addEventListener("resize", checkMobile)
        return () => window.removeEventListener("resize", checkMobile)
    }, [])

    if (isMobile) {
        return (
            <div className="flex h-screen flex-col bg-background text-foreground overflow-hidden">
                <main className="flex-1 overflow-hidden relative">
                    {activeTab === "upload" && <UploadPanel isCollapsed={false} onToggle={() => { }} onNewNote={handleNewNote} />}
                    {activeTab === "writer" && <WriterSpace isEditing={isEditing} onNewNote={handleNewNote} />}
                    {activeTab === "study" && <FlashcardManager />}
                    {activeTab === "chat" && <ChatPanel />}
                </main>

                <nav className="h-16 border-t border-border bg-card/80 backdrop-blur-md flex justify-around items-center px-4 safe-area-bottom">
                    <Button
                        variant="ghost"
                        size="icon"
                        className={activeTab === "upload" ? "bg-accent/20 text-accent" : "text-muted-foreground"}
                        onClick={() => setActiveTab("upload")}
                    >
                        <LayoutGrid className="h-5 w-5" />
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        className={activeTab === "writer" ? "bg-accent/20 text-accent" : "text-muted-foreground"}
                        onClick={() => setActiveTab("writer")}
                    >
                        <FileText className="h-5 w-5" />
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        className={activeTab === "study" ? "bg-accent/20 text-accent" : "text-muted-foreground"}
                        onClick={() => setActiveTab("study")}
                    >
                        <BrainCircuit className="h-5 w-5" />
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        className={activeTab === "chat" ? "bg-accent/20 text-accent" : "text-muted-foreground"}
                        onClick={() => setActiveTab("chat")}
                    >
                        <MessageSquare className="h-5 w-5" />
                    </Button>
                </nav>
            </div>
        )
    }

    return (
        <div className="h-screen w-full bg-dot-matrix bg-background text-foreground overflow-hidden p-2">
            <div className="flex h-full w-full rounded-xl border border-border bg-card/30 backdrop-blur-sm overflow-hidden shadow-2xl">
                <div
                    className={cn(
                        "border-r border-border bg-card/40 backdrop-blur-md transition-all duration-300 ease-in-out shrink-0",
                        isCollapsed ? "w-[80px]" : "w-[300px]"
                    )}
                >
                    <UploadPanel isCollapsed={isCollapsed} onToggle={toggleSidebar} onNewNote={handleNewNote} />
                </div>

                <div className="flex-1 bg-transparent/10 min-w-0">
                    {activeTab === "writer" || activeTab === "study" ? (
                        <WriterSpace
                            isEditing={isEditing}
                            onNewNote={handleNewNote}
                            onGoHome={handleGoHome}
                            activeTab={activeTab}
                            onTabChange={setActiveTab}
                        />
                    ) : (
                        <div className="h-full items-center justify-center flex text-muted-foreground italic">Select a module to begin</div>
                    )}
                </div>

                <div className="w-[350px] border-l border-border bg-card/40 backdrop-blur-md shrink-0">
                    <ChatPanel />
                </div>
            </div>
        </div>
    )
}

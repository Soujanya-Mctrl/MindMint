"use client"

import * as React from "react"
import dynamic from "next/dynamic"
import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/ui/EmptyState"
import {
    Plus,
    NotebookPen,
    Sparkles,
    Wand2,
    Type,
    ListChecks,
    Quote,
    FileText,
    History,
    RotateCcw as RefreshCcw,
    Share2,
    Download,
    BrainCircuit
} from "lucide-react"
import { cn } from "@/lib/utils"
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip"

import { exportContent, shareWorkspace } from "@/lib/export-utility"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface WriterSpaceProps {
    isEditing?: boolean
    onNewNote?: () => void
    onGoHome?: () => void
    activeTab?: string
    onTabChange?: (tab: string) => void
}

interface TextBlock {
    id: string
    content: string
}

interface NoteMeta {
    id: string
    title: string
    preview: string
    timestamp: string
}

const mockRecentNotes: NoteMeta[] = [
    { id: 'recent-1', title: 'Molecular Biology Basics', preview: 'Molecular biology is the branch of biology that concerns the molecular basis of biological activity...', timestamp: '2 hours ago' },
    { id: 'recent-2', title: 'Calculus III - Vectors', preview: 'Vectors are mathematical entities that have both magnitude and direction...', timestamp: 'Yesterday' },
    { id: 'recent-3', title: 'History of Renaissance', preview: 'The Renaissance was a fervent period of European cultural, artistic, political and economic “rebirth”...', timestamp: '3 days ago' },
]

const FlashcardManager = dynamic(() => import("@/components/features/FlashcardManager").then(mod => mod.FlashcardManager))

export function WriterSpace({ isEditing = false, onNewNote, onGoHome, activeTab = "writer", onTabChange }: WriterSpaceProps) {
    const [blocks, setBlocks] = React.useState<TextBlock[]>([
        { id: '1', content: "Mind Mapping is a visual thinking tool that helps structure information, helping you to better analyze, comprehend, synthesize, recall and generate new ideas." }
    ])
    const [isSaving, setIsSaving] = React.useState(false)
    const [activeBlock, setActiveBlock] = React.useState<string | null>(null)
    const [isThinking, setIsThinking] = React.useState<string | null>(null)
    const [isExporting, setIsExporting] = React.useState(false)

    // Simulate auto-save
    React.useEffect(() => {
        if (blocks.length > 0) {
            setIsSaving(true)
            const timer = setTimeout(() => setIsSaving(false), 800)
            return () => clearTimeout(timer)
        }
    }, [blocks])

    const handleShare = async () => {
        const result: any = await shareWorkspace()
        if (result.success) {
            alert(`Success: Share link (${result.url}) copied to clipboard!`)
        }
    }

    const onExport = async (format: 'md' | 'pdf' | 'txt') => {
        setIsExporting(true)
        const fullContent = blocks.map(b => b.content).join('\n\n')
        const result: any = await exportContent(fullContent, format)
        if (result.success) {
            alert(result.message)
        }
        setIsExporting(false)
    }

    const handleBlockAction = (blockId: string, action: string) => {
        setIsThinking(blockId)
        setTimeout(() => {
            setBlocks(prev => prev.map(b => {
                if (b.id !== blockId) return b
                let newContent = b.content
                if (action === 'simplify') newContent = "Mind mapping helps you organize and remember ideas visually."
                if (action === 'expand') newContent = b.content + " Detailed nodes represent concepts, connected by lines that show relationships, creating a non-linear network of information."
                if (action === 'examples') newContent = b.content + " Examples include using hierarchical branches for biology notes or central topics for project planning."
                return { ...b, content: newContent }
            }))
            if (action === 'flashcard') alert("Magic: Block converted to a Flashcard in your Study tab!")
            if (action === 'mcq') alert("Magic: Block converted to a Quiz Question in your Study tab!")
            setIsThinking(null)
        }, 1500)
    }

    const addBlock = () => {
        const newId = Date.now().toString()
        setBlocks(prev => [...prev, { id: newId, content: "" }])
        setActiveBlock(newId)
    }

    const NavItem = ({ id, label, icon: Icon }: { id: string, label: string, icon: any }) => (
        <button
            onClick={() => onTabChange?.(id)}
            className={cn(
                "flex items-center gap-2 px-4 h-full text-[11px] font-bold uppercase tracking-widest transition-all relative",
                activeTab === id ? "text-accent" : "text-muted-foreground hover:text-foreground"
            )}
        >
            <Icon className="h-3.5 w-3.5" />
            {label}
            {activeTab === id && (
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-accent animate-in fade-in duration-300" />
            )}
        </button>
    )

    return (
        <div className="relative h-full flex flex-col">
            <header className="h-14 flex items-center justify-between px-6 border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-10 shrink-0">
                <div className="flex items-center h-full gap-8">
                    <button
                        onClick={onGoHome}
                        className="flex items-center gap-2 mr-4 hover:opacity-80 transition-opacity active:scale-95 group"
                    >
                        <div className="h-6 w-6 rounded bg-accent flex items-center justify-center group-hover:rotate-12 transition-transform">
                            <Sparkles className="h-3.5 w-3.5 text-white" />
                        </div>
                        <span className="text-[14px] font-black tracking-tighter uppercase">MindMint</span>
                    </button>

                    {isEditing && (
                        <nav className="flex h-full items-center">
                            <NavItem id="writer" label="Notes" icon={NotebookPen} />
                            <NavItem id="study" label="Flashcards" icon={BrainCircuit} />
                            <NavItem id="quiz" label="Quizzes" icon={ListChecks} />
                        </nav>
                    )}
                </div>

                <div className="flex items-center gap-2">
                    {isEditing && (
                        <>
                            <Button variant="ghost" size="sm" className="gap-2 text-[11px] font-bold" onClick={handleShare}>
                                <Share2 className="h-3.5 w-3.5" />
                                Share
                            </Button>

                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="secondary" size="sm" className="gap-2 text-[11px] font-bold" disabled={isExporting}>
                                        <Download className={cn("h-3.5 w-3.5", isExporting ? "animate-bounce" : "")} />
                                        Export
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    <DropdownMenuItem onClick={() => onExport('pdf')} className="text-[11px] font-bold">
                                        <FileText className="mr-2 h-3.5 w-3.5" />
                                        PDF DOCUMENT
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => onExport('md')} className="text-[11px] font-bold">
                                        <Type className="mr-2 h-3.5 w-3.5" />
                                        MARKDOWN FILE
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => onExport('txt')} className="text-[11px] font-bold">
                                        <NotebookPen className="mr-2 h-3.5 w-3.5" />
                                        PLAIN TEXT
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </>
                    )}
                </div>
            </header>

            <div className={cn(
                "flex-1 flex flex-col overflow-y-auto bg-dot-matrix bg-[size:32px_32px] transition-all duration-300",
                !isEditing ? "p-12" : "items-start justify-start"
            )}>
                {activeTab === "study" || activeTab === "quiz" ? (
                    <div className="w-full h-full p-6 animate-in fade-in duration-500">
                        <FlashcardManager />
                    </div>
                ) : !isEditing ? (
                    <div className="max-w-2xl mx-auto w-full flex flex-col items-center pt-24 pb-32 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                        {/* Hero Section */}
                        <div className="flex flex-col items-center mb-16 select-none">
                            <div className="h-20 w-20 rounded-[2.5rem] bg-gradient-to-tr from-orange-500 to-amber-600 flex items-center justify-center shadow-2xl relative group mb-8">
                                <div className="absolute inset-0 rounded-[2.5rem] bg-orange-500/20 blur-2xl group-hover:bg-orange-500/40 transition-all duration-700" />
                                <Sparkles className="h-10 w-10 text-white relative z-10 drop-shadow-lg" />
                            </div>
                            <h1 className="text-3xl font-black tracking-tighter uppercase text-foreground/90 mb-2">MindMint</h1>
                            <p className="text-[11px] font-black uppercase tracking-[0.4em] text-muted-foreground/40">Knowledge Synthesis Engine</p>
                        </div>

                        {/* Action Hub */}
                        <div className="w-full mb-16">
                            <Button
                                onClick={onNewNote}
                                className="w-full h-14 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white rounded-xl font-bold text-sm shadow-xl shadow-orange-600/20 flex items-center justify-center gap-3 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                            >
                                <NotebookPen className="h-5 w-5" />
                                Start Taking New Note
                            </Button>
                        </div>

                        {/* Recent Workspaces / Notes */}
                        <div className="w-full space-y-4">
                            <div className="flex items-center justify-between px-1">
                                <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-muted-foreground/40">Recent Workspaces</h3>
                                <div className="h-px flex-1 bg-border/20 mx-4" />
                            </div>
                            <div className="space-y-2">
                                {mockRecentNotes.map((note) => (
                                    <div
                                        key={note.id}
                                        className="group w-full p-4 rounded-xl bg-card/30 border border-border/30 hover:border-orange-500/40 hover:bg-orange-500/5 transition-all duration-300 cursor-pointer flex items-center justify-between"
                                        onClick={() => {
                                            setBlocks([{ id: '1', content: note.preview }])
                                            onNewNote?.()
                                        }}
                                    >
                                        <div className="flex flex-col min-w-0 pr-4">
                                            <h4 className="font-bold text-sm text-foreground/80 group-hover:text-foreground transition-colors truncate">
                                                {note.title.toLowerCase()}
                                            </h4>
                                            <p className="text-[10px] font-medium text-muted-foreground/50 mt-1 truncate">
                                                MindMint \ {note.title.split(' ')[0]} \ {note.timestamp}
                                            </p>
                                        </div>
                                        <History className="h-3.5 w-3.5 text-muted-foreground/20 group-hover:text-orange-500 group-hover:rotate-12 transition-all" />
                                    </div>
                                ))}
                            </div>

                            <button className="w-full py-4 text-[11px] font-bold text-muted-foreground/40 hover:text-muted-foreground transition-colors uppercase tracking-widest text-center mt-4">
                                Show More...
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="w-full max-w-4xl mx-auto space-y-12 pb-64 pt-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                        {blocks.map((block) => (
                            <div
                                key={block.id}
                                className="group relative"
                                onMouseEnter={() => setActiveBlock(block.id)}
                            >
                                {/* Floating Toolbar */}
                                {activeBlock === block.id && !isThinking && (
                                    <div className="absolute -top-10 left-0 z-20 flex items-center gap-1 bg-card/80 border border-border/50 p-1 rounded-full shadow-2xl backdrop-blur-xl animate-in fade-in zoom-in duration-300 ring-1 ring-white/5">
                                        <TooltipProvider delayDuration={0}>
                                            <Tooltip>
                                                <TooltipTrigger asChild>
                                                    <Button variant="ghost" size="icon" className="h-7 w-7 text-accent hover:bg-accent/10 rounded-full" onClick={() => handleBlockAction(block.id, 'simplify')}>
                                                        <Sparkles className="h-3.5 w-3.5" />
                                                    </Button>
                                                </TooltipTrigger>
                                                <TooltipContent className="text-[10px] font-bold">SIMPLIFY</TooltipContent>
                                            </Tooltip>

                                            <Tooltip>
                                                <TooltipTrigger asChild>
                                                    <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-accent/10 rounded-full" onClick={() => handleBlockAction(block.id, 'expand')}>
                                                        <Wand2 className="h-3.5 w-3.5" />
                                                    </Button>
                                                </TooltipTrigger>
                                                <TooltipContent className="text-[10px] font-bold">EXPAND</TooltipContent>
                                            </Tooltip>

                                            <Tooltip>
                                                <TooltipTrigger asChild>
                                                    <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-accent/10 rounded-full" onClick={() => handleBlockAction(block.id, 'examples')}>
                                                        <Type className="h-3.5 w-3.5" />
                                                    </Button>
                                                </TooltipTrigger>
                                                <TooltipContent className="text-[10px] font-bold">EXAMPLES</TooltipContent>
                                            </Tooltip>

                                            <div className="w-px h-3 bg-border mx-1" />

                                            <Tooltip>
                                                <TooltipTrigger asChild>
                                                    <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-accent/10 rounded-full" onClick={() => handleBlockAction(block.id, 'flashcard')}>
                                                        <Quote className="h-3.5 w-3.5 text-blue-400" />
                                                    </Button>
                                                </TooltipTrigger>
                                                <TooltipContent className="text-[10px] font-bold text-blue-400">FLASHCARD</TooltipContent>
                                            </Tooltip>

                                            <Tooltip>
                                                <TooltipTrigger asChild>
                                                    <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-accent/10 rounded-full" onClick={() => handleBlockAction(block.id, 'mcq')}>
                                                        <ListChecks className="h-3.5 w-3.5 text-green-400" />
                                                    </Button>
                                                </TooltipTrigger>
                                                <TooltipContent className="text-[10px] font-bold text-green-400">QUIZ MCQ</TooltipContent>
                                            </Tooltip>
                                        </TooltipProvider>
                                    </div>
                                )}

                                <div className={cn(
                                    "transition-all duration-500",
                                    isThinking === block.id ? "opacity-50" : "opacity-100"
                                )}>
                                    <textarea
                                        className="w-full bg-transparent border-none focus:ring-0 text-xl font-medium tracking-tight leading-relaxed resize-none placeholder:text-muted-foreground/20 focus:outline-none overflow-hidden"
                                        placeholder="Start typing or use AI for ideas..."
                                        value={block.content}
                                        onChange={(e) => {
                                            const val = e.target.value
                                            setBlocks(prev => prev.map(b => b.id === block.id ? { ...b, content: val } : b))
                                            // Auto-resize
                                            e.target.style.height = 'auto'
                                            e.target.style.height = e.target.scrollHeight + 'px'
                                        }}
                                        rows={1}
                                        style={{ height: block.content ? 'auto' : '40px' }}
                                        onFocus={() => setActiveBlock(block.id)}
                                    />

                                    {isThinking === block.id && (
                                        <div className="flex items-center gap-3 mt-4 text-accent text-[11px] font-black uppercase tracking-[0.2em] animate-pulse">
                                            <Sparkles className="h-3.5 w-3.5 animate-spin duration-[3s]" />
                                            AI Synthesis In Progress...
                                        </div>
                                    )}

                                    {isSaving && activeBlock === block.id && !isThinking && (
                                        <div className="absolute -left-8 top-2 flex items-center gap-2 animate-in fade-in duration-500">
                                            <div className="h-1.5 w-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}

                        <Button
                            variant="ghost"
                            className="w-full justify-start text-muted-foreground hover:text-accent group hover:bg-accent/5 py-8"
                            onClick={addBlock}
                        >
                            <Plus className="h-4 w-4 mr-2 group-hover:scale-125 transition-transform" />
                            Add a new block...
                        </Button>
                    </div>
                )}
            </div>

            {isEditing && (
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-card/40 border border-border/50 p-1.5 rounded-full shadow-2xl backdrop-blur-2xl animate-in slide-in-from-bottom-8 duration-700 z-30 ring-1 ring-white/5">
                    <div className="px-4 py-1.5 rounded-full bg-background/50 border border-border/50">
                        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-accent">Selection Mode</span>
                    </div>
                    <div className="flex items-center gap-0.5 ml-1">
                        <Button
                            variant="ghost"
                            size="sm"
                            className="rounded-full h-8 px-4 text-[11px] font-bold gap-2 hover:bg-accent/10 transition-all font-sans"
                            onClick={() => alert("Logic: Last change undone.")}
                        >
                            <RefreshCcw className="h-3 w-3 text-muted-foreground" />
                            Undo
                        </Button>
                        <TooltipProvider>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="rounded-full h-8 px-4 text-[11px] font-bold gap-2 hover:bg-accent/10 transition-all font-sans"
                                        onClick={() => alert("History: Showing 5 recent versions and AI regenerations.")}
                                    >
                                        <History className="h-3 w-3 text-muted-foreground" />
                                        History
                                    </Button>
                                </TooltipTrigger>
                                <TooltipContent className="bg-popover/90 backdrop-blur-md border-border/50 text-[10px] font-bold">AI REGENERATION HISTORY</TooltipContent>
                            </Tooltip>
                        </TooltipProvider>
                    </div>
                </div>
            )}
        </div>
    )
}

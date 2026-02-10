import {
    UploadCloud,
    Plus,
    PanelLeftClose,
    PanelLeftOpen,
    Search,
    FileText,
    Image as ImageIcon,
    Settings,
    User,
    NotebookPen,
    FolderOpen
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { FileCard } from "@/components/ui/FileCard"
import { cn } from "@/lib/utils"
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip"

import * as React from "react"
import { Input } from "@/components/ui/input"

interface UploadPanelProps {
    isCollapsed?: boolean
    onToggle?: () => void
    onNewNote?: () => void
}

export function UploadPanel({ isCollapsed = false, onToggle, onNewNote }: UploadPanelProps) {
    const [searchQuery, setSearchQuery] = React.useState("")
    const [uploadProgress, setUploadProgress] = React.useState<number | null>(null)
    const searchInputRef = React.useRef<HTMLInputElement>(null)

    const allFiles = [
        { name: "Lecture_Notes_W4.pdf", size: "2.4 MB", status: "completed" },
        { name: "Research_Abstract.docx", size: "145 KB", status: "uploading" },
        { name: "Chart_Data.xlsx", size: "450 KB", status: "completed" },
    ] as const

    const filteredFiles = allFiles.filter(file =>
        file.name.toLowerCase().includes(searchQuery.toLowerCase())
    )

    const handleUpload = () => {
        if (uploadProgress !== null) return
        setUploadProgress(0)
        let prog = 0
        const interval = setInterval(() => {
            prog += 10
            setUploadProgress(prog)
            if (prog >= 100) {
                clearInterval(interval)
                setTimeout(() => setUploadProgress(null), 1000)
            }
        }, 300)
    }

    const handleProfile = () => {
        alert("Account: SM (sm@mindmint.ai)\nStorage: 3.5GB used of 10GB")
    }

    // Focus input when sidebar expands
    React.useEffect(() => {
        if (!isCollapsed && searchInputRef.current) {
            const timer = setTimeout(() => {
                searchInputRef.current?.focus()
            }, 100)
            return () => clearTimeout(timer)
        }
    }, [isCollapsed])

    const handleSearchClick = () => {
        if (isCollapsed) {
            onToggle?.()
        }
    }

    const SidebarIcon = ({ icon: Icon, label, isActive, onClick }: { icon: any, label: string, isActive?: boolean, onClick?: () => void }) => (
        <TooltipProvider delayDuration={0}>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button
                        variant="ghost"
                        size="icon"
                        className={cn(
                            "h-10 w-10 md:h-12 md:w-12 rounded-xl transition-all duration-200",
                            isActive
                                ? "bg-accent text-accent-foreground shadow-sm"
                                : "text-muted-foreground hover:bg-accent/10 hover:text-accent"
                        )}
                        onClick={onClick}
                    >
                        <Icon className="h-5 w-5 md:h-[22px] md:w-[22px]" />
                        <span className="sr-only">{label}</span>
                    </Button>
                </TooltipTrigger>
                <TooltipContent side="right" className="font-medium bg-popover text-popover-foreground border-border">
                    {label}
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    )

    if (isCollapsed) {
        return (
            <div className="flex h-full flex-col items-center py-4 gap-6 bg-card/40 backdrop-blur-md border-r border-border">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={onToggle}
                    className="text-muted-foreground hover:text-foreground mb-4"
                >
                    <PanelLeftOpen className="h-5 w-5" />
                </Button>

                <div className="flex flex-col gap-3 w-full items-center">
                    <SidebarIcon icon={NotebookPen} label="New Note" onClick={onNewNote} />
                    <SidebarIcon icon={Search} label="Search" onClick={handleSearchClick} />
                    <SidebarIcon icon={FolderOpen} label="Files" isActive />
                </div>

                <div className="mt-auto flex flex-col gap-3 w-full items-center">
                    <div className="h-px w-8 bg-border/50 my-1" />
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-10 w-10 text-muted-foreground rounded-full hover:bg-accent/10"
                        onClick={handleProfile}
                    >
                        <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-[10px] font-bold text-white shadow-inner">
                            SM
                        </div>
                    </Button>
                </div>
            </div>
        )
    }

    return (
        <div className="flex h-full flex-col bg-card/40 backdrop-blur-md">
            <header className="flex h-14 items-center justify-between border-b border-border px-4 bg-card/50 backdrop-blur-md sticky top-0 z-10 shrink-0">
                <div className="flex items-center gap-2">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={onToggle}
                        className="h-8 w-8 text-muted-foreground hover:text-foreground -ml-2"
                    >
                        <PanelLeftClose className="h-4 w-4" />
                    </Button>
                    <h2 className="font-bold text-[11px] uppercase tracking-widest text-foreground/80">Sources</h2>
                </div>
                <Button size="icon" variant="ghost" className="h-8 w-8" onClick={onNewNote}>
                    <Plus className="h-4 w-4" />
                </Button>
            </header>

            <div className="px-4 pt-4 shrink-0">
                <div className="relative flex items-center">
                    <Search className="absolute left-3 h-4 w-4 text-muted-foreground" />
                    <Input
                        ref={searchInputRef}
                        placeholder="Search sources..."
                        className="pl-9 bg-background/40 border-border/50 focus:border-accent/50"
                        value={searchQuery}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                <div
                    onClick={handleUpload}
                    className="rounded-xl border border-dashed border-border bg-card/20 p-8 transition-colors hover:bg-card/40 cursor-pointer group flex flex-col items-center justify-center text-center gap-2 relative overflow-hidden"
                >
                    {uploadProgress !== null && (
                        <div className="absolute inset-0 bg-accent/5 flex flex-col items-center justify-center backdrop-blur-[1px] animate-in fade-in duration-300 z-10">
                            <div className="w-24 h-1 bg-secondary rounded-full overflow-hidden">
                                <div className="h-full bg-accent transition-all duration-300" style={{ width: `${uploadProgress}%` }} />
                            </div>
                            <span className="text-[10px] mt-2 font-mono text-accent">{uploadProgress}%</span>
                        </div>
                    )}
                    <div className="p-3 rounded-full bg-secondary text-secondary-foreground group-hover:scale-110 transition-transform duration-200">
                        <UploadCloud className="h-6 w-6" />
                    </div>
                    <div>
                        <p className="font-semibold text-sm">Upload files</p>
                        <p className="text-xs text-muted-foreground mt-1">PDF, DOCX, TXT</p>
                    </div>
                </div>

                <div>
                    <h3 className="mb-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        {searchQuery ? "Search Results" : "Recently Added"}
                    </h3>
                    <div className="space-y-1">
                        {filteredFiles.length > 0 ? (
                            filteredFiles.map((file, i) => (
                                <FileCard key={i} index={i} {...file} />
                            ))
                        ) : (
                            <p className="text-xs text-muted-foreground text-center py-4">No documents found</p>
                        )}
                    </div>
                </div>
            </div>

            <div className="p-4 border-t border-border mt-auto shrink-0 bg-background/40">
                <div className="bg-gradient-to-r from-accent/10 to-transparent p-3 rounded-lg border border-accent/20">
                    <div className="flex justify-between items-center mb-1">
                        <p className="text-xs font-semibold text-accent">Storage Usage</p>
                        <Button variant="ghost" size="icon" className="h-5 w-5 rounded-full" onClick={handleProfile}>
                            <Settings className="h-3 w-3" />
                        </Button>
                    </div>
                    <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                        <div className="h-full bg-accent w-[35%]" />
                    </div>
                    <p className="text-[10px] text-muted-foreground mt-1 text-right">35% used</p>
                </div>
            </div>
        </div>
    )
}

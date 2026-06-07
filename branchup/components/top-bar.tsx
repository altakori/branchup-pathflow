import { Flame, Zap } from "lucide-react"

interface TopBarProps {
  streak: number
  xp: number
}

export function TopBar({ streak, xp }: TopBarProps) {
  return (
    <div className="sticky top-0 z-10 bg-card border-b border-border px-4 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 bg-secondary/20 px-3 py-1.5 rounded-full">
            <Flame className="w-5 h-5 text-secondary" />
            <span className="font-bold text-foreground">{streak}</span>
          </div>

          <div className="flex items-center gap-1.5 bg-primary/20 px-3 py-1.5 rounded-full">
            <Zap className="w-5 h-5 text-primary" />
            <span className="font-bold text-foreground">{xp}</span>
          </div>
        </div>

        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-lg">
          A
        </div>
      </div>
    </div>
  )
}

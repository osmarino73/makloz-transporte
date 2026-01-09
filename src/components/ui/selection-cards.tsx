import { cn } from "@/lib/utils"
import { motion } from "framer-motion"
import { Check, Circle } from "lucide-react"

interface SelectionCardProps {
    selected: boolean
    onClick: () => void
    label: string
    description?: string
    icon?: React.ReactNode
    variant?: "radio" | "checkbox"
}

export function SelectionCard({
    selected,
    onClick,
    label,
    description,
    icon,
    variant = "radio"
}: SelectionCardProps) {
    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className={cn(
                "cursor-pointer rounded-2xl border p-5 transition-all duration-300 flex items-center space-x-5 group relative overflow-hidden",
                selected
                    ? "border-primary bg-primary/10 shadow-[0_0_30px_-10px_var(--primary)]"
                    : "border-white/5 bg-white/5 hover:bg-white/10 hover:border-white/20 text-muted-foreground"
            )}
        >
            {/* Active Indicator Glow */}
            {selected && <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent pointer-events-none" />}

            <div className={cn(
                "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all relative z-10",
                selected ? "border-primary bg-primary text-white scale-110" : "border-white/20 group-hover:border-white/40"
            )}>
                {selected && <Check className="h-4 w-4" />}
            </div>

            <div className="flex-1 text-left">
                <h3 className={cn("font-semibold", selected ? "text-foreground" : "text-muted-foreground")}>
                    {label}
                </h3>
                {description && (
                    <p className="text-xs text-muted-foreground mt-1">{description}</p>
                )}
            </div>

            {icon && (
                <div className={cn("text-2xl", selected ? "text-primary" : "text-muted-foreground/50")}>
                    {icon}
                </div>
            )}
        </motion.div>
    )
}

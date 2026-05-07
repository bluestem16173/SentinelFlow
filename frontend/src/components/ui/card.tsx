import type { HTMLAttributes } from "react"
import { cn } from "@/lib/utils"

type CardProps = HTMLAttributes<HTMLDivElement>

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-[0_0_40px_rgba(6,182,212,0.08)]",
        className,
      )}
      {...props}
    />
  )
}

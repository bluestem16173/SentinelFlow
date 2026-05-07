import type { HTMLAttributes } from "react"
import { cn } from "@/lib/utils"

type BadgeProps = HTMLAttributes<HTMLSpanElement>

export function Badge({ className, ...props }: BadgeProps) {
  return (
    <span
      className={cn("rounded-full bg-zinc-800 px-3 py-1 text-xs font-medium", className)}
      {...props}
    />
  )
}

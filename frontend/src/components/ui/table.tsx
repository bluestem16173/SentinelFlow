import type { TableHTMLAttributes } from "react"
import { cn } from "@/lib/utils"

type TableProps = TableHTMLAttributes<HTMLTableElement>

export function Table({ className, ...props }: TableProps) {
  return <table className={cn("w-full text-left", className)} {...props} />
}

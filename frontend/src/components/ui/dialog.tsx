import type { ReactNode } from "react"
import { Card } from "@/components/ui/card"

type DialogProps = {
  title: string
  children: ReactNode
}

export function Dialog({ title, children }: DialogProps) {
  return (
    <Card className="max-w-lg">
      <h2 className="text-xl font-semibold">{title}</h2>
      <div className="mt-4 text-sm text-zinc-300">{children}</div>
    </Card>
  )
}

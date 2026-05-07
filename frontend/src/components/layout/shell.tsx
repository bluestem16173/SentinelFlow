import type { ReactNode } from "react"
import { LearningModeProvider } from "@/components/learning/learning-mode-provider"
import { Sidebar } from "@/components/layout/sidebar"
import { Topbar } from "@/components/layout/topbar"

type ShellProps = {
  children: ReactNode
}

export function Shell({ children }: ShellProps) {
  return (
    <LearningModeProvider>
      <div className="flex min-h-screen bg-black">
        <Sidebar />
        <div className="min-w-0 flex min-h-screen flex-1 flex-col">
          <Topbar />
          <div className="min-w-0 flex-1">
            {children}
          </div>
        </div>
      </div>
    </LearningModeProvider>
  )
}

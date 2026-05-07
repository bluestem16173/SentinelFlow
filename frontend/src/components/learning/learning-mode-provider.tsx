"use client"

import {
  createContext,
  type ReactNode,
  useContext,
  useMemo,
  useState,
} from "react"

type LearningModeContextValue = {
  enabled: boolean
  toggleLearningMode: () => void
}

const LearningModeContext = createContext<LearningModeContextValue | null>(null)

type LearningModeProviderProps = {
  children: ReactNode
}

export function LearningModeProvider({ children }: LearningModeProviderProps) {
  const [enabled, setEnabled] = useState(true)

  const value = useMemo(
    () => ({
      enabled,
      toggleLearningMode: () => setEnabled((current) => !current),
    }),
    [enabled],
  )

  return (
    <LearningModeContext.Provider value={value}>
      {children}
    </LearningModeContext.Provider>
  )
}

export function useLearningMode() {
  const context = useContext(LearningModeContext)

  if (!context) {
    throw new Error("useLearningMode must be used within LearningModeProvider")
  }

  return context
}

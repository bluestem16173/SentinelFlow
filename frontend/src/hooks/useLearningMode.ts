"use client"

import { useState } from "react"

export function useLearningMode() {
  const [enabled, setEnabled] = useState(false)

  return {
    enabled,
    toggleLearningMode: () => setEnabled((current) => !current),
  }
}

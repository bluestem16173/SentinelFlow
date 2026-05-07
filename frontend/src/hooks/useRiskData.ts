"use client"

import { useEffect, useState } from "react"
import { getRiskAnalysis } from "@/services/risk-service"
import type { RiskAnalysis } from "@/types/risk"

export function useRiskData(providerId: number) {
  const [riskData, setRiskData] = useState<RiskAnalysis | null>(null)

  useEffect(() => {
    void getRiskAnalysis(providerId).then(setRiskData)
  }, [providerId])

  return riskData
}

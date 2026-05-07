"use client"

import { useMemo } from "react"
import { getAlerts } from "@/services/alert-service"

export function useAlerts() {
  return useMemo(() => getAlerts(), [])
}

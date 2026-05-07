"use client"

import { useEffect, useState } from "react"
import { getProviders } from "@/lib/api"
import type { Provider } from "@/types/provider"

export function useProviders() {
  const [providers, setProviders] = useState<Provider[]>([])

  useEffect(() => {
    void getProviders().then(setProviders)
  }, [])

  return providers
}

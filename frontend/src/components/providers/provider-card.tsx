import Link from "next/link"
import { Card } from "@/components/ui/card"
import type { Provider } from "@/types/provider"

type ProviderCardProps = {
  provider: Provider
}

export function ProviderCard({ provider }: ProviderCardProps) {
  return (
    <Card>
      <h2 className="text-xl font-semibold">{provider.name}</h2>
      <p className="mt-1 text-sm text-zinc-400">{provider.specialty}</p>
      <p className="mt-4 text-sm">Risk Score: {provider.risk_score}</p>
      <Link
        href={`/providers/${provider.id}`}
        className="mt-4 inline-block text-sm font-semibold text-blue-400"
      >
        View provider detail
      </Link>
    </Card>
  )
}

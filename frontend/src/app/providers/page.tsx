import { ProviderCard } from "@/components/providers/provider-card"
import { getProviders } from "@/lib/api"

export default async function ProvidersPage() {
  const providers = await getProviders()

  return (
    <main className="min-h-screen bg-black p-6 text-white">
      <h1 className="text-3xl font-bold">Provider Intelligence</h1>
      <p className="mt-2 text-zinc-400">
        Monitor provider risk, specialty patterns, and operational status.
      </p>

      <section className="mt-6 grid gap-4 md:grid-cols-2">
        {providers.map((provider) => (
          <ProviderCard key={provider.id} provider={provider} />
        ))}
      </section>
    </main>
  )
}

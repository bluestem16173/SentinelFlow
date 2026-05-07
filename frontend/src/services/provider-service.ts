import { getProviders } from "@/lib/api"
import { mockProviders } from "@/lib/mock-data"

export async function getProviderById(providerId: number) {
  try {
    const providers = await getProviders()
    return providers.find((provider) => provider.id === providerId) ?? null
  } catch {
    return mockProviders.find((provider) => provider.id === providerId) ?? null
  }
}

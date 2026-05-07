import { ProviderDetail } from "@/components/providers/provider-detail"
import { getProviderById } from "@/services/provider-service"

type ProviderDetailPageProps = {
  params: Promise<{
    id: string
  }>
}

export default async function ProviderDetailPage({
  params,
}: ProviderDetailPageProps) {
  const { id } = await params
  const provider = await getProviderById(Number(id))

  return (
    <main className="min-h-screen bg-black p-6 text-white">
      <ProviderDetail provider={provider} />
    </main>
  )
}

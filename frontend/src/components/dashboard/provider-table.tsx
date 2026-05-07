import type { Provider } from "@/types/provider"

type ProviderTableProps = {
  providers: Provider[]
}

export function ProviderTable({ providers }: ProviderTableProps) {
  return (
    <table className="w-full">
      <thead className="bg-zinc-950">
        <tr>
          <th className="p-4 text-left">Provider</th>
          <th className="p-4 text-left">Specialty</th>
          <th className="p-4 text-left">Risk Score</th>
        </tr>
      </thead>
      <tbody>
        {providers.map((provider) => (
          <tr key={provider.id} className="border-t border-zinc-800">
            <td className="p-4 font-medium">{provider.name}</td>
            <td className="p-4 text-zinc-400">{provider.specialty}</td>
            <td className="p-4">{provider.risk_score}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

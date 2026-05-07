import { Card } from "@/components/ui/card"

type CharacterCardProps = {
  name: string
  role: string
}

export function CharacterCard({ name, role }: CharacterCardProps) {
  return (
    <Card>
      <h2 className="text-lg font-semibold">{name}</h2>
      <p className="mt-2 text-sm text-zinc-400">{role}</p>
    </Card>
  )
}

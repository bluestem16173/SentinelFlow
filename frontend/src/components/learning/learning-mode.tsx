import { ArchitectureStory } from "@/components/learning/architecture-story"
import { CharacterCard } from "@/components/learning/character-card"
import { SystemMap } from "@/components/learning/system-map"

export function LearningMode() {
  return (
    <section>
      <h1 className="text-3xl font-bold">Narrative Architecture Mode</h1>
      <p className="mt-2 text-zinc-400">
        Explain the platform as an intelligence workflow, not just a dashboard.
      </p>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <CharacterCard name="Operator" role="Reviews alerts and risk signals" />
        <SystemMap />
        <ArchitectureStory />
      </div>
    </section>
  )
}

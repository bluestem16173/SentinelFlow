"use client"

import {
  LayoutDashboard,
  ShieldAlert,
  Activity,
  Database,
  Siren,
  BrainCircuit
} from "lucide-react"

const items = [
  {
    label: "Dashboard",
    icon: LayoutDashboard
  },
  {
    label: "Providers",
    icon: ShieldAlert
  },
  {
    label: "Risk Analysis",
    icon: BrainCircuit
  },
  {
    label: "Ingestion",
    icon: Database
  },
  {
    label: "Alerts",
    icon: Siren
  },
  {
    label: "Activity",
    icon: Activity
  }
]

export default function Sidebar() {

  return (

    <aside className="w-72 min-h-screen bg-zinc-950 border-r border-zinc-800 p-6">

      <div className="mb-12">

        <h1 className="text-3xl font-bold">
          SentinelFlow
        </h1>

        <p className="text-zinc-500 mt-2">
          Operational Intelligence
        </p>

      </div>

      <div className="space-y-3">

        {items.map((item) => {

          const Icon = item.icon

          return (

            <button
              key={item.label}
              className="
                w-full
                flex
                items-center
                gap-4
                p-4
                rounded-xl
                bg-zinc-900
                hover:bg-zinc-800
                transition
              "
            >

              <Icon
                size={22}
                className="text-cyan-400"
              />

              <span className="text-zinc-200">
                {item.label}
              </span>

            </button>

          )
        })}

      </div>

    </aside>
  )
}
"use client"

import { useEffect, useState } from "react"
import RiskChart from "@/components/charts/risk-chart"
import { getProviders } from "@/lib/api"
import type { Provider } from "@/types/provider"  

export default function Dashboard() {

  const [providers, setProviders] = useState<Provider[]>([])

  useEffect(() => {
    async function loadProviders() {
      const data = await getProviders()
      setProviders(data)
    }

    void loadProviders()
  }, [])

  const highRiskCount =
    providers.filter((p) => p.risk_score >= 80).length

  return (
    <main className="min-h-screen bg-black p-8 text-white">

        <div className="max-w-screen-2xl mx-auto">

          {/* HEADER */}

          <div className="mb-8 flex justify-between items-start">

            <div>
              <h1 className="text-6xl font-black tracking-tight">
                SentinelFlow
              </h1>

              <p className="text-zinc-400 mt-3 text-lg">
                Operational Intelligence Platform
              </p>
            </div>

            <div className="rounded-full border border-green-500/30 bg-green-500/10 px-4 py-2 text-sm font-bold text-green-400">
              SYSTEM OPERATIONAL
            </div>

          </div>

          {/* KPI CARDS */}

          <div className="grid grid-cols-3 gap-6">

            <div className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800 shadow-[0_0_40px_rgba(6,182,212,0.08)]">

              <p className="text-zinc-400 text-sm uppercase tracking-wide">
                Total Providers
              </p>

              <h2 className="text-7xl font-black tracking-tight mt-4">
                {providers.length}
              </h2>

            </div>

            <div className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800 shadow-[0_0_40px_rgba(6,182,212,0.08)]">

              <p className="text-zinc-400 text-sm uppercase tracking-wide">
                High Risk Providers
              </p>

              <h2 className="text-7xl font-black tracking-tight mt-4 text-red-500">
                {highRiskCount}
              </h2>

            </div>

            <div className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800 shadow-[0_0_40px_rgba(6,182,212,0.08)]">

              <p className="text-zinc-400 text-sm uppercase tracking-wide">
                Threat Level
              </p>

              <h2 className="text-6xl font-black tracking-tight mt-4 text-yellow-400">
                Elevated
              </h2>

            </div>

          </div>

          <div className="mb-8 mt-8">
            <RiskChart />
          </div>

          {/* PROVIDER TABLE */}

          <div>

            <div className="bg-zinc-900 rounded-2xl border border-zinc-800 overflow-hidden shadow-[0_0_40px_rgba(6,182,212,0.08)]">

              <div className="p-6 border-b border-zinc-800">

                <h2 className="text-3xl font-black tracking-tight">
                  Provider Intelligence
                </h2>

              </div>

              <table className="w-full">

                <thead className="bg-zinc-950">

                  <tr>

                    <th className="text-left p-4">Provider</th>
                    <th className="text-left p-4">Specialty</th>
                    <th className="text-left p-4">Risk Score</th>
                    <th className="text-left p-4">Status</th>

                  </tr>

                </thead>

                <tbody>

                  {providers.map((provider) => (

                    <tr
                      key={provider.id}
                      className="border-t border-zinc-800"
                    >

                      <td className="p-4 font-medium">
                        {provider.name}
                      </td>

                      <td className="p-4 text-zinc-400">
                        {provider.specialty}
                      </td>

                      <td className="p-4">

                        <span className={
                          provider.risk_score >= 80
                          ? "text-red-500 font-bold"
                          : "text-green-500"
                        }>
                          {provider.risk_score}
                        </span>

                      </td>

                      <td className="p-4">

                        <span className={
                          provider.risk_score >= 80
                          ? "bg-red-500/20 text-red-400 px-3 py-1 rounded-full text-sm"
                          : "bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm"
                        }>

                          {provider.risk_score >= 80
                            ? "HIGH RISK"
                            : "NORMAL"}

                        </span>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

        </div>

    </main>
  )
}

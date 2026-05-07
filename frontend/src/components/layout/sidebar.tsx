"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { APP_NAME, NAV_ITEMS } from "@/lib/constants"
import { cn } from "@/lib/utils"

function isActiveRoute(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/"
  }

  return pathname === href || pathname.startsWith(`${href}/`)
}

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="sticky top-0 min-h-screen w-72 border-r border-zinc-800 bg-zinc-950/95 p-6 text-white shadow-[0_0_40px_rgba(6,182,212,0.08)]">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-400">
          Intelligence OS
        </p>
        <h2 className="mt-3 text-2xl font-black tracking-tight">{APP_NAME}</h2>
        <p className="mt-2 text-sm text-zinc-500">
          Healthcare risk operations
        </p>
      </div>

      <nav className="mt-10 space-y-2">
        {NAV_ITEMS.map((item) => {
          const active = isActiveRoute(pathname, item.href)

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "group block rounded-2xl border px-4 py-3 transition",
                active
                  ? "border-cyan-400/30 bg-cyan-400/10 text-white shadow-[0_0_30px_rgba(6,182,212,0.12)]"
                  : "border-transparent text-zinc-400 hover:border-zinc-800 hover:bg-zinc-900 hover:text-white",
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-bold">{item.label}</span>
                <span
                  className={cn(
                    "h-2 w-2 rounded-full",
                    active ? "bg-cyan-400" : "bg-zinc-700 group-hover:bg-zinc-500",
                  )}
                />
              </div>
              <p className="mt-1 text-xs text-zinc-500">{item.description}</p>
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}

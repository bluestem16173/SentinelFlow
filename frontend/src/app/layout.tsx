import "./globals.css"
import { Shell } from "@/components/layout/shell"

export const metadata = {
  title: "SentinelFlow",
  description: "Operational Intelligence Platform"
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {

  return (
    <html lang="en" suppressHydrationWarning>

      <body className="bg-black text-white" suppressHydrationWarning>

        <Shell>
          {children}
        </Shell>

      </body>

    </html>
  )
}
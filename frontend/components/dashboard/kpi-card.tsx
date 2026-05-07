"use client"

import { motion } from "framer-motion"

interface Props {
  title: string
  value: string
  color?: string
}

export default function KpiCard({
  title,
  value,
  color = "text-white"
}: Props) {

  return (

    <motion.div
      whileHover={{ scale: 1.03 }}
      className="
        bg-zinc-900
        border
        border-zinc-800
        rounded-2xl
        p-6
      "
    >

      <p className="text-zinc-400 mb-3">
        {title}
      </p>

      <h2 className={`text-5xl font-bold ${color}`}>
        {value}
      </h2>

    </motion.div>
  )
}
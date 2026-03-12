import * as LucideIcons from 'lucide-react'
import { LucideIcon } from 'lucide-react'

const colors = {
  sky: "bg-sky-500/10 text-sky-600",
  purple: "bg-purple-500/10 text-purple-600",
  green: "bg-green-500/10 text-green-600",
  red: "bg-red-500/10 text-red-600",
  yellow: "bg-yellow-500/10 text-yellow-600",
} as const

type Color = keyof typeof colors

type StatCardProps = {
  icon: keyof typeof LucideIcons
  value: number
  label: string
  color: Color
}

export const StatCard = ({ icon, value, label, color }: StatCardProps) => {
  const Icon = LucideIcons[icon] as LucideIcon | undefined

  return (
    <div className="bg-background-secondary border border-border rounded-4xl p-6 flex flex-col gap-4">
      <div className="flex w-full justify-between">
        {Icon ? (
          <Icon size={35} className={`${colors[color]} rounded-full p-1.5`} />
        ) : null}
        <span className="text-2xl font-bold">{value}</span>
      </div>
      <p className="text-foreground-secondary">{label}</p>
    </div>
  )
}
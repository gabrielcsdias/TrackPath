import * as LucideIcons from 'lucide-react'

type StatCardProps = {
  icon: keyof typeof LucideIcons
  value: number
  label: string
  color: string
}

export const StatCard = ({ icon, value, label, color }: StatCardProps) => {
  const Icon = LucideIcons[icon] as React.ComponentType<any> | undefined

  return (
    <div className="bg-background-secondary border border-border rounded-4xl p-6 flex flex-col gap-4">
      <div className="flex w-full justify-between">
        {Icon ? (
          <Icon size={35} className={`bg-${color}-500/10 text-${color}-600 rounded-full p-1.5`} />
        ) : null}
        <span className="text-2xl font-bold">{value}</span>
      </div>
      <p className="text-foreground-secondary">{label}</p>
    </div>
  )
}

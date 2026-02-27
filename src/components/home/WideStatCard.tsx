import * as LucideIcons from 'lucide-react'

type WideStatCardProps = {
  icon: keyof typeof LucideIcons
  value: number
  label: string
  color: string
}

export const WideStatCard = ({ icon, value, label, color }: WideStatCardProps) => {
  const Icon = LucideIcons[icon] as React.ComponentType<any> | undefined

  return (
    <div className="bg-background-secondary border border-border rounded-4xl p-6 flex flex-row items-center gap-4 col-span-2">
      {Icon ? (
        <Icon size={35} className={`bg-${color}-500/10 text-${color}-600 rounded-full p-1.5`} />
      ) : null}
      <div className="flex flex-col">
        <span className="text-2xl font-bold">{value}</span>
        <p className="text-foreground-secondary">{label}</p>
      </div>
    </div>
  )
}

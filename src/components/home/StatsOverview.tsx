import { StatCard } from "./StatCard"
import { WideStatCard } from "./WideStatCard"

export const StatsOverview = () => {
  return (
    <div className="grid grid-cols-2 gap-4 w-1/3">
      <StatCard
        icon={"LoaderCircle"}
        value={4}
        label="Em andamento"
        color="sky"
      />
      <StatCard
        icon={"Bookmark"}
        value={12}
        label="Planejados"
        color="purple"
      />
      <WideStatCard
        icon={"Check"}
        value={28}
        label="Concluídos este ano"
        color="green"
      />
    </div>
  )
}

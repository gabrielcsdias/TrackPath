import { WelcomeCard } from "../../../components/home/WelcomeCard";
import { StatsOverview } from "@/components/home/StatsOverview";

export default function Home() {
  return (
    <div className="p-8">
      <div className="flex gap-6">
        <WelcomeCard />
        <StatsOverview />
      </div>
    </div>
  );
}

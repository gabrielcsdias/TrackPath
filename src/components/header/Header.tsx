import { Menu } from "lucide-react"
import { AddProgressButton } from "./AddProgressButton"
import { NotificationButton } from "./NotificationButton"
import { SearchInput } from "./SearchInput"

type Props = {
  onMenuClick: () => void
}

export const Header = ({ onMenuClick }: Props) => {
  return (
    <header className="border-b-2 border-background-secondary p-4 flex items-center gap-2 sm:gap-4">
      <button onClick={onMenuClick} className="sm:hidden bg-primary border border-border rounded-full w-10 h-10 flex items-center justify-center relative cursor-pointer">
        <Menu color="#121212" strokeWidth={3} className="w-5 h-5" />
      </button>

      <h1 className="sm:text-xl font-medium">Visão Geral</h1>

      <div className="flex gap-2 flex-1 justify-end min-w-0">
        <SearchInput />
        <NotificationButton />
        <AddProgressButton />
      </div>
    </header>
  )
}
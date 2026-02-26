import { AddProgressButton } from "./AddProgressButton"
import { NotificationButton } from "./NotificationButton"
import { SearchInput } from "./SearchInput"

export const Header = () => {
  return (
    <header className="border-b-2 border-background-secondary p-4 flex items-center gap-4">
      <h1 className="text-xl font-medium">Visão Geral</h1>
      <div className="flex gap-2 flex-1 justify-end min-w-0">
        <SearchInput />
        <NotificationButton />
        <AddProgressButton />
      </div>
    </header>
  )
}

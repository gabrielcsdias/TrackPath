import { ChevronRight, CircleUser } from "lucide-react"

export const SidebarUser = () => {
  return (
    <section className="p-4 border-t border-border flex items-center gap-3">
      <CircleUser />
      <div className="flex flex-col flex-1">
        <p className="text-sm font-medium">Gabriel Costa</p>
        <p className="text-xs text-foreground-secondary">
          Perfil Pessoal
        </p>
      </div>
      <ChevronRight className="text-foreground-secondary cursor-pointer" />
    </section>
  )
}
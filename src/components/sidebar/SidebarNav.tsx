'use client'

import { usePathname } from "next/navigation"
import { Calendar, ChartPie, House, Layers } from "lucide-react"
import { SidebarNavItem } from "./SidebarNavItem"

type Props = {
  onChange: () => void
}
export const SidebarNav = ({ onChange }: Props) => {
  const pathname = usePathname()

  const navigationPages = [
    { name: 'Home', icon: House, route: '/' },
    { name: 'Biblioteca', icon: Layers, route: '/library' },
    { name: 'Estatísticas', icon: ChartPie, route: '/statistics' },
    { name: 'Calendário', icon: Calendar, route: '/calendar' },
  ]

  return (
    <nav>
      <ul className="mt-2 space-y-4">
        {navigationPages.map(page => (
          <SidebarNavItem
            key={page.name}
            {...page}
            isActive={pathname === page.route}
            onClick={onChange}
          />
        ))}
      </ul>
    </nav>
  )
}
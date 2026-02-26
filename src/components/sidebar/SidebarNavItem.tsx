import Link from "next/link"
import { LucideIcon } from "lucide-react"

interface SidebarNavItemProps {
  name: string
  route: string
  icon: LucideIcon
  isActive: boolean
  onClick?: () => void
}

export const SidebarNavItem = ({
  name,
  route,
  icon: Icon,
  isActive,
  onClick
}: SidebarNavItemProps) => {
  return (
    <li>
      <Link
        href={route}
        onClick={onClick}
        className={`flex items-center gap-2 py-2 px-4 rounded-xl transition-colors
          ${isActive
            ? 'bg-[#2c2c2c] text-foreground'
            : 'text-foreground-secondary hover:text-foreground'
          }`}
      >
        <Icon className={`h-5 w-5 ${isActive && 'text-primary'}`} />
        <span>{name}</span>
      </Link>
    </li>
  )
}
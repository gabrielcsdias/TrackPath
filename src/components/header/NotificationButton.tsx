import { Bell, Dot } from 'lucide-react'

export const NotificationButton = () => {
  return (
    <div>
      <button className="bg-background-secondary border border-border rounded-full w-10 h-10 flex items-center justify-center relative cursor-pointer">
          <Bell className="text-foreground-secondary w-5 h-5" />
          <Dot color="#ff0000" className="absolute -top-2 -right-1.5 w-10 h-10" />
      </button>
    </div>
  )
}

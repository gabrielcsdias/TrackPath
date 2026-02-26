'use client'

import { SidebarHeader } from "./SidebarHeader"
import { SidebarNav } from "./SidebarNav"
import { SidebarCategories } from "./SidebarCategories"
import { SidebarUser } from "./SidebarUser"

type Props = {
  open: boolean
  onClose: () => void
}

export const Sidebar = ({ open, onClose }: Props) => {
  return (
    <>
      <aside
        className={`
          bg-background-secondary
          w-52
          h-screen
          flex
          flex-col
          fixed
          inset-y-0
          left-0
          z-50
          transition-transform
          duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}
          sm:translate-x-0
          sm:static
        `}
      >
        <div className="p-4 flex flex-col gap-8 overflow-y-auto flex-1">
          <SidebarHeader />
          <SidebarNav onChange={onClose}/>
          <SidebarCategories />
        </div>
        <SidebarUser />
      </aside>

      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/50 z-40 sm:hidden"
        />
      )}
    </>
  )
}
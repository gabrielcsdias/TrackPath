export const SidebarHeader = () => {
  return (
    <div className="flex gap-3 items-center p-2">
      <img
        src="/logo/trackpath-logo.svg"
        alt="TrackPath Logo"
        width={40}
        className="rounded-[0.90rem] shadow-[0_0_20px_rgba(210,248,101,0.4)]"
      />
      <h1 className="text-xl font-bold">TrackPath</h1>
    </div>
  )
}
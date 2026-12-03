const navigationItems = [
  { label: "Overview", href: "#overview" },
  { label: "Attendance", href: "#counter" },
  { label: "Tasks", href: "#tasks" },
]

function Sidebar() {
  return (
    <aside aria-label="Main navigation" className="border-b border-slate-200 bg-white md:w-56 md:shrink-0 md:border-r md:border-b-0">
      <nav className="flex gap-2 overflow-x-auto p-4 md:flex-col md:gap-1 md:p-5">
        {navigationItems.map((item) => (
          <a
            className="shrink-0 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
            href={item.href}
            key={item.href}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
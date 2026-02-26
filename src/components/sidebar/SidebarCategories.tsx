import { Dot } from "lucide-react"

export const SidebarCategories = () => {
  return (
    <section className="px-4 text-foreground-secondary">
      <h2 className="text-xs tracking-wider font-medium mb-2">
        CATEGORIAS
      </h2>

      <ul className="mt-4 space-y-4">
        {[
          { name: 'Filmes', color: '#ef4444' },
          { name: 'Séries', color: '#3b82f6' },
          { name: 'Livros', color: '#eab308' },
          { name: 'Animes', color: '#a855f7' },
        ].map(category => (
          <li key={category.name} className="flex gap-2 cursor-pointer">
            <Dot color={category.color} strokeWidth={6} className="-ml-1" />
            <p>{category.name}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
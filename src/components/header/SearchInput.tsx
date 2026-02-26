'use client'
import { Search } from "lucide-react"
import { useRef } from "react"

export const SearchInput = () => {
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <div className="bg-background-secondary rounded-full sm:px-3 sm:py-2 flex items-center justify-center gap-2 max-w-72 w-10 h-10 sm:w-full sm:h-full border border-border cursor-pointer sm:cursor-default">
      <Search className="text-foreground-secondary min-w-5 min-h-5 w-5 h-5" onClick={() => inputRef.current?.focus()} />
      <input
        ref={inputRef}
        type="text"
        placeholder="Buscar filmes, séries, livros..."
        className="bg-transparent focus:outline-none text-sm w-full placeholder:text-foreground-secondary placeholder:overflow-hidden placeholder:text-ellipsis hidden sm:flex"
      />
    </div>
  )
}

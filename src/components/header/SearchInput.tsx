'use client'

import { Search, Loader2 } from "lucide-react"
import { useRef, useState, useEffect, useCallback } from "react"
import { searchMedia } from "@/services/searchService"
import { useDebounce } from "@/hooks/useDebounce"
import { SearchResult } from "@/types/anime"
import Image from "next/image"

export const SearchInput = () => {
  const inputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const [query, setQuery] = useState("")
  const [results, setResults] = useState<SearchResult[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  const debouncedQuery = useDebounce(query, 400)

  useEffect(() => {
    async function fetchResults() {
      if (!debouncedQuery) {
        setResults([])
        setIsOpen(false)
        return
      }
      setIsLoading(true)
      try {
        const data = await searchMedia(debouncedQuery, 5)
        setResults(data)
        setIsOpen(true)
      } catch (error) {
        console.error("Erro ao buscar:", error)
        setResults([])
      } finally {
        setIsLoading(false)
      }
    }

    fetchResults()
  }, [debouncedQuery])

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleSelect = useCallback((result: SearchResult) => {
    // TODO: Handle selection (navigate to details page)
    setQuery("")
    setResults([])
    setIsOpen(false)
    inputRef.current?.blur()
  }, [])

  return (
    <div ref={containerRef} className="relative">
      <div className="bg-background-secondary rounded-full sm:px-3 sm:py-2 flex items-center gap-2 max-w-72 w-10 h-10 sm:w-full sm:h-full border border-border">
        <Search
          className="text-foreground-secondary w-5 h-5"
          onClick={() => inputRef.current?.focus()}
        />

        <input
          ref={inputRef}
          type="text"
          placeholder="Buscar filmes, séries, livros..."
          className="bg-transparent focus:outline-none text-sm w-full hidden sm:flex"
          value={query}
          onChange={(e) => {
            setIsOpen(true)
            setIsLoading(true)
            setQuery(e.target.value)
          }}
          onFocus={() => results.length > 0 && setIsOpen(true)}
        />
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-background-secondary border border-border rounded-lg overflow-hidden shadow-lg z-50">
          {isLoading ? (
            <div className="p-4 flex items-center justify-center">
              <Loader2 className="w-5 h-5 animate-spin text-foreground-secondary" />
            </div>
          ) : results.length > 0 ? (
            <ul className="py-1">
              {results.map((result) => (
                <li key={result.id}>
                  <button
                    onClick={() => handleSelect(result)}
                    className="w-full px-3 py-2 flex items-center gap-3 hover:bg-background transition-colors text-left cursor-pointer"
                  >
                    <Image
                      src={result.poster}
                      alt={result.title}
                      className="object-cover rounded shrink-0"
                      width={40}
                      height={56}
                    />
                    <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                      <span className="text-sm text-foreground-primary font-medium truncate">
                        {result.title}
                      </span>
                      <div className="flex items-center gap-2 text-xs text-foreground-secondary mt-1">
                        {result.episodes && <span>{result.episodes} eps</span>}
                        {result.episodes && result.score && <span>•</span>}
                        {result.score && (
                          <span className="flex items-center gap-0.5 text-primary">
                            <span>★</span>
                            <span>{result.score.toFixed(2)}</span>
                          </span>
                        )}
                        {(result.episodes || result.score) && result.year && (
                          <span>•</span>
                        )}
                        {result.year && <span>{result.year}</span>}
                      </div>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-4 text-center text-sm text-foreground-secondary">
              Nenhum resultado encontrado
            </div>
          )}
        </div>
      )}
    </div>
  )
}

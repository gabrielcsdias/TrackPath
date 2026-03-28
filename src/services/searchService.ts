import { SearchResult } from "@/types/anime"

export async function searchMedia(
  query: string,
  limit: number = 5
): Promise<SearchResult[]> {
  if (!query) return []

  const res = await fetch(`/api/search?q=${encodeURIComponent(query)}&limit=${limit}`)

  if (!res.ok) {
    throw new Error("Erro ao buscar resultados")
  }

  return res.json()
}
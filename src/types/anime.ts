export type JikanAnime = {
  mal_id: number
  title: string
  episodes: number | null
  score: number | null
  images: {
    jpg: {
      image_url: string
    }
  }
  genres: Array<{ mal_id: number; name: string; type: string }>
  aired: {
    year: number | null
  }
}

export type SearchResult = {
  id: number
  title: string
  poster: string
  type: string
  genres: string[]
  episodes: number | null
  score: number | null
  year: number | null
}

import { NextResponse } from "next/server"
import { JikanAnime, SearchResult } from "@/types/anime"

type JikanResponse = {
  data: JikanAnime[]
}

export async function GET(req: Request): Promise<NextResponse<SearchResult[]>> {
  const { searchParams } = new URL(req.url)
  const query = searchParams.get("q")
  const limit = searchParams.get("limit") ?? "5"

  if (!query) {
    return NextResponse.json([])
  }

  const animeRes = await fetch(
    `https://api.jikan.moe/v4/anime?q=${query}&limit=${limit}&order_by=popularity`
  )
  const anime: JikanResponse = await animeRes.json()

  return NextResponse.json(
    anime.data.map((item) => ({
      id: item.mal_id,
      title: item.title,
      poster: item.images.jpg.image_url,
      type: "anime",
      genres: item.genres.slice(0, 3).map((g) => g.name),
      episodes: item.episodes,
      score: item.score,
      year: item.aired.year
    }))
  )
}
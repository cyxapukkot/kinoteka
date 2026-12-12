import { mockMovies } from '../data/mockMovies'
import type { MovieItem } from '../types/movie'

export function fetchMoviesMock(): Promise<MovieItem[]> {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve(mockMovies.map((movie) => ({ ...movie })))
    }, 700)
  })
}
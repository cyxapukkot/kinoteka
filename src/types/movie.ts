export type MovieCategory = 'Фантастика' | 'Драма' | 'Комедия' | 'Анимация' | 'Документальный' | 'Сериал'
export type MovieStatus = 'Просмотрено' | 'Смотрю' | 'В планах'

export type MovieComputedStatus =
  | 'watched'
  | 'planned'
  | 'watching'
  | 'favorite'
  | 'highRated'
  | 'lowRated'

export type MovieItem = {
  id: string
  title: string
  description: string
  category: MovieCategory
  status: MovieStatus
  duration: number
  rating: number
  releaseDate: string
  addedDate: string
  isFavorite: boolean
  emoji: string
}
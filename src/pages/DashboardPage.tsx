import { useEffect, useState } from 'react'
import { fetchMoviesMock } from '../mocks/dashboardMock'
import type { MovieItem } from '../types/movie'
import { PageHeader } from '../components/PageHeader'
import { MovieStats } from '../components/MovieStats'
import { MovieTable } from '../components/MovieTable'
import { EmptyState } from '../components/EmptyState'

export function DashboardPage() {
  const [items, setItems] = useState<MovieItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let isActive = true
    fetchMoviesMock()
      .then((data) => {
        if (!isActive) return
        setItems(data)
        setIsLoading(false)
      })
      .catch(() => {
        if (!isActive) return
        setError('Не удалось загрузить кинотеку')
        setIsLoading(false)
      })
    return () => {
      isActive = false
    }
  }, [])

  if (isLoading) {
    return (
      <main className="page">
        <PageHeader />
        <p className="loading">Загрузка кинотеки...</p>
      </main>
    )
  }

  if (error) {
    return (
      <main className="page">
        <PageHeader />
        <EmptyState message={error} />
      </main>
    )
  }

  const watched = items.filter((m) => m.status === 'Просмотрено')
  const planned = items.filter((m) => m.status === 'В планах')
  const favorites = items.filter((m) => m.isFavorite)
  const totalDuration = items.reduce((sum, m) => sum + m.duration, 0)
  const avgRating = items.length
    ? (items.reduce((sum, m) => sum + m.rating, 0) / items.length).toFixed(1)
    : '0'

  return (
    <main className="page">
      <PageHeader />
      
      <section className="hero">
        <h1>Обзор кинотеки</h1>
        <p>Личная коллекция фильмов и сериалов: что просмотрено, что в планах и что посмотреть сегодня.</p>
      </section>

      <MovieStats
        totalCount={items.length}
        watchedCount={watched.length}
        plannedCount={planned.length}
        favoritesCount={favorites.length}
        totalDuration={totalDuration}
        avgRating={avgRating}
      />

      <section className="section">
        <h2>Что посмотреть сегодня</h2>
        <MovieTable items={planned.slice(0, 5)} />
      </section>

      <section className="section">
        <h2>Последние добавленные</h2>
        <MovieTable items={items.slice(0, 5)} />
      </section>
    </main>
  )
}
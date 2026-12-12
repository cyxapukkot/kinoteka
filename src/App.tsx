import './App.css'
import { mockMovies } from './data/mockMovies'
import type { MovieComputedStatus, MovieItem } from './types/movie'


function getComputedStatus(movie: MovieItem): MovieComputedStatus {
  if (movie.isFavorite) return 'favorite'
  if (movie.status === 'Просмотрено') return 'watched'
  if (movie.status === 'Смотрю') return 'watching'
  if (movie.status === 'В планах') return 'planned'
  if (movie.rating >= 8) return 'highRated'
  if (movie.rating > 0 && movie.rating < 5) return 'lowRated'
  return 'planned'
}

function statusLabel(status: MovieComputedStatus): string {
  const map: Record<MovieComputedStatus, string> = {
    favorite: 'Избранное',
    watched: 'Просмотрено',
    watching: 'Смотрю',
    planned: 'В планах',
    highRated: 'Высокая оценка',
    lowRated: 'Низкая оценка',
  }
  return map[status]
}

function App() {
  const totalCount = mockMovies.length
  const watchedCount = mockMovies.filter((m) => m.status === 'Просмотрено').length
  const favoritesCount = mockMovies.filter((m) => m.isFavorite).length
  const totalDuration = mockMovies.reduce((sum, m) => sum + m.duration, 0)
  const avgRating = (
    mockMovies.reduce((sum, m) => sum + m.rating, 0) / mockMovies.length
  ).toFixed(1)

  const planned = mockMovies.filter((m) => m.status === 'В планах')

  return (
    <main className="page">
      <header className="app-header">
        <span className="logo">🎬 Кинотека</span>
        <span className="badge">mock-данные</span>
      </header>

      <section className="hero">
        <h1>Моя кинотека</h1>
        <p>Личная коллекция фильмов и сериалов: что просмотрено, что в планах и что посмотреть сегодня.</p>
        <p className="fixed-date">Дата обзора: 31 августа 2026</p>
      </section>

      <section className="stats">
        <div className="card"><span>Всего позиций</span><strong>{totalCount}</strong></div>
        <div className="card"><span>Просмотрено</span><strong>{watchedCount}</strong></div>
        <div className="card"><span>Избранное</span><strong>{favoritesCount}</strong></div>
        <div className="card"><span>Длительность, мин</span><strong>{totalDuration}</strong></div>
        <div className="card"><span>Средняя оценка</span><strong>{avgRating}</strong></div>
      </section>

      <section className="section">
        <h2>Что посмотреть сегодня</h2>
        {planned.length === 0 ? (
          <p className="empty">В планах пока ничего нет.</p>
        ) : (
          <ul className="movie-list">
            {planned.map((movie) => (
              <li key={movie.id} className="movie-item">
                <span className="emoji">{movie.emoji}</span>
                <div>
                  <strong>{movie.title}</strong>
                  <p>{movie.description}</p>
                  <small>{movie.category} · {movie.duration} мин · {movie.rating}/10</small>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="section">
        <h2>Вся коллекция</h2>
        <table className="movie-table">
          <thead>
            <tr>
              <th>Название</th>
              <th>Жанр</th>
              <th>Длительность</th>
              <th>Оценка</th>
              <th>Статус</th>
            </tr>
          </thead>
          <tbody>
            {mockMovies.map((movie) => (
              <tr key={movie.id}>
                <td>{movie.emoji} {movie.title}</td>
                <td>{movie.category}</td>
                <td>{movie.duration} мин</td>
                <td>{movie.rating}/10</td>
                <td><span className="status">{statusLabel(getComputedStatus(movie))}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  )
}

export default App
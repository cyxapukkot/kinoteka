import type { MovieItem } from '../types/movie'
import { Badge } from './Badge'

export function MovieTable({ items }: { items: MovieItem[] }) {
  if (items.length === 0) {
    return <p className="empty">Пока нет позиций для отображения.</p>
  }
  return (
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
        {items.map((movie) => (
          <tr key={movie.id}>
            <td>{movie.emoji} {movie.title}</td>
            <td>{movie.category}</td>
            <td>{movie.duration} мин</td>
            <td>{movie.rating}/10</td>
            <td><Badge status={movie.status} isFavorite={movie.isFavorite} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
type Props = {
    totalCount: number
    watchedCount: number
    plannedCount: number
    favoritesCount: number
    totalDuration: number
    avgRating: string
  }
  
  export function MovieStats(props: Props) {
    return (
      <section className="stats">
        <div className="card"><span>Всего позиций</span><strong>{props.totalCount}</strong></div>
        <div className="card"><span>Просмотрено</span><strong>{props.watchedCount}</strong></div>
        <div className="card"><span>В планах</span><strong>{props.plannedCount}</strong></div>
        <div className="card"><span>Избранное</span><strong>{props.favoritesCount}</strong></div>
        <div className="card"><span>Длительность, мин</span><strong>{props.totalDuration}</strong></div>
        <div className="card"><span>Средняя оценка</span><strong>{props.avgRating}</strong></div>
      </section>
    )
  }
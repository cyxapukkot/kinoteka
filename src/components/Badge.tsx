export function Badge({ status, isFavorite }: { status: string; isFavorite: boolean }) {
    if (isFavorite) return <span className="badge badge--fav">Избранное</span>
    const cls =
      status === 'Просмотрено' ? 'badge--ok' :
      status === 'Смотрю' ? 'badge--watching' : 'badge--planned'
    return <span className={`badge ${cls}`}>{status}</span>
  }
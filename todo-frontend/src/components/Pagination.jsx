import { useApp } from '../context/AppContext'

const pageSizeOptions = [10, 20, 30]

export default function Pagination({ total }) {
  const { filters, setFilters } = useApp()
  const totalPages = Math.ceil(total / filters.pageSize)

  const goTo = (page) => setFilters(f => ({ ...f, page }))

  if (totalPages <= 1) return null

  return (
    <div
      className="flex items-center justify-between mt-5 pt-4"
      style={{ borderTop: '1px solid var(--border)' }}
    >
      <div className="flex items-center gap-3">
        <span className="text-sm" style={{ color: 'var(--text-muted)' }}>每页</span>
        <select
          className="text-sm px-3 py-1.5 rounded-lg outline-none cursor-pointer"
          value={filters.pageSize}
          onChange={e => setFilters(f => ({ ...f, pageSize: Number(e.target.value), page: 1 }))}
          style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}
        >
          {pageSizeOptions.map(n => (
            <option key={n} value={n} style={{ background: '#1c1c1a' }}>{n} 条</option>
          ))}
        </select>
        <span className="text-sm" style={{ color: 'var(--text-muted)' }}>共 {total} 条</span>
      </div>

      <div className="flex items-center gap-1">
        <button
          disabled={filters.page <= 1}
          onClick={() => goTo(filters.page - 1)}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-sm transition-all duration-150 disabled:opacity-30"
          style={{ color: 'var(--text-secondary)', background: 'transparent' }}
          onMouseEnter={e => { if (filters.page > 1) e.currentTarget.style.background = 'var(--bg-elevated)' }}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
          let p
          if (totalPages <= 5) {
            p = i + 1
          } else if (filters.page <= 3) {
            p = i + 1
          } else if (filters.page >= totalPages - 2) {
            p = totalPages - 4 + i
          } else {
            p = filters.page - 2 + i
          }
          return (
            <button
              key={p}
              onClick={() => goTo(p)}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium transition-all duration-150"
              style={{
                background: p === filters.page ? 'var(--accent)' : 'transparent',
                color: p === filters.page ? '#111' : 'var(--text-secondary)',
              }}
              onMouseEnter={e => { if (p !== filters.page) e.currentTarget.style.background = 'var(--bg-elevated)' }}
              onMouseLeave={e => { if (p !== filters.page) e.currentTarget.style.background = 'transparent' }}
            >
              {p}
            </button>
          )
        })}

        <button
          disabled={filters.page >= totalPages}
          onClick={() => goTo(filters.page + 1)}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-sm transition-all duration-150 disabled:opacity-30"
          style={{ color: 'var(--text-secondary)', background: 'transparent' }}
          onMouseEnter={e => { if (filters.page < totalPages) e.currentTarget.style.background = 'var(--bg-elevated)' }}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>
    </div>
  )
}

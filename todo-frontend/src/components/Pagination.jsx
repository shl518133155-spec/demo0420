import { useApp } from '../context/AppContext'

const pageSizeOptions = [10, 20, 30]

export default function Pagination({ total }) {
  const { filters, setFilters } = useApp()
  const totalPages = Math.ceil(total / filters.pageSize)

  const goTo = (page) => setFilters(f => ({ ...f, page }))

  return (
    <div className="flex items-center justify-between mt-4 text-sm text-gray-400">
      <div className="flex items-center gap-2">
        <span>每页</span>
        <select
          className="bg-[#16213e] border border-[#1a2a4a] text-gray-300 rounded px-2 py-1 outline-none"
          value={filters.pageSize}
          onChange={e => setFilters(f => ({ ...f, pageSize: Number(e.target.value), page: 1 }))}
        >
          {pageSizeOptions.map(n => <option key={n} value={n}>{n} 条</option>)}
        </select>
        <span>共 {total} 条</span>
      </div>

      <div className="flex items-center gap-1">
        <button
          disabled={filters.page <= 1}
          onClick={() => goTo(filters.page - 1)}
          className="px-2 py-1 rounded disabled:opacity-30 hover:text-white"
        >
          &lt;
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
          <button
            key={p}
            onClick={() => goTo(p)}
            className={`px-2 py-1 rounded ${p === filters.page ? 'bg-purple-600 text-white' : 'hover:text-white'}`}
          >
            {p}
          </button>
        ))}
        <button
          disabled={filters.page >= totalPages}
          onClick={() => goTo(filters.page + 1)}
          className="px-2 py-1 rounded disabled:opacity-30 hover:text-white"
        >
          &gt;
        </button>
      </div>
    </div>
  )
}

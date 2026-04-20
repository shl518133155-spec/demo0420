import { useApp } from '../context/AppContext'
import { useCategories } from '../hooks/useCategories'

const statusOptions = [
  { value: undefined, label: '全部状态' },
  { value: 0, label: '待办' },
  { value: 1, label: '已完成' },
]

const priorityOptions = [
  { value: undefined, label: '全部优先级' },
  { value: 2, label: '高' },
  { value: 1, label: '中' },
  { value: 0, label: '低' },
]

export default function FilterBar() {
  const { filters, setFilters } = useApp()
  const { data: categories = [] } = useCategories()

  const update = (key, value) =>
    setFilters(f => ({ ...f, [key]: value === '' ? undefined : value, page: 1 }))

  const selectClass = 'text-sm px-3.5 py-2 rounded-lg outline-none transition-all duration-150 cursor-pointer'

  return (
    <div className="flex items-center gap-2.5 mb-5 flex-wrap">
      <select
        className={selectClass}
        value={filters.status ?? ''}
        onChange={e => update('status', e.target.value === '' ? undefined : Number(e.target.value))}
        style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border)',
          color: 'var(--text-secondary)',
        }}
        onFocus={e => e.target.style.borderColor = 'var(--accent)'}
        onBlur={e => e.target.style.borderColor = 'var(--border)'}
      >
        {statusOptions.map(o => (
          <option key={String(o.value)} value={o.value ?? ''} style={{ background: '#1c1c1a' }}>
            {o.label}
          </option>
        ))}
      </select>

      <select
        className={selectClass}
        value={filters.priority ?? ''}
        onChange={e => update('priority', e.target.value === '' ? undefined : Number(e.target.value))}
        style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border)',
          color: 'var(--text-secondary)',
        }}
        onFocus={e => e.target.style.borderColor = 'var(--accent)'}
        onBlur={e => e.target.style.borderColor = 'var(--border)'}
      >
        {priorityOptions.map(o => (
          <option key={String(o.value)} value={o.value ?? ''} style={{ background: '#1c1c1a' }}>
            {o.label}
          </option>
        ))}
      </select>

      <select
        className={selectClass}
        value={filters.categoryId ?? ''}
        onChange={e => update('categoryId', e.target.value === '' ? undefined : Number(e.target.value))}
        style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border)',
          color: 'var(--text-secondary)',
        }}
        onFocus={e => e.target.style.borderColor = 'var(--accent)'}
        onBlur={e => e.target.style.borderColor = 'var(--border)'}
      >
        <option value="" style={{ background: '#1c1c1a' }}>全部分类</option>
        {categories.map(c => (
          <option key={c.id} value={c.id} style={{ background: '#1c1c1a' }}>{c.name}</option>
        ))}
      </select>

      {/* Sort by due date toggle */}
      <div className="flex items-center gap-1 ml-1">
        <button
          onClick={() => setFilters(f => ({
            ...f,
            sortBy: 'due_date',
            sortOrder: f.sortBy === 'due_date' && f.sortOrder === 'asc' ? 'desc' : 'asc',
            page: 1,
          }))}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm transition-all duration-150"
          style={{
            border: `1px solid ${filters.sortBy === 'due_date' ? 'rgba(232,164,69,0.4)' : 'var(--border)'}`,
            color: filters.sortBy === 'due_date' ? 'var(--accent)' : 'var(--text-secondary)',
            background: filters.sortBy === 'due_date' ? 'var(--accent-glow)' : 'var(--bg-surface)',
          }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <span>截止日期</span>
          <span>{filters.sortBy === 'due_date' ? (filters.sortOrder === 'asc' ? '↑' : '↓') : ''}</span>
        </button>
      </div>
    </div>
  )
}

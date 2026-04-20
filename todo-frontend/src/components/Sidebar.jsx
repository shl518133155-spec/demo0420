import { useApp } from '../context/AppContext'
import { useCategories } from '../hooks/useCategories'

const NAV_ITEMS = [
  {
    key: 'all',
    label: '全部任务',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="7" height="7" rx="1.5"/>
        <rect x="14" y="3" width="7" height="7" rx="1.5"/>
        <rect x="3" y="14" width="7" height="7" rx="1.5"/>
        <rect x="14" y="14" width="7" height="7" rx="1.5"/>
      </svg>
    ),
  },
  {
    key: 'today',
    label: '今天',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="9"/>
        <path d="M12 7v5l3 3"/>
      </svg>
    ),
  },
  {
    key: 'overdue',
    label: '逾期',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 2a10 10 0 1 0 10 10"/>
        <path d="M12 8v4"/>
        <path d="M12 16h.01"/>
      </svg>
    ),
  },
]

export default function Sidebar() {
  const { view, setView, setFilters, setCategoryModal } = useApp()
  const { data: categories = [] } = useCategories()

  const navigate = (key) => {
    setView(key)
    setFilters(f => ({ ...f, categoryId: undefined, page: 1 }))
  }

  const selectCategory = (id) => {
    setView('all')
    setFilters(f => ({ ...f, categoryId: id, page: 1 }))
  }

  return (
    <aside
      className="w-60 flex flex-col shrink-0 h-screen overflow-hidden"
      style={{ background: 'var(--bg-surface)', borderRight: '1px solid var(--border)' }}
    >
      {/* Logo */}
      <div className="px-6 pt-7 pb-6">
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: 'var(--accent)' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.5">
              <path d="M9 11l3 3L22 4"/>
              <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>
            </svg>
          </div>
          <span
            className="text-xl"
            style={{ fontFamily: "'DM Serif Display', serif", color: 'var(--text-primary)', letterSpacing: '-0.02em' }}
          >
            Todo
          </span>
        </div>
      </div>

      {/* Nav */}
      <div className="px-3 flex flex-col gap-0.5">
        <p className="px-3 pb-2" style={{ color: 'var(--text-muted)', fontSize: '11px', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
          视图
        </p>
        {NAV_ITEMS.map((item, i) => {
          const active = view === item.key
          return (
            <button
              key={item.key}
              onClick={() => navigate(item.key)}
              className="flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-xl transition-all duration-150 animate-fade-up"
              style={{
                background: active ? 'var(--accent-dim)' : 'transparent',
                color: active ? 'var(--accent)' : 'var(--text-secondary)',
                border: active ? '1px solid rgba(232,164,69,0.18)' : '1px solid transparent',
                animationDelay: `${i * 50}ms`,
              }}
            >
              <span style={{ opacity: active ? 1 : 0.55 }}>{item.icon}</span>
              <span className="text-sm font-medium">{item.label}</span>
              {active && (
                <span
                  className="ml-auto w-1.5 h-1.5 rounded-full animate-fade-up"
                  style={{ background: 'var(--accent)', animationDelay: '80ms' }}
                />
              )}
            </button>
          )
        })}
      </div>

      {/* Categories */}
      <div className="px-3 mt-6 flex flex-col gap-0.5">
        <div className="flex items-center justify-between px-3 pb-2">
          <p style={{ color: 'var(--text-muted)', fontSize: '11px', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            分类
          </p>
          <button
            onClick={() => setCategoryModal({ open: true, category: null })}
            className="w-5 h-5 rounded flex items-center justify-center text-sm transition-colors"
            style={{ color: 'var(--text-muted)', background: 'transparent' }}
            onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.background = 'var(--accent-dim)' }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = 'transparent' }}
          >
            +
          </button>
        </div>

        {categories.map((cat, i) => (
          <button
            key={cat.id}
            onClick={() => selectCategory(cat.id)}
            className="flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-xl text-sm transition-all duration-150 animate-fade-up"
            style={{ color: 'var(--text-secondary)', animationDelay: `${(NAV_ITEMS.length + i) * 50}ms` }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg-hover)'; e.currentTarget.style.color = 'var(--text-primary)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-secondary)' }}
          >
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ background: cat.color || 'var(--text-muted)' }}
            />
            <span className="truncate font-medium">{cat.name}</span>
          </button>
        ))}

        {categories.length === 0 && (
          <p className="px-3 py-2 text-sm" style={{ color: 'var(--text-muted)' }}>
            暂无分类
          </p>
        )}
      </div>

      {/* Add category CTA */}
      <div className="mt-auto px-4 py-5">
        <button
          onClick={() => setCategoryModal({ open: true, category: null })}
          className="flex items-center gap-2.5 w-full px-4 py-3 rounded-xl text-sm font-medium transition-all duration-150 animate-fade-up"
          style={{
            background: 'var(--accent-dim)',
            color: 'var(--accent)',
            border: '1px solid rgba(232,164,69,0.2)',
            animationDelay: '200ms',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(232,164,69,0.18)' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'var(--accent-dim)' }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12h14"/>
          </svg>
          <span>新建分类</span>
        </button>
      </div>
    </aside>
  )
}

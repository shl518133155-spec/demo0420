import { useApp } from '../context/AppContext'
import { useCategories } from '../hooks/useCategories'

const views = [
  { key: 'all', label: '全部任务', icon: '📋' },
  { key: 'today', label: '今天', icon: '📅' },
  { key: 'overdue', label: '逾期', icon: '⚠️' },
]

export default function Sidebar() {
  const { view, setView, setFilters, setCategoryModal } = useApp()
  const { data: categories = [] } = useCategories()

  const handleViewChange = (key) => {
    setView(key)
    setFilters(f => ({ ...f, categoryId: undefined, page: 1 }))
  }

  const handleCategoryClick = (id) => {
    setView('all')
    setFilters(f => ({ ...f, categoryId: id, page: 1 }))
  }

  return (
    <aside className="w-48 bg-[#16213e] h-screen flex flex-col p-4 border-r border-[#1a2a4a] shrink-0">
      <div className="text-purple-400 font-bold text-base mb-6">✦ Todo</div>

      <div className="text-xs text-gray-500 uppercase tracking-widest mb-2">视图</div>
      {views.map(v => (
        <button
          key={v.key}
          onClick={() => handleViewChange(v.key)}
          className={`flex items-center gap-2 text-sm px-2 py-1.5 rounded mb-1 w-full text-left transition-colors ${
            view === v.key ? 'bg-[#1a2a4a] text-purple-300' : 'text-gray-400 hover:text-gray-200'
          }`}
        >
          {v.icon} {v.label}
        </button>
      ))}

      <div className="text-xs text-gray-500 uppercase tracking-widest mt-4 mb-2">分类</div>
      {categories.map(cat => (
        <button
          key={cat.id}
          onClick={() => handleCategoryClick(cat.id)}
          className="flex items-center gap-2 text-sm px-2 py-1.5 rounded mb-1 w-full text-left text-gray-400 hover:text-gray-200 transition-colors"
        >
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: cat.color || '#888' }}
          />
          {cat.name}
        </button>
      ))}

      <button
        onClick={() => setCategoryModal({ open: true, category: null })}
        className="mt-2 text-xs text-purple-400 hover:text-purple-300 text-left px-2"
      >
        + 新建分类
      </button>
    </aside>
  )
}

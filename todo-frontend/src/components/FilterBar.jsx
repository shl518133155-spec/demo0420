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

  const toggleSort = () => {
    setFilters(f => ({
      ...f,
      sortBy: 'due_date',
      sortOrder: f.sortOrder === 'asc' ? 'desc' : 'asc',
      page: 1,
    }))
  }

  const selectClass = 'bg-[#16213e] border border-[#1a2a4a] text-sm text-gray-300 rounded px-2 py-1 outline-none focus:border-purple-500'

  return (
    <div className="flex items-center gap-2 flex-wrap mb-4">
      <select className={selectClass} value={filters.status ?? ''} onChange={e => update('status', e.target.value === '' ? undefined : Number(e.target.value))}>
        {statusOptions.map(o => <option key={String(o.value)} value={o.value ?? ''}>{o.label}</option>)}
      </select>

      <select className={selectClass} value={filters.priority ?? ''} onChange={e => update('priority', e.target.value === '' ? undefined : Number(e.target.value))}>
        {priorityOptions.map(o => <option key={String(o.value)} value={o.value ?? ''}>{o.label}</option>)}
      </select>

      <select className={selectClass} value={filters.categoryId ?? ''} onChange={e => update('categoryId', e.target.value === '' ? undefined : Number(e.target.value))}>
        <option value="">全部分类</option>
        {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
      </select>

      <button
        onClick={toggleSort}
        className={`text-sm px-3 py-1 rounded border transition-colors ${
          filters.sortBy === 'due_date'
            ? 'border-purple-500 text-purple-300'
            : 'border-[#1a2a4a] text-gray-400 hover:text-gray-200'
        }`}
      >
        截止日期 {filters.sortBy === 'due_date' ? (filters.sortOrder === 'asc' ? '↑' : '↓') : '↕'}
      </button>
    </div>
  )
}

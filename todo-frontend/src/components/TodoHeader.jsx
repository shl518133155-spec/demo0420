import { useApp } from '../context/AppContext'

const viewTitle = { all: '全部任务', today: '今天', overdue: '逾期任务' }

export default function TodoHeader() {
  const { view, setTodoModal } = useApp()
  return (
    <div className="flex items-center justify-between mb-4">
      <h1 className="text-xl font-semibold text-gray-100">{viewTitle[view]}</h1>
      <button
        onClick={() => setTodoModal({ open: true, todo: null })}
        className="bg-purple-600 hover:bg-purple-500 text-white text-sm px-4 py-2 rounded-lg transition-colors"
      >
        + 新建任务
      </button>
    </div>
  )
}

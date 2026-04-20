import { useApp } from '../context/AppContext'
import { useTodos } from '../hooks/useTodos'
import TodoItem from './TodoItem'
import Pagination from './Pagination'

function buildParams(filters, view) {
  const params = { ...filters }
  if (view === 'today') {
    params.dueDate = new Date().toISOString().split('T')[0]
    delete params.status
  }
  return params
}

export default function TodoList() {
  const { filters, view } = useApp()
  const params = buildParams(filters, view)

  const { data, isLoading } = useTodos(
    view === 'overdue' ? { ...params, status: 0 } : params
  )

  if (isLoading) return <div className="text-gray-500 text-sm py-8 text-center">加载中...</div>

  let list = data?.list || []
  const total = data?.total || 0

  if (view === 'overdue') {
    const today = new Date().toDateString()
    list = list.filter(t => t.dueDate && new Date(t.dueDate) < new Date(today) && t.status === 0)
  }

  if (list.length === 0) {
    return <div className="text-gray-500 text-sm py-8 text-center">暂无任务</div>
  }

  return (
    <div>
      <div className="flex flex-col gap-2">
        {list.map(todo => <TodoItem key={todo.id} todo={todo} />)}
      </div>
      {view !== 'overdue' && <Pagination total={total} />}
    </div>
  )
}

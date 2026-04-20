import { useApp } from '../context/AppContext'
import { useUpdateTodoStatus, useDeleteTodo } from '../hooks/useTodos'

const priorityColor = { 0: '#4caf50', 1: '#ff9800', 2: '#f44336' }
const priorityLabel = { 0: '低', 1: '中', 2: '高' }

function isOverdue(dueDate, status) {
  if (!dueDate || status === 1) return false
  return new Date(dueDate) < new Date(new Date().toDateString())
}

export default function TodoItem({ todo }) {
  const { setTodoModal } = useApp()
  const updateStatus = useUpdateTodoStatus()
  const deleteTodo = useDeleteTodo()

  const overdue = isOverdue(todo.dueDate, todo.status)

  return (
    <div
      className="flex items-start gap-4 bg-[#16213e] rounded-xl px-5 py-4 border border-[#1a2a4a] hover:border-purple-800 transition-colors"
      style={{ borderLeft: `4px solid ${priorityColor[todo.priority] || '#888'}` }}
    >
      <button
        onClick={() => updateStatus.mutate({ id: todo.id, status: todo.status === 1 ? 0 : 1 })}
        className={`mt-0.5 w-4 h-4 rounded border-2 shrink-0 transition-colors ${
          todo.status === 1 ? 'bg-purple-600 border-purple-600' : 'border-purple-600'
        }`}
      />

      <div className="flex-1 min-w-0">
        <div className={`text-sm ${todo.status === 1 ? 'line-through text-gray-500' : 'text-gray-100'}`}>
          {todo.title}
        </div>
        <div className="flex items-center gap-2 mt-1 flex-wrap">
          {todo.dueDate && (
            <span className={`text-xs ${overdue ? 'text-red-400' : 'text-gray-500'}`}>
              {overdue ? '⚠ 逾期 ' : ''}{todo.dueDate}
            </span>
          )}
          <span className="text-xs" style={{ color: priorityColor[todo.priority] }}>
            {priorityLabel[todo.priority]}优先级
          </span>
        </div>
      </div>

      <div className="flex gap-2 shrink-0">
        <button
          onClick={() => setTodoModal({ open: true, todo })}
          className="text-xs text-gray-500 hover:text-purple-400 transition-colors"
        >
          编辑
        </button>
        <button
          onClick={() => deleteTodo.mutate(todo.id)}
          className="text-xs text-gray-500 hover:text-red-400 transition-colors"
        >
          删除
        </button>
      </div>
    </div>
  )
}

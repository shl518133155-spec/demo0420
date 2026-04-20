import { useApp } from '../context/AppContext'
import { useTodos, useUpdateTodoStatus, useDeleteTodo } from '../hooks/useTodos'
import { useCategories } from '../hooks/useCategories'
import Pagination from './Pagination'

const priorityMeta = {
  0: { label: '低', color: '#5ba872', bg: 'rgba(91,168,114,0.12)' },
  1: { label: '中', color: '#e8a445', bg: 'rgba(232,164,69,0.12)' },
  2: { label: '高', color: '#d45c5c', bg: 'rgba(212,92,92,0.12)' },
}

function isOverdue(dueDate, status) {
  if (!dueDate || status === 1) return false
  return new Date(dueDate) < new Date(new Date().toDateString())
}

function buildParams(filters, view) {
  const params = { ...filters }
  if (view === 'today') {
    params.dueDate = new Date().toISOString().split('T')[0]
    delete params.status
  }
  return params
}

function TodoCard({ todo, categoryName, index }) {
  const { setTodoModal } = useApp()
  const updateStatus = useUpdateTodoStatus()
  const deleteTodo = useDeleteTodo()
  const overdue = isOverdue(todo.dueDate, todo.status)
  const priority = priorityMeta[todo.priority] || priorityMeta[1]
  const isDone = todo.status === 1

  return (
    <div
      className="rounded-xl p-5 flex gap-4 items-start transition-all duration-200 animate-fade-in"
      style={{
        background: 'var(--bg-surface)',
        border: '1px solid var(--border)',
        animationDelay: `${index * 35}ms`,
        opacity: isDone ? 0.6 : 1,
      }}
      onMouseEnter={e => {
        if (!isDone) e.currentTarget.style.borderColor = 'var(--border-light)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'var(--border)'
      }}
    >
      {/* Status toggle */}
      <button
        onClick={() => updateStatus.mutate({ id: todo.id, status: isDone ? 0 : 1 })}
        className="shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center mt-0.5 transition-all duration-150"
        style={{
          borderColor: isDone ? 'var(--success)' : 'var(--border-light)',
          background: isDone ? 'var(--success)' : 'transparent',
          color: isDone ? '#111' : 'transparent',
        }}
      >
        {isDone && (
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M2 5l2.5 2.5L8 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>

      {/* Main content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div
              className="text-base font-medium mb-1 transition-all"
              style={{
                color: isDone ? 'var(--text-muted)' : 'var(--text-primary)',
                textDecoration: isDone ? 'line-through' : 'none',
              }}
            >
              {todo.title}
            </div>
            {todo.description && (
              <div
                className="text-sm mb-2 line-clamp-2"
                style={{ color: 'var(--text-muted)' }}
              >
                {todo.description}
              </div>
            )}
            <div className="flex items-center gap-2.5 flex-wrap">
              {/* Priority badge */}
              <span
                className="text-xs font-semibold px-2 py-0.5 rounded-md"
                style={{ color: priority.color, background: priority.bg }}
              >
                {priority.label}优先级
              </span>
              {/* Category */}
              {categoryName && (
                <span
                  className="text-xs px-2 py-0.5 rounded-md"
                  style={{ color: 'var(--text-secondary)', background: 'var(--bg-elevated)' }}
                >
                  {categoryName}
                </span>
              )}
              {/* Due date */}
              {todo.dueDate && (
                <span
                  className="text-xs px-2 py-0.5 rounded-md flex items-center gap-1"
                  style={{
                    color: overdue ? 'var(--danger)' : 'var(--text-muted)',
                    background: overdue ? 'var(--danger-dim)' : 'transparent',
                  }}
                >
                  {overdue && (
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"/>
                      <line x1="12" y1="8" x2="12" y2="12"/>
                      <line x1="12" y1="16" x2="12.01" y2="16"/>
                    </svg>
                  )}
                  {todo.dueDate}
                </span>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={() => updateStatus.mutate({ id: todo.id, status: isDone ? 0 : 1 })}
              className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150"
              style={{
                color: isDone ? 'var(--text-secondary)' : 'var(--success)',
                background: 'transparent',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-elevated)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              {isDone ? '撤销' : '完成'}
            </button>
            <button
              onClick={() => setTodoModal({ open: true, todo })}
              className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150"
              style={{ color: 'var(--text-secondary)', background: 'transparent' }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-elevated)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              编辑
            </button>
            <button
              onClick={() => deleteTodo.mutate(todo.id)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150"
              style={{ color: 'var(--text-muted)', background: 'transparent' }}
              onMouseEnter={e => { e.currentTarget.style.color = 'var(--danger)'; e.currentTarget.style.background = 'var(--danger-dim)' }}
              onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = 'transparent' }}
            >
              删除
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function TodoList() {
  const { filters, view, setFilters } = useApp()
  const params = buildParams(filters, view)
  const { data, isLoading } = useTodos(view === 'overdue' ? { ...params, status: 0 } : params)
  const { data: categories = [] } = useCategories()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3">
          <div className="w-6 h-6 rounded-full border-2 border-t-transparent animate-spin" style={{ borderColor: 'var(--accent)', borderTopColor: 'transparent' }} />
          <span className="text-sm" style={{ color: 'var(--text-muted)' }}>加载中...</span>
        </div>
      </div>
    )
  }

  let list = data?.list || []
  const total = data?.total || 0

  if (view === 'overdue') {
    const today = new Date().toDateString()
    list = list.filter(t => t.dueDate && new Date(t.dueDate) < new Date(today) && t.status === 0)
  }

  const getCategoryName = (id) => categories.find(c => c.id === id)?.name || null

  if (list.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center py-24 rounded-2xl"
        style={{ border: '1px dashed var(--border)' }}
      >
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="mb-4 opacity-25">
            <rect x="3" y="3" width="7" height="7" rx="1.5"/>
            <rect x="14" y="3" width="7" height="7" rx="1.5"/>
            <rect x="3" y="14" width="7" height="7" rx="1.5"/>
            <rect x="14" y="14" width="7" height="7" rx="1.5"/>
          </svg>
        <p className="text-base font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>暂无任务</p>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>点击右上角「新建任务」开始</p>
      </div>
    )
  }

  return (
    <div>
      <div className="flex flex-col gap-3">
        {list.map((todo, i) => (
          <TodoCard
            key={todo.id}
            todo={todo}
            categoryName={getCategoryName(todo.categoryId)}
            index={i}
          />
        ))}
      </div>
      {view !== 'overdue' && <Pagination total={total} />}
    </div>
  )
}

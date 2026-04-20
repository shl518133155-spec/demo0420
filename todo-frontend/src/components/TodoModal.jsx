import { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { useCreateTodo, useUpdateTodo } from '../hooks/useTodos'
import { useCategories } from '../hooks/useCategories'

export default function TodoModal() {
  const { todoModal, setTodoModal } = useApp()
  const { data: categories = [] } = useCategories()
  const createTodo = useCreateTodo()
  const updateTodo = useUpdateTodo()

  const editing = todoModal.todo
  const [form, setForm] = useState({
    title: '', description: '', priority: 1, status: 0,
    dueDate: '', categoryId: '',
  })

  useEffect(() => {
    if (editing) {
      setForm({
        title: editing.title || '',
        description: editing.description || '',
        priority: editing.priority ?? 1,
        status: editing.status ?? 0,
        dueDate: editing.dueDate || '',
        categoryId: editing.categoryId || '',
      })
    } else {
      setForm({ title: '', description: '', priority: 1, status: 0, dueDate: '', categoryId: '' })
    }
  }, [editing, todoModal.open])

  const close = () => setTodoModal({ open: false, todo: null })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim()) return
    const payload = {
      ...form,
      categoryId: form.categoryId || null,
      dueDate: form.dueDate || null,
    }
    if (editing) {
      updateTodo.mutate({ ...payload, id: editing.id }, { onSuccess: close })
    } else {
      createTodo.mutate(payload, { onSuccess: close })
    }
  }

  if (!todoModal.open) return null

  const inputStyle = {
    width: '100%',
    background: 'var(--bg-base)',
    border: '1px solid var(--border)',
    borderRadius: '10px',
    padding: '10px 14px',
    color: 'var(--text-primary)',
    fontSize: '14px',
    outline: 'none',
    transition: 'border-color 0.15s',
    fontFamily: "'DM Sans', sans-serif",
  }

  const labelStyle = {
    display: 'block',
    fontSize: '12px',
    fontWeight: 500,
    color: 'var(--text-muted)',
    marginBottom: '6px',
    letterSpacing: '0.04em',
  }

  const focusStyle = (e) => { e.target.style.borderColor = 'var(--accent)' }
  const blurStyle = (e) => { e.target.style.borderColor = 'var(--border)' }

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50 animate-fade-in"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)' }}
      onClick={close}
    >
      <div
        className="animate-scale-in w-full max-w-lg rounded-2xl p-7"
        style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-lg)' }}
        onClick={e => e.stopPropagation()}
      >
        <h2
          className="text-xl font-semibold mb-6"
          style={{ fontFamily: "'DM Serif Display', serif", color: 'var(--text-primary)' }}
        >
          {editing ? '编辑任务' : '新建任务'}
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Title */}
          <div>
            <label style={labelStyle}>任务名称 *</label>
            <input
              style={inputStyle}
              value={form.title}
              onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
              placeholder="输入任务名称"
              onFocus={focusStyle}
              onBlur={blurStyle}
              autoFocus
            />
          </div>

          {/* Description */}
          <div>
            <label style={labelStyle}>任务描述</label>
            <textarea
              style={{ ...inputStyle, resize: 'none', minHeight: '80px' }}
              value={form.description}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              placeholder="补充任务细节（可选）"
              onFocus={focusStyle}
              onBlur={blurStyle}
            />
          </div>

          {/* Row: Priority + Due date */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label style={labelStyle}>优先级</label>
              <select
                style={{ ...inputStyle, cursor: 'pointer' }}
                value={form.priority}
                onChange={e => setForm(f => ({ ...f, priority: Number(e.target.value) }))}
                onFocus={focusStyle}
                onBlur={blurStyle}
              >
                <option value={2} style={{ background: '#111110' }}>高</option>
                <option value={1} style={{ background: '#111110' }}>中</option>
                <option value={0} style={{ background: '#111110' }}>低</option>
              </select>
            </div>
            <div>
              <label style={labelStyle}>截止日期</label>
              <input
                type="date"
                style={{ ...inputStyle, cursor: 'pointer', colorScheme: 'dark' }}
                value={form.dueDate}
                onChange={e => setForm(f => ({ ...f, dueDate: e.target.value }))}
                onFocus={focusStyle}
                onBlur={blurStyle}
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label style={labelStyle}>分类</label>
            <select
              style={{ ...inputStyle, cursor: 'pointer' }}
              value={form.categoryId}
              onChange={e => setForm(f => ({ ...f, categoryId: e.target.value }))}
              onFocus={focusStyle}
              onBlur={blurStyle}
            >
              <option value="" style={{ background: '#111110' }}>无分类</option>
              {categories.map(c => (
                <option key={c.id} value={c.id} style={{ background: '#111110' }}>{c.name}</option>
              ))}
            </select>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={close}
              className="px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150"
              style={{ color: 'var(--text-secondary)', background: 'transparent', border: '1px solid var(--border)' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg-elevated)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
            >
              取消
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150"
              style={{ background: 'var(--accent)', color: '#111110' }}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.88'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              {editing ? '保存' : '创建'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

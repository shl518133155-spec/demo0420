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

  const inputClass = 'w-full bg-[#0f0f1a] border border-[#1a2a4a] rounded px-3 py-2 text-sm text-gray-200 outline-none focus:border-purple-500'
  const labelClass = 'block text-xs text-gray-400 mb-1'

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50" onClick={close}>
      <div className="bg-[#16213e] rounded-xl p-6 w-full max-w-md border border-[#1a2a4a]" onClick={e => e.stopPropagation()}>
        <h2 className="text-base font-semibold text-gray-100 mb-4">{editing ? '编辑任务' : '新建任务'}</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div>
            <label className={labelClass}>标题 *</label>
            <input className={inputClass} value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="任务标题" />
          </div>
          <div>
            <label className={labelClass}>描述</label>
            <textarea className={inputClass} rows={2} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="详细描述（可选）" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>优先级</label>
              <select className={inputClass} value={form.priority} onChange={e => setForm(f => ({ ...f, priority: Number(e.target.value) }))}>
                <option value={2}>高</option>
                <option value={1}>中</option>
                <option value={0}>低</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>截止日期</label>
              <input type="date" className={inputClass} value={form.dueDate} onChange={e => setForm(f => ({ ...f, dueDate: e.target.value }))} />
            </div>
          </div>
          <div>
            <label className={labelClass}>分类</label>
            <select className={inputClass} value={form.categoryId} onChange={e => setForm(f => ({ ...f, categoryId: e.target.value }))}>
              <option value="">无分类</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="flex justify-end gap-2 mt-2">
            <button type="button" onClick={close} className="px-4 py-2 text-sm text-gray-400 hover:text-gray-200">取消</button>
            <button type="submit" className="px-4 py-2 text-sm bg-purple-600 hover:bg-purple-500 text-white rounded">
              {editing ? '保存' : '创建'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

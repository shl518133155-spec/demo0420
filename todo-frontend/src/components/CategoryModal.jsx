import { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { useCreateCategory, useUpdateCategory } from '../hooks/useCategories'

const COLOR_PRESETS = ['#f44336', '#ff9800', '#4caf50', '#2196f3', '#9c27b0', '#00bcd4']

export default function CategoryModal() {
  const { categoryModal, setCategoryModal } = useApp()
  const createCategory = useCreateCategory()
  const updateCategory = useUpdateCategory()

  const editing = categoryModal.category
  const [form, setForm] = useState({ name: '', color: '#f44336' })

  useEffect(() => {
    if (editing) setForm({ name: editing.name, color: editing.color || '#f44336' })
    else setForm({ name: '', color: '#f44336' })
  }, [editing, categoryModal.open])

  const close = () => setCategoryModal({ open: false, category: null })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return
    if (editing) {
      updateCategory.mutate({ ...form, id: editing.id }, { onSuccess: close })
    } else {
      createCategory.mutate(form, { onSuccess: close })
    }
  }

  if (!categoryModal.open) return null

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50" onClick={close}>
      <div className="bg-[#16213e] rounded-xl p-6 w-full max-w-sm border border-[#1a2a4a]" onClick={e => e.stopPropagation()}>
        <h2 className="text-base font-semibold text-gray-100 mb-4">{editing ? '编辑分类' : '新建分类'}</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div>
            <label className="block text-xs text-gray-400 mb-1">名称 *</label>
            <input
              className="w-full bg-[#0f0f1a] border border-[#1a2a4a] rounded px-3 py-2 text-sm text-gray-200 outline-none focus:border-purple-500"
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              placeholder="分类名称"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-2">颜色</label>
            <div className="flex gap-2 flex-wrap">
              {COLOR_PRESETS.map(c => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setForm(f => ({ ...f, color: c }))}
                  className={`w-6 h-6 rounded-full border-2 transition-transform ${form.color === c ? 'border-white scale-110' : 'border-transparent'}`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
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

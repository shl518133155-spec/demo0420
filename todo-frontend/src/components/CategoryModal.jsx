import { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { useCreateCategory, useUpdateCategory } from '../hooks/useCategories'

const COLOR_PRESETS = [
  { color: '#e8a445', name: '琥珀' },
  { color: '#d45c5c', name: '珊瑚红' },
  { color: '#5ba872', name: '翠绿' },
  { color: '#5b8fd4', name: '天蓝' },
  { color: '#9b72d4', name: '紫罗兰' },
  { color: '#d47f5b', name: '赤陶' },
  { color: '#5bd4c4', name: '青绿' },
  { color: '#d45b9b', name: '玫瑰' },
]

export default function CategoryModal() {
  const { categoryModal, setCategoryModal } = useApp()
  const createCategory = useCreateCategory()
  const updateCategory = useUpdateCategory()

  const editing = categoryModal.category
  const [form, setForm] = useState({ name: '', color: '#e8a445' })

  useEffect(() => {
    if (editing) setForm({ name: editing.name, color: editing.color || '#e8a445' })
    else setForm({ name: '', color: '#e8a445' })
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

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50 animate-fade-in"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)' }}
      onClick={close}
    >
      <div
        className="animate-scale-in w-full max-w-sm rounded-2xl p-7"
        style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-lg)' }}
        onClick={e => e.stopPropagation()}
      >
        <h2
          className="text-xl font-semibold mb-6"
          style={{ fontFamily: "'DM Serif Display', serif", color: 'var(--text-primary)' }}
        >
          {editing ? '编辑分类' : '新建分类'}
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Name */}
          <div>
            <label className="block text-xs font-medium mb-2" style={{ color: 'var(--text-muted)', letterSpacing: '0.04em' }}>
              分类名称 *
            </label>
            <input
              style={inputStyle}
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              placeholder="例如：工作、学习、生活"
              onFocus={e => e.target.style.borderColor = 'var(--accent)'}
              onBlur={e => e.target.style.borderColor = 'var(--border)'}
              autoFocus
            />
          </div>

          {/* Color picker */}
          <div>
            <label className="block text-xs font-medium mb-3" style={{ color: 'var(--text-muted)', letterSpacing: '0.04em' }}>
              选择颜色
            </label>
            <div className="flex gap-2.5 flex-wrap">
              {COLOR_PRESETS.map(({ color, name }) => (
                <button
                  key={color}
                  type="button"
                  title={name}
                  onClick={() => setForm(f => ({ ...f, color }))}
                  className="w-8 h-8 rounded-full transition-all duration-150"
                  style={{
                    background: color,
                    transform: form.color === color ? 'scale(1.2)' : 'scale(1)',
                    boxShadow: form.color === color ? `0 0 0 3px var(--bg-surface), 0 0 0 5px ${color}` : 'none',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={close}
              className="px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150"
              style={{ color: 'var(--text-secondary)', background: 'transparent', border: '1px solid var(--border)' }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-elevated)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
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

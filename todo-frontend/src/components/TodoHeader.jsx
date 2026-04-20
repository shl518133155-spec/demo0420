import { useApp } from '../context/AppContext'

const viewTitle = { all: '全部任务', today: '今天', overdue: '逾期' }

export default function TodoHeader() {
  const { view, setTodoModal } = useApp()
  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h1
          className="text-2xl font-semibold mb-0.5"
          style={{ fontFamily: "'DM Serif Display', serif", color: 'var(--text-primary)' }}
        >
          {viewTitle[view]}
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          {new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>
      <button
        onClick={() => setTodoModal({ open: true, todo: null })}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150"
        style={{
          background: 'var(--accent)',
          color: '#111110',
          boxShadow: '0 2px 12px rgba(232,164,69,0.3)',
        }}
        onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 20px rgba(232,164,69,0.45)'}
        onMouseLeave={e => e.currentTarget.style.boxShadow = '0 2px 12px rgba(232,164,69,0.3)'}
      >
<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 5v14M5 12h14"/>
          </svg>
        <span>新建任务</span>
      </button>
    </div>
  )
}

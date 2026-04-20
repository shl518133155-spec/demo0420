import TodoHeader from './TodoHeader'
import FilterBar from './FilterBar'
import TodoList from './TodoList'

export default function MainContent() {
  return (
    <main
      className="flex-1 p-8 overflow-y-auto"
      style={{ background: 'var(--bg-base)' }}
    >
      <div className="max-w-4xl">
        <TodoHeader />
        <FilterBar />
        <TodoList />
      </div>
    </main>
  )
}

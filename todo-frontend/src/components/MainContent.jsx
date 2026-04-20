import TodoHeader from './TodoHeader'
import FilterBar from './FilterBar'
import TodoList from './TodoList'

export default function MainContent() {
  return (
    <main className="flex-1 p-6 overflow-y-auto">
      <TodoHeader />
      <FilterBar />
      <TodoList />
    </main>
  )
}

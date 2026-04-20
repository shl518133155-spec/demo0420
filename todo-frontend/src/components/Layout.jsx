import Sidebar from './Sidebar'
import MainContent from './MainContent'
import TodoModal from './TodoModal'
import CategoryModal from './CategoryModal'

export default function Layout() {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <MainContent />
      <TodoModal />
      <CategoryModal />
    </div>
  )
}

import { createContext, useContext, useState } from 'react'

const AppContext = createContext(null)

// view: 'all' | 'today' | 'overdue'
export function AppProvider({ children }) {
  const [view, setView] = useState('all')
  const [filters, setFilters] = useState({
    status: undefined,
    priority: undefined,
    categoryId: undefined,
    sortBy: undefined,
    sortOrder: 'asc',
    page: 1,
    pageSize: 10,
  })
  const [todoModal, setTodoModal] = useState({ open: false, todo: null })
  const [categoryModal, setCategoryModal] = useState({ open: false, category: null })

  return (
    <AppContext.Provider value={{
      view, setView,
      filters, setFilters,
      todoModal, setTodoModal,
      categoryModal, setCategoryModal,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)

const STORAGE_KEY = 'expenses'

export const getExpenses = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch (error) {
    console.error('Error reading expenses from localStorage:', error)
    return []
  }
}

export const saveExpenses = (expenses) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses))
  } catch (error) {
    console.error('Error saving expenses to localStorage:', error)
  }
}
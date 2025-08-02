import { useTheme } from '@/contexts/ThemeContext'

const ThemeDebug = () => {
  const { theme, toggleTheme } = useTheme()
  
  return (
    <div className="fixed bottom-4 right-4 z-50 p-4 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg">
      <div className="text-sm font-mono">
        <div className="text-gray-900 dark:text-white">Current theme: {theme}</div>
        <div className="text-gray-600 dark:text-gray-300">HTML classes: {document.documentElement.className}</div>
        <button 
          onClick={toggleTheme}
          className="mt-2 px-3 py-1 bg-primary-500 text-white rounded text-xs"
        >
          Toggle Theme
        </button>
      </div>
    </div>
  )
}

export default ThemeDebug

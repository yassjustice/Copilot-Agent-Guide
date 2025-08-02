import { useState } from 'react'

const Tabs = ({ tabs, defaultTab = 0, className = '' }) => {
  const [activeTab, setActiveTab] = useState(defaultTab)

  return (
    <div className={`w-full ${className}`}>
      {/* Tab Headers */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="-mb-px flex space-x-8" aria-label="Tabs">
          {tabs.map((tab, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={`
                py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-all duration-200
                ${activeTab === index
                  ? 'border-primary-600 text-primary-700 dark:border-primary-400 dark:text-primary-300' // Active: High contrast colors
                  : 'border-transparent text-gray-600 hover:text-gray-800 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:border-gray-600' // Inactive: Accessible grays
                }
                focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded-t-md
              `}
              aria-current={activeTab === index ? 'page' : undefined}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {tabs[activeTab] && tabs[activeTab].content}
      </div>
    </div>
  )
}

export default Tabs

import React from 'react'
import { motion } from 'framer-motion'
import { Moon, Sun, Zap, User, Settings } from 'lucide-react'
import Button from './Button'

const Header = ({ darkMode, setDarkMode, user, onUpgrade }) => {
  return (
    <header className="sticky top-0 z-50 bg-surface/80 dark:bg-dark-surface/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-6 py-4 max-w-6xl">
        <div className="flex items-center justify-between">
          <motion.div 
            className="flex items-center space-x-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-text-primary dark:text-dark-text">
              ConvertifyAI
            </h1>
          </motion.div>

          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-2 bg-gray-100 dark:bg-gray-800 rounded-lg px-3 py-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm text-text-secondary dark:text-dark-text/70">
                {user.subscriptionTier.charAt(0).toUpperCase() + user.subscriptionTier.slice(1)} Plan
              </span>
            </div>

            <div className="hidden md:flex items-center space-x-2 text-sm text-text-secondary dark:text-dark-text/70">
              <span>{user.usedStorage}MB / {user.storageQuota}MB</span>
              <div className="w-16 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-accent transition-all duration-300"
                  style={{ width: `${(user.usedStorage / user.storageQuota) * 100}%` }}
                />
              </div>
            </div>

            {user.subscriptionTier === 'free' && (
              <Button variant="primary" size="sm" onClick={onUpgrade}>
                Upgrade
              </Button>
            )}

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-yellow-500" />
              ) : (
                <Moon className="w-5 h-5 text-gray-600" />
              )}
            </button>

            <button className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200">
              <User className="w-5 h-5 text-text-secondary dark:text-dark-text/70" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
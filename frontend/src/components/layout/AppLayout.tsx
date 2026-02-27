import React from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { LanguageSwitcher } from '../ui/LanguageSwitcher'
import { ThemeToggler } from '../ui/ThemeToggler'
import { useAuthStore } from '../../store/authStore'
import { useLanguage } from '../../context/LanguageContext'
import { ToastContainer } from '../ui/Toast'

export const AppLayout: React.FC = () => {
  const { user, logout } = useAuthStore()
  const { t } = useLanguage()
  const location = useLocation()
  const navigate = useNavigate()

  const navItems = [
    { name: t('nav.dashboard'), path: '/dashboard' },
    { name: t('nav.documents'), path: '/documents' },
    { name: t('nav.help'), path: '/help' },
  ]

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
      <nav className="w-64 bg-white dark:bg-gray-800 shadow-lg flex flex-col border-r rtl:border-l rtl:border-r-0 border-gray-200 dark:border-gray-700">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">Risk Analyzer</h1>
        </div>
        <div className="flex-1 px-4 space-y-2">
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`block px-4 py-2 rounded-md transition-colors ${
                location.pathname.startsWith(item.path) 
                  ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/50 dark:text-blue-200' 
                  : 'hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </nav>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 h-16 flex items-center justify-between px-6">
          <div></div>
          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            <ThemeToggler />
            <LanguageSwitcher />
            {user ? (
              <div className="flex items-center space-x-4 rtl:space-x-reverse">
                <span className="text-sm text-gray-600 dark:text-gray-400">{user.email}</span>
                <button onClick={handleLogout} className="text-sm text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300">
                  {t('nav.logout')}
                </button>
              </div>
            ) : (
              <div className="space-x-2 rtl:space-x-reverse">
                <Link to="/login" className="text-sm font-medium hover:text-blue-600">{t('nav.login')}</Link>
                <Link to="/register" className="text-sm font-medium hover:text-blue-600">{t('nav.register')}</Link>
              </div>
            )}
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
      <ToastContainer />
    </div>
  )
}

import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { authApi } from '../api/auth'
import { Button } from '../components/ui/Button'
import { useLanguage } from '../context/LanguageContext'
import { useToastStore } from '../store/toastStore'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { setTokens, setUser } = useAuthStore()
  const navigate = useNavigate()
  const { t } = useLanguage()
  const addToast = useToastStore(s => s.addToast)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data } = await authApi.login({ email, password })
      setTokens(data.access, data.refresh)
      setUser(data.user)
      navigate('/dashboard')
    } catch (err: any) {
      addToast({ type: 'error', message: err.response?.data?.detail || 'Login failed' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">{t('auth.login_title')}</h2>
        
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">{t('auth.email')}</label>
          <input 
            type="email" 
            required 
            value={email} 
            onChange={e => setEmail(e.target.value)} 
            className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">{t('auth.password')}</label>
          <input 
            type="password" 
            required 
            value={password} 
            onChange={e => setPassword(e.target.value)} 
            className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <Button type="submit" className="w-full" isLoading={loading}>{t('auth.login_button')}</Button>
      </form>
    </div>
  )
}

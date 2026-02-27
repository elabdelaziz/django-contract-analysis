import React, { Suspense, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext'
import { ThemeProvider } from './context/ThemeContext'
import { AppLayout } from './components/layout/AppLayout'
import { useAuthStore } from './store/authStore'
import { Skeleton } from './components/ui/Skeleton'
import './index.css'

const Landing = React.lazy(() => import('./pages/Landing'))
const Login = React.lazy(() => import('./pages/Login'))
const Register = React.lazy(() => import('./pages/Register'))
const Dashboard = React.lazy(() => import('./pages/Dashboard'))
const DocumentList = React.lazy(() => import('./pages/DocumentList'))
const DocumentDetail = React.lazy(() => import('./pages/DocumentDetail'))
const HelpIndex = React.lazy(() => import('./pages/HelpIndex'))
const HelpDetail = React.lazy(() => import('./pages/HelpDetail'))

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuthStore()
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return <>{children}</>
}

const App = () => {
  const { fetchMe, accessToken } = useAuthStore()
  
  useEffect(() => {
    if (accessToken) fetchMe()
  }, [accessToken, fetchMe])

  return (
    <BrowserRouter>
      <LanguageProvider>
        <ThemeProvider>
          <Suspense fallback={<div className="p-8"><Skeleton variant="card" count={3} /></div>}>
            <Routes>
              {/* Public Routes without Sidebar */}
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Layout Routes */}
              <Route element={<AppLayout />}>
                <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                <Route path="/documents" element={<ProtectedRoute><DocumentList /></ProtectedRoute>} />
                <Route path="/documents/:id" element={<ProtectedRoute><DocumentDetail /></ProtectedRoute>} />
                <Route path="/help" element={<HelpIndex />} />
                <Route path="/help/:slug" element={<HelpDetail />} />
              </Route>
            </Routes>
          </Suspense>
        </ThemeProvider>
      </LanguageProvider>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useToastStore, ToastMessage } from '../../store/toastStore'

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useToastStore()

  return (
    <div className="fixed bottom-4 right-4 rtl:left-4 rtl:right-auto z-50 flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <Toast key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
        ))}
      </AnimatePresence>
    </div>
  )
}

const Toast: React.FC<{ toast: ToastMessage, onClose: () => void }> = ({ toast, onClose }) => {
  const colors = {
    success: 'bg-green-100 border-green-500 text-green-800',
    error: 'bg-red-100 border-red-500 text-red-800',
    warning: 'bg-yellow-100 border-yellow-500 text-yellow-800',
    info: 'bg-blue-100 border-blue-500 text-blue-800'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.3 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
      className={`pointer-events-auto flex items-center p-4 border-l-4 rounded shadow-lg min-w-[300px] ${colors[toast.type]} dark:bg-gray-800 dark:text-white`}
      role="alert"
    >
      <div className="flex-1">{toast.message}</div>
      <button onClick={onClose} className="ml-4 rtl:mr-4 rtl:ml-0 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
        &times;
      </button>
    </motion.div>
  )
}

import React, { useRef } from 'react'
import { useLanguage } from '../../context/LanguageContext'

export interface FileUploadProps {
  onFileSelect: (file: File) => void
  accept?: string
  maxSizeMB?: number
  isUploading?: boolean
  progress?: number
}

export const FileUpload: React.FC<FileUploadProps> = ({
  onFileSelect,
  accept = '.pdf',
  maxSizeMB = 20,
  isUploading = false,
  progress = 0
}) => {
  const { t } = useLanguage()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.size <= maxSizeMB * 1024 * 1024) {
      onFileSelect(file)
    }
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (file && file.name.endsWith(accept.replace('.', '')) && file.size <= maxSizeMB * 1024 * 1024) {
      onFileSelect(file)
    }
  }

  return (
    <div 
      className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-8 text-center cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
      onClick={() => fileInputRef.current?.click()}
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
      role="button"
      tabIndex={0}
      aria-label={t('documents.upload')}
    >
      <input 
        type="file" 
        className="hidden" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept={accept} 
        disabled={isUploading}
      />
      {isUploading ? (
        <div>
          <p className="mb-2">{t('common.loading')}</p>
          <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
            <div className="bg-blue-600 h-2.5 rounded-full transition-all" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      ) : (
        <p className="text-gray-500 dark:text-gray-400">{t('documents.drag_drop')}</p>
      )}
    </div>
  )
}

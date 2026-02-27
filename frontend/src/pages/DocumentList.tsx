import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDocumentStore } from '../store/documentStore'
import { FileUpload } from '../components/ui/FileUpload'
import { DataTable } from '../components/ui/DataTable'
import { Button } from '../components/ui/Button'
import { useLanguage } from '../context/LanguageContext'
import { Document } from '../types'

export default function DocumentList() {
  const { documents, fetchDocuments, uploadDocument, deleteDocument, isUploading, pollStatus } = useDocumentStore()
  const { t } = useLanguage()
  const navigate = useNavigate()

  useEffect(() => {
    fetchDocuments()
  }, [fetchDocuments])

  useEffect(() => {
    const processingDocs = documents.filter(d => d.status === 'pending' || d.status === 'processing')
    if (processingDocs.length === 0) return

    const interval = setInterval(() => {
      processingDocs.forEach(d => pollStatus(d.id))
    }, 3000)

    return () => clearInterval(interval)
  }, [documents, pollStatus])

  const handleFileSelect = async (file: File) => {
    await uploadDocument(file)
  }

  const columns = [
    { key: 'filename' as keyof Document, header: t('documents.filename') },
    { 
      key: 'status' as keyof Document, 
      header: t('documents.status'),
      render: (val: any) => {
        const colors: Record<string, string> = {
          done: 'bg-green-100 text-green-800',
          failed: 'bg-red-100 text-red-800',
          processing: 'bg-blue-100 text-blue-800',
          pending: 'bg-yellow-100 text-yellow-800'
        }
        return (
          <span className={`px-2 py-1 rounded text-xs font-medium ${colors[val] || colors.pending}`}>
            {val}
          </span>
        )
      }
    },
    { 
      key: 'uploaded_at' as keyof Document, 
      header: t('documents.date'),
      render: (val: any) => new Date(val).toLocaleDateString()
    },
    {
      key: 'id' as keyof Document,
      header: t('documents.actions'),
      render: (val: any, row: Document) => (
        <div className="space-x-2 rtl:space-x-reverse" onClick={e => e.stopPropagation()}>
          {row.status === 'done' && (
            <Button size="sm" onClick={() => navigate(`/documents/${val}`)}>{t('documents.view_analysis')}</Button>
          )}
          <Button size="sm" variant="danger" onClick={() => deleteDocument(val as string)}>{t('common.delete')}</Button>
        </div>
      )
    }
  ]

  return (
    <div className="space-y-6">
      <FileUpload onFileSelect={handleFileSelect} isUploading={isUploading} />
      <DataTable 
        data={documents} 
        columns={columns} 
        onRowClick={(row) => {
          if(row.status === 'done') navigate(`/documents/${row.id}`)
        }}
      />
    </div>
  )
}

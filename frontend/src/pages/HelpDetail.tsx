import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { cmsApi } from '../api/cms'
import { HelpPage } from '../types'
import { BlockRenderer } from '../components/cms/BlockRenderer'
import { Skeleton } from '../components/ui/Skeleton'

export default function HelpDetail() {
  const { slug } = useParams<{ slug: string }>()
  const [page, setPage] = useState<HelpPage | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (slug) {
      cmsApi.getHelpPage(slug).then(res => {
        setPage(res.data)
      }).finally(() => setLoading(false))
    }
  }, [slug])

  if (loading) return <Skeleton variant="text" count={10} />
  if (!page) return <div>Article not found</div>

  return (
    <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-lg shadow">
      <Link to="/help" className="text-blue-600 hover:underline mb-4 inline-block">&larr; Back to Help Center</Link>
      <h1 className="text-3xl font-bold mb-6">{page.title}</h1>
      <BlockRenderer blocks={page.body} />
    </div>
  )
}

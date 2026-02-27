import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { cmsApi } from '../api/cms'
import { HelpPage } from '../types'
import { Skeleton } from '../components/ui/Skeleton'

export default function HelpIndex() {
  const [pages, setPages] = useState<HelpPage[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    cmsApi.listHelpPages().then(res => {
      setPages(res.data)
    }).finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="grid grid-cols-1 md:grid-cols-3 gap-6"><Skeleton variant="card" count={6} /></div>

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Help Center</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pages.map(page => (
          <Link key={page.slug} to={`/help/${page.slug}`}>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow hover:shadow-md transition-shadow h-full">
              <h3 className="text-xl font-semibold mb-2">{page.title}</h3>
              {/* Note: Intro might be present on HelpIndex objects if API is tailored that way, otherwise just basic card */}
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

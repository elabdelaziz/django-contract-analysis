import React from 'react'
import { FixedSizeList as List } from 'react-window'

export interface DataTableProps<T> {
  data: T[]
  columns: Array<{
    key: keyof T
    header: string
    render?: (value: T[keyof T], row: T) => React.ReactNode
  }>
  isLoading?: boolean
  onRowClick?: (row: T) => void
}

export function DataTable<T extends { id: string | number }>({
  data,
  columns,
  isLoading,
  onRowClick
}: DataTableProps<T>) {

  if (isLoading) {
    return <div className="text-center py-4">Loading...</div>
  }

  if (!data || data.length === 0) {
    return <div className="text-center py-4 text-gray-500">No data available</div>
  }

  const Row = ({ index, style }: { index: number, style: React.CSSProperties }) => {
    const row = data[index]
    return (
      <div 
        style={style} 
        className="flex items-center border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
        onClick={() => onRowClick?.(row)}
      >
        {columns.map((col, i) => (
          <div key={String(col.key) + i} className="flex-1 px-4 truncate">
            {col.render ? col.render(row[col.key], row) : String(row[col.key])}
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden bg-white dark:bg-gray-900">
      <div className="flex bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 py-3 font-medium text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wider">
        {columns.map((col, i) => (
          <div key={i} className="flex-1 px-4">{col.header}</div>
        ))}
      </div>
      
      {data.length > 50 ? (
        <List
          height={400}
          itemCount={data.length}
          itemSize={56}
          width="100%"
        >
          {Row}
        </List>
      ) : (
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {data.map((row) => (
            <div 
              key={row.id} 
              className="flex items-center py-3 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors"
              onClick={() => onRowClick?.(row)}
            >
              {columns.map((col, i) => (
                <div key={String(col.key) + i} className="flex-1 px-4">
                  {col.render ? col.render(row[col.key], row) : String(row[col.key])}
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

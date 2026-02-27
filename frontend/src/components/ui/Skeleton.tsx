import React from 'react'

export interface SkeletonProps {
  variant?: 'text' | 'card' | 'circle'
  width?: string
  height?: string
  count?: number
  className?: string
}

export const Skeleton: React.FC<SkeletonProps> = ({
  variant = 'text',
  width,
  height,
  count = 1,
  className = ''
}) => {
  const baseClass = "animate-pulse bg-gray-200 dark:bg-gray-700"
  
  const variants = {
    text: "h-4 w-3/4 rounded mb-2",
    card: "h-32 w-full rounded-lg",
    circle: "h-12 w-12 rounded-full"
  }

  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div 
          key={i} 
          className={`${baseClass} ${variants[variant]} ${className}`}
          style={{ width, height }}
        />
      ))}
    </>
  )
}

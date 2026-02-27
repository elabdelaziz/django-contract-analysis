import React from 'react'
import { CMSBlock } from '../../types'

const RichTextBlock: React.FC<{ value: unknown }> = ({ value }) => (
  <div className="prose dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: value as string }} />
)

const CodeBlock: React.FC<{ value: unknown }> = ({ value }) => {
  const { language, code } = value as { language: string, code: string }
  return (
    <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-md overflow-x-auto my-4">
      <code className={`language-${language}`}>{code}</code>
    </pre>
  )
}

const ImageBlock: React.FC<{ value: unknown }> = ({ value }) => (
  <img src={value as string} alt="" className="max-w-full h-auto rounded-lg my-4" />
)

const CalloutBlock: React.FC<{ value: unknown }> = ({ value }) => {
  const { type, text } = value as { type: string, text: string }
  const colors: Record<string, string> = {
    info: 'bg-blue-50 border-blue-400 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
    warning: 'bg-yellow-50 border-yellow-400 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
    danger: 'bg-red-50 border-red-400 text-red-800 dark:bg-red-900/30 dark:text-red-300'
  }
  return (
    <div className={`p-4 my-4 border-l-4 rounded ${colors[type]}`}>
      <div dangerouslySetInnerHTML={{ __html: text }} />
    </div>
  )
}

const blockRegistry: Record<string, React.ComponentType<{ value: unknown }>> = {
  rich_text: RichTextBlock,
  code: CodeBlock,
  image: ImageBlock,
  callout: CalloutBlock,
}

export function BlockRenderer({ blocks }: { blocks: CMSBlock[] }) {
  return (
    <>
      {blocks.map(block => {
        const Component = blockRegistry[block.type]
        return Component
          ? <Component key={block.id} value={block.value} />
          : null
      })}
    </>
  )
}

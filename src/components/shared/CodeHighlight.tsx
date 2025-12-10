import { useSnackbar } from 'notistack'
import React, { useState } from 'react'
import SyntaxHighlighter from 'react-syntax-highlighter'
import { solarizedDark } from 'react-syntax-highlighter/dist/esm/styles/hljs'

const CodeHighlight = ({ children }: { children: React.ReactNode[] }) => {
  const { enqueueSnackbar } = useSnackbar()
  const [tab, setTab] = useState('preview')
  const [preview, code] = React.Children.toArray(children)

  return (
    <div>
      {/* Tab buttons */}
      <div className="flex gap-3 mb-6">
        <button onClick={() => setTab('preview')} className={`px-3 py-1.5 rounded-md text-sm border hover:underline duration-300 border-primary-300 ${tab === 'preview' ? 'bg-primary-300 text-neutral-0' : 'text-primary-300'}`}>
          Preview
        </button>
        <button onClick={() => setTab('code')} className={`px-3 py-1.5 rounded-md text-sm border hover:underline duration-300 border-primary-300 ${tab === 'code' ? 'bg-primary-300 text-neutral-0' : 'text-primary-300'}`}>
          Code
        </button>
      </div>

      {/* Conditional rendering for Preview or Code tabs */}
      {tab === 'preview' ? (
        preview
      ) : (
        <div className="relative">
          <button
            onClick={() => {
              navigator.clipboard.writeText(code.toString())
              enqueueSnackbar('Copied to clipboard', { variant: 'success' })
            }}
            className="absolute top-3 text-sm rounded-lg right-3 px-3 py-1.5 bg-primary-300 text-neutral-0"
          >
            <i className="las la-copy"></i> Copy
          </button>
          <SyntaxHighlighter language="jsx" style={solarizedDark} showLineNumbers customStyle={{ borderRadius: '10px' }}>
            {`${code}`}
          </SyntaxHighlighter>
        </div>
      )}
    </div>
  )
}

export default CodeHighlight

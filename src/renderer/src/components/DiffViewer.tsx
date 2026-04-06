import { useState, useEffect, useCallback, memo } from 'react'
import { parseDiff, FileData, Diff, Hunk } from 'react-diff-view'

interface DiffViewerProps {
  file?: string | null
  projectSelect?: string
}

function DiffViewer({ file, projectSelect }: DiffViewerProps): React.JSX.Element {
  const [loading, setLoading] = useState(false)
  const [files, setFiles] = useState<FileData[]>([])
  const [error, setError] = useState<string | null>(null)
  const handleDiff = useCallback(async () => {
    if (!file || !projectSelect) return
    setLoading(true)
    setError(null)
    setFiles([])
    try {
      const response = await window.api.getFileDiff(projectSelect, file)
      const rawDiff = response.data?.diff
      if (rawDiff) {
        setFiles(parseDiff(rawDiff))
      }
    } catch (err) {
      console.error(err)
      setError('Erro ao carregar o diff. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }, [file, projectSelect])

  useEffect(() => {
    handleDiff()
  }, [handleDiff])

  if (loading && !files) {
    return (
      <div className="flex items-center justify-center h-full min-h-32">
        <div className="text-gray-400 text-sm animate-pulse">Carregando diff...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-full min-h-32">
        <div className="flex flex-col items-center gap-2">
          <div className="text-red-400 text-sm">{error}</div>
          <button
            onClick={handleDiff}
            className="text-xs text-gray-400 hover:text-gray-200 underline"
          >
            Tentar novamente
          </button>
        </div>
      </div>
    )
  }

  if (!files) {
    return (
      <div className="flex items-center justify-center h-full min-h-32">
        <div className="text-gray-500 text-sm">Selecione um arquivo para ver o diff</div>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col w-[159vh]">
      {file && (
        <div className="px-4 py-2 border-b border-gray-700 bg-gray-800">
          <h3 className="ml-2 text-md font-semibold text-white truncate">{file}</h3>
        </div>
      )}
      <div className="flex-1 overflow-auto p-4 font-mono text-md text-black">
        {files &&
          files.map(({ oldRevision, newRevision, type, hunks }) => (
            <Diff
              key={`${oldRevision}-${newRevision}`}
              viewType="unified"
              diffType={type}
              hunks={hunks}
            >
              {(hunks) => hunks.map((hunk) => <Hunk key={hunk.content} hunk={hunk} />)}
            </Diff>
          ))}
      </div>
    </div>
  )
}

export default memo(DiffViewer)

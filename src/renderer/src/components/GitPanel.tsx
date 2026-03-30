import { useState, useEffect, useCallback } from 'react'
import { useGit } from '../hooks/useGit'
import FileList from './FileList'
import DiffViewer from './DiffViewer'
import ButtonSelectProject from './buttons/ButtonSelectProject'
import { FileStatus } from '@renderer/types'
import ButtonDeleteProject from './buttons/ButtonDeleteProject'

function GitPanel(): React.JSX.Element {
  const [projectSelect, setProjectSelect] = useState<string>('')
  const [selectedFile, setSelectedFile] = useState<string | null>(null)
  const [files, setFiles] = useState<FileStatus[] | undefined>()
  const { projectState, clearError, fetchProjectStatus } = useGit()
  const handleSelectFile = useCallback((filePath: string): void => {
    setSelectedFile(filePath)
  }, [])

  useEffect(() => {
    if (!projectSelect) return

    const loadStatus = async (): Promise<void> => {
      await fetchProjectStatus(projectSelect, setFiles)
    }

    loadStatus()
  }, [fetchProjectStatus, projectSelect])

  if (!projectSelect || projectState.error) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-900">
        {projectState.error && (
          <div className="px-4 py-2 bg-red-900/30 border-b border-red-800 flex items-center justify-between">
            <span className="text-red-300 text-sm">{projectState.error}</span>
            <button
              type="button"
              onClick={() => {
                clearError()
                setProjectSelect('')
              }}
              className="text-red-400 hover:text-red-300 text-sm"
            >
              ✕
            </button>
          </div>
        )}
        <ButtonSelectProject projectSelect={projectSelect} selectFolderGit={setProjectSelect} />
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col bg-gray-900 text-gray-100">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700 bg-gray-800">
        <h1 className="text-lg font-semibold">Git Status</h1>
        <ButtonDeleteProject handleExit={() => setProjectSelect('')} />
      </div>

      {projectState.error && (
        <div className="px-4 py-2 bg-red-900/30 border-b border-red-800 flex items-center justify-between">
          <span className="text-red-300 text-sm">{projectState.error}</span>
          <button
            type="button"
            onClick={clearError}
            className="text-red-400 hover:text-red-300 text-sm"
          >
            ✕
          </button>
        </div>
      )}

      <div className="flex-1 flex overflow-hidden">
        <div className="w-80 border-r border-gray-700 flex flex-col">
          <div className="px-4 py-2 border-b border-gray-700 bg-gray-800">
            <h2 className="text-sm font-medium text-gray-400">Arquivos ({files?.length ?? 0})</h2>
          </div>
          <div className="flex-1 overflow-auto p-2">
            <FileList
              files={files}
              selectedFile={selectedFile}
              onSelectFile={handleSelectFile}
              loading={projectState.loading}
            />
          </div>
        </div>

        <div className="flex-1 flex flex-col">
          <DiffViewer file={selectedFile} projectSelect={projectSelect} />
        </div>
      </div>
    </div>
  )
}

export default GitPanel

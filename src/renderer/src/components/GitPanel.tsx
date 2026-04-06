import { useState, useEffect, useCallback } from 'react'
import { useGit } from '../hooks/useGit'
import FileList from './FileList'
import DiffViewer from './DiffViewer'
import ButtonSelectProject from './buttons/ButtonSelectProject'
import { FileStatus } from '@renderer/types'
import ButtonDeleteProject from './buttons/ButtonDeleteProject'
import { Toaster, toast } from 'sonner'
import { checkGitStatus } from '@renderer/hooks/checkGitHook'
import { Loader2 } from 'lucide-react'
import DialogGitInit from './DialogGit'
import { checkFilesLoop } from '@renderer/hooks/checkFilesloop'

type ViewState = 'loading' | 'ready' | null

function GitPanel(): React.JSX.Element {
  const [projectSelect, setProjectSelect] = useState<string>('')
  const [selectedFile, setSelectedFile] = useState<string | null>(null)
  const [files, setFiles] = useState<FileStatus[] | undefined>()
  const [viewState, setViewState] = useState<ViewState>(null)
  const { error, clearError, fetchProjectStatus } = useGit()
  const [isGitRepo, setIsGitRepo] = useState<boolean>()
  const [showDialogInit, setShowDialogInit] = useState<boolean>()

  const handleSelectFile = useCallback((filePath: string): void => {
    setSelectedFile(filePath)
  }, [])

  const handleSelectProject = useCallback(
    (path: string): void => {
      clearError()
      setProjectSelect(path)
    },
    [clearError]
  )

  const handleExit = useCallback((): void => {
    setProjectSelect('')
    setSelectedFile(null)
    setFiles(undefined)
    setIsGitRepo(false)
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    const loadFiles = async (): Promise<void> => {
      setViewState('loading')
      checkFilesLoop(projectSelect, setFiles, fetchProjectStatus, controller.signal, true)
      setViewState('ready')
    }
    if (isGitRepo && projectSelect !== '') {
      loadFiles()
    }

    return () => controller.abort()
  }, [fetchProjectStatus, isGitRepo, projectSelect])

  useEffect(() => {
    if (!projectSelect) return
    const loadStatus = async (): Promise<void> => {
      setViewState('loading')
      const response = await checkGitStatus(projectSelect)
      if (response.data) {
        setIsGitRepo(response.data)
      } else {
        setShowDialogInit(true)
      }
      setViewState('ready')
    }
    loadStatus()
  }, [projectSelect])

  useEffect(() => {
    if (!error) return

    toast.error('Erro ao selecionar projeto', {
      description: error,
      duration: 5000
    })

    clearError()
  }, [clearError, error, isGitRepo])

  if (viewState === 'loading') {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-gray-900">
        <Toaster position="top-right" richColors />
        <div className="flex flex-col items-center gap-3 text-gray-400">
          <Loader2 size={25} className="animate-spin text-blue-400" />
          <span className="text-sm">Carregando projeto...</span>
        </div>
      </div>
    )
  }

  if (files) {
    return (
      <div className="h-full flex flex-col bg-gray-900 text-gray-100">
        <Toaster position="top-right" richColors />
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700 bg-gray-800">
          <h1 className="text-lg font-semibold">Git Status</h1>
          <ButtonDeleteProject handleExit={handleExit} />
        </div>
        <div className="flex-1 flex overflow-hidden">
          <div className="w-80 border-r border-gray-700 flex flex-col">
            <div className="px-4 py-2 border-b border-gray-700 bg-gray-800">
              <h2 className="text-sm font-medium text-gray-400">Arquivos ({files?.length ?? 0})</h2>
            </div>
            <div className="flex-1 overflow-auto p-2">
              <FileList files={files} selectedFile={selectedFile} onSelectFile={handleSelectFile} />
            </div>
          </div>
          <div className="flex-1 flex flex-col">
            <DiffViewer file={selectedFile} projectSelect={projectSelect} />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col items-center justify-center bg-gray-900">
      <Toaster position="top-right" richColors />
      <ButtonSelectProject projectSelect={projectSelect} selectFolderGit={handleSelectProject} />
      {showDialogInit && (
        <DialogGitInit
          folderPath={projectSelect}
          onClose={() => {
            setShowDialogInit(false)
            setProjectSelect('')
          }}
          onSuccess={(folderPath) => {
            setIsGitRepo(true)
            setProjectSelect(folderPath)
          }}
        />
      )}
    </div>
  )
}

export default GitPanel

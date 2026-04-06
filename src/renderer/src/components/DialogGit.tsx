import { useState } from 'react'
import { Loader2, GitBranch, FolderOpen, TriangleAlert, X, Check } from 'lucide-react'
import { toast } from 'sonner'

const DialogGitInit = ({
  folderPath,
  onClose,
  onSuccess
}: {
  folderPath: string
  onClose: () => void
  onSuccess: (folderPath: string) => void
}): React.JSX.Element => {
  const [isLoading, setIsLoading] = useState(false)

  const handleGitInit = async (): Promise<void> => {
    setIsLoading(true)
    try {
      await window.api.gitInit(folderPath)
      toast.success('Repositório inicializado', {
        description: `git init executado em ${folderPath}`,
        duration: 4000
      })
      onClose()
      onSuccess(folderPath)
    } catch (error) {
      toast.error('Erro ao inicializar repositório', {
        description: String(error),
        duration: 5000
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-gray-800 border border-gray-700 rounded-xl w-160   overflow-hidden shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-700 bg-gray-900">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-linear-to-br from-blue-500 to-blue-700 flex items-center justify-center">
              <GitBranch size={25} className="text-white" />
            </div>
            <div>
              <h2 className="text-md font-semibold text-gray-100">Inicializar Repositório</h2>
              <span className="text-xs text-gray-300 font-mono">git init</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 flex items-center justify-center rounded-md text-gray-500 hover:text-gray-300 hover:bg-gray-700 transition-colors"
          >
            <X size={15} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5">
          {/* Path */}
          <div className="flex items-center gap-2 bg-gray-900 border border-gray-700 rounded-lg px-3 py-2.5 mb-4">
            <FolderOpen size={13} className="text-gray-500 shrink-0" />
            <span className="text-md text-gray-400 font-mono break-all">{folderPath}</span>
          </div>

          {/* Warning */}
          <div className="flex flex-col gap-3 bg-yellow-500/5 border border-yellow-500/20 rounded-lg px-3.5 py-3">
            <TriangleAlert size={20} className="text-yellow-500 shrink-0 mt-0.5" />
            <span className="text-yellow-400 font-medium">
              Um diretório <code className="font-mono">.git</code> será gerado
            </span>
            <span className="text-red-500 font-medium">
              * essa ação não pode ser desfeita facilmente.
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-2 px-5 py-3.5 border-t border-gray-700 bg-gray-900">
          <button
            onClick={onClose}
            disabled={isLoading}
            className="px-4 py-1.5 rounded-lg text-sm text-gray-400 bg-gray-700 hover:bg-gray-600 hover:text-gray-200 transition-colors disabled:opacity-50"
          >
            Cancelar
          </button>
          <button
            onClick={handleGitInit}
            disabled={isLoading}
            className="flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm text-white bg-blue-600 hover:bg-blue-500 transition-colors disabled:opacity-60"
          >
            {isLoading ? <Loader2 size={13} className="animate-spin" /> : <Check size={13} />}
            {isLoading ? 'Inicializando...' : 'Inicializar'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default DialogGitInit

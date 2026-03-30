import { memo } from 'react'
import type { FileStatus } from '../types'
import FileStatusItem from './FileStatusItem'

interface FileListProps {
  files: FileStatus[] | undefined
  selectedFile: string | null
  onSelectFile: (filePath: string) => void
  loading?: boolean
}

function FileList({
  files,
  selectedFile,
  onSelectFile,
  loading
}: FileListProps): React.JSX.Element {
  if (loading) {
    return (
      <div className="flex items-center justify-center h-32">
        <div className="text-gray-400 text-sm">Carregando arquivos...</div>
      </div>
    )
  }

  if (!files?.length) {
    return (
      <div className="flex items-center justify-center h-32">
        <div className="text-gray-500 text-sm">Nenhum arquivo modificado</div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-1">
      {files &&
        files.map((file) => (
          <FileStatusItem
            key={file.path}
            file={file}
            isSelected={selectedFile === file.path}
            onSelectFile={onSelectFile}
          />
        ))}
    </div>
  )
}

export default memo(FileList)

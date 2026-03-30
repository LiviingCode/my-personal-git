import { memo, useCallback } from 'react'
import type { FileStatus } from '../types'

interface FileStatusItemProps {
  file: FileStatus
  isSelected: boolean
  onSelectFile: (filePath: string) => void
}

function FileStatusItem({
  file,
  isSelected,
  onSelectFile
}: FileStatusItemProps): React.JSX.Element {
  const handleClick = useCallback(() => {
    onSelectFile(file.path)
  }, [file.path, onSelectFile])

  const getStatusColor = (): string => {
    if (file.isNew) return 'text-green-400'
    if (file.index === 'M' || file.workingDir === 'M') return 'text-yellow-400'
    if (file.index === 'D' || file.workingDir === 'D') return 'text-red-400'
    return 'text-gray-300'
  }

  const getStatusBadge = (): string => {
    if (file.isNew) return 'A'
    if (file.index === 'M' || file.workingDir === 'M') return 'M'
    if (file.index === 'D' || file.workingDir === 'D') return 'D'
    return file.index || file.workingDir || '?'
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`min-w-full text-left px-3 py-2 rounded-md transition-colors flex items-center gap-2 ${
        isSelected ? 'bg-gray-600' : 'hover:bg-gray-800'
      }`}
    >
      <span className={`text-xs font-mono ${getStatusColor()}`}>{getStatusBadge()}</span>
      <span className="truncate text-sm text-gray-200 flex-1">{file.path}</span>
    </button>
  )
}

export default memo(FileStatusItem)

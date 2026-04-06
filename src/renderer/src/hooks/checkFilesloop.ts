import { FileStatus } from '@renderer/types'

export const checkFilesLoop = (
  folderPath: string,
  setFiles: (files: FileStatus[]) => void,
  fetchGit: (projectPath: string, setFiles: (files: FileStatus[]) => void) => Promise<void>,
  signal: AbortSignal,
  isFirst: boolean = false
): void => {
  if (signal.aborted) return

  const delay = isFirst ? 100 : 5000

  const timeoutId = setTimeout(async () => {
    if (signal.aborted) return
    await fetchGit(folderPath, setFiles)
    checkFilesLoop(folderPath, setFiles, fetchGit, signal, false)
  }, delay)

  signal.addEventListener('abort', () => clearTimeout(timeoutId))
}

import { FileStatus } from '@renderer/types'
import { useState, useCallback } from 'react'

interface UseGitReturn {
  error: string | undefined
  fetchProjectStatus: (
    projectPath: string,
    setFiles: (files: FileStatus[]) => void
  ) => Promise<void>
  clearError: () => void
}

export function useGit(): UseGitReturn {
  const [error, setError] = useState<string>()

  const fetchProjectStatus = useCallback(
    async (folderValue: string, setFiles: (files: FileStatus[]) => void): Promise<void> => {
      const response = await window.api.getProjectStatus(folderValue)

      console.log('response recebido', response)

      if (response.data) {
        console.log('data existe', response.data)
        setFiles(response.data.files)
      } else {
        console.log('erro', response.error)
        setError(response.error)
      }
    },
    []
  )

  const clearError = useCallback((): void => {
    setError(undefined)
  }, [])

  return {
    error,
    fetchProjectStatus,
    clearError
  }
}

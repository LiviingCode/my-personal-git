import { FileStatus } from '@renderer/types'
import { useState, useCallback } from 'react'
interface GitState {
  loading: boolean
  error: string | null
}

interface UseGitReturn {
  projectState: GitState
  fetchProjectStatus: (
    projectPath: string,
    setFiles: (files: FileStatus[]) => void
  ) => Promise<void>
  clearError: () => void
}

const INITIAL_STATE: GitState = {
  loading: false,
  error: null
}

export function useGit(): UseGitReturn {
  const [state, setState] = useState<GitState>(INITIAL_STATE)

  const updateState = useCallback((partial: Partial<GitState>): void => {
    setState((prev) => ({ ...prev, ...partial }))
  }, [])

  const fetchProjectStatus = useCallback(
    async (folderValue: string, setFiles: (files: FileStatus[]) => void): Promise<void> => {
      const response = await window.api.getProjectStatus(folderValue)

      console.log('response recebido', response)

      if (response.data) {
        console.log('data existe', response.data)
        setFiles(response.data.files)
      } else {
        console.log('erro', response.error)
        setState((prev) => ({ ...prev, error: response.error! }))
      }
    },
    []
  )

  const clearError = useCallback((): void => {
    updateState({ error: null })
  }, [updateState])

  return {
    projectState: state,
    fetchProjectStatus,
    clearError
  }
}

import { ElectronAPI } from '@electron-toolkit/preload'
import type { ProjectStatusResponse, FileDiffResponse, ApiResult } from '../shared/types'

declare global {
  interface Window {
    electron: ElectronAPI
    api: {
      selectFolder: () => Promise<string>
      getProjectStatus: (projectPath: string) => Promise<ApiResult<ProjectStatusResponse>>
      getFileDiff: (projectPath: string, filePath: string) => Promise<ApiResult<FileDiffResponse>>
      getStatusGit: (projectPath: string) => Promise<ApiResult<boolean>>
      gitInit: (projectPath: string) => Promise<ApiResult<boolean>>
    }
  }
}

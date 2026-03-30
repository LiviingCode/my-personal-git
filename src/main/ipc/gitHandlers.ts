import { ipcMain } from 'electron'
import { GitService } from '../services/GitService.js'
import type { ProjectStatusResponse, FileDiffResponse, ApiResult } from '../../shared/types.js'

const gitService = new GitService()

export function registerGitHandlers(): void {
  ipcMain.handle(
    'getProjectStatus',
    async (_event, projectPath: string): Promise<ApiResult<ProjectStatusResponse>> => {
      try {
        return {
          data: {
            project: projectPath,
            files: await gitService.getFilesStatus(projectPath)
          }
        }
      } catch (err) {
        return { error: err instanceof Error ? err.message : 'Erro ao buscar status do projeto' }
      }
    }
  )

  ipcMain.handle(
    'getFileDiff',
    async (_event, projectPath: string, filePath: string): Promise<ApiResult<FileDiffResponse>> => {
      try {
        return {
          data: {
            project: projectPath,
            file: filePath,
            diff: await gitService.getFileDiff(projectPath, filePath)
          }
        }
      } catch (err) {
        return { error: err instanceof Error ? err.message : 'Erro ao buscar diff do arquivo' }
      }
    }
  )
}

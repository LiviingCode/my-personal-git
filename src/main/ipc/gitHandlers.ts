import { ipcMain } from 'electron'
import { GitService } from '../services/GitService.js'
import type { ProjectStatusResponse, FileDiffResponse, ApiResult } from '../../shared/types.js'

const gitService = new GitService()

export function registerGitHandlers(): void {
  ipcMain.handle(
    'checkGitStatus',
    async (_event, projectPath: string): Promise<ApiResult<boolean>> => {
      try {
        const statusGit = await gitService.isGitRepository(projectPath)
        return {
          data: statusGit,
          error: ''
        }
      } catch (err) {
        return { error: err instanceof Error ? err.message : 'Erro ao buscar status do projeto' }
      }
    }
  )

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

  ipcMain.handle('gitInit', async (_event, projectPath: string): Promise<ApiResult<boolean>> => {
    try {
      const response = await gitService.getGitInit(projectPath)
      return {
        data: response.success
      }
    } catch (err) {
      return { error: err instanceof Error ? err.message : 'Erro Ao iniciar Projeto Git' }
    }
  })
}

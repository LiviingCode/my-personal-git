import { ApiResult } from 'src/shared/types'

export const checkGitStatus = async (projectPath: string): Promise<ApiResult<boolean>> => {
  return await window.api.getStatusGit(projectPath)
}

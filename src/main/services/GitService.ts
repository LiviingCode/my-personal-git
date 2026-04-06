import { simpleGit, type SimpleGit, type StatusResult } from 'simple-git'
import os from 'os'
import path from 'path'
import type { FileStatus } from '../../shared/types'

const USER_HOME = os.homedir()

export class GitService {
  private EMPTY_TREE_HASH = '4b825dc642cb6eb9a060e54bf8d69288fbee4904'

  private validatePath(projectPath: string): string {
    const safePath = path.resolve(projectPath)

    if (!safePath.startsWith(USER_HOME)) {
      throw new Error(`Acesso negado: O diretório deve estar dentro de ${USER_HOME}`)
    }

    return safePath
  }

  private async getGitInstance(projectPath: string): Promise<SimpleGit> {
    const safePath = this.validatePath(projectPath)
    const git = simpleGit(safePath)

    const isRepo = await git.checkIsRepo()
    if (!isRepo) {
      throw new Error('Não é um repositório Git válido.')
    }

    return git
  }

  async isGitRepository(projectPath: string): Promise<boolean> {
    const safePath = this.validatePath(projectPath)
    const git = simpleGit(safePath)

    const isRepo = await git.checkIsRepo()
    if (!isRepo) {
      return false
    }

    return true
  }

  async getProjectDiff(projectPath: string): Promise<string> {
    const safePath = this.validatePath(projectPath)
    const git = await this.getGitInstance(safePath)
    try {
      return await git.diff(['HEAD'])
    } catch (err) {
      console.log(err)
      return 'Nenhuma alteração detectada. Certifique-se de que há arquivos na pasta.'
    }
  }

  async getFileDiff(projectPath: string, filePath: string): Promise<string> {
    const safePath = this.validatePath(projectPath)
    const git = await this.getGitInstance(safePath)
    try {
      return await git.diff(['HEAD', '--', filePath])
    } catch {
      try {
        const diff = await git.diff([this.EMPTY_TREE_HASH, '--', filePath])

        if (diff) return diff

        return await git.diff(['--no-index', '/dev/null', filePath])
      } catch {
        return 'Não foi possível gerar o diff para este arquivo.'
      }
    }
  }

  async getFilesStatus(projectPath: string): Promise<FileStatus[]> {
    const safePath = this.validatePath(projectPath)
    const git = await this.getGitInstance(safePath)
    const status = await git.status()

    return status.files.map((file) => ({
      path: file.path,
      index: file.index,
      workingDir: file.working_dir,
      isNew: file.index === '?' || file.working_dir === '?'
    }))
  }

  async getProjectStatus(projectPath: string): Promise<StatusResult> {
    const safePath = this.validatePath(projectPath)
    const git = await this.getGitInstance(safePath)
    return await git.status()
  }

  async getGitInit(projectPath: string): Promise<{ success: boolean; error?: string }> {
    try {
      const git = simpleGit(projectPath)
      await git.init()
      return { success: true }
    } catch (error) {
      return { success: false, error: String(error) }
    }
  }
}

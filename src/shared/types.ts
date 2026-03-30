export interface FileStatus {
  path: string
  index: string
  workingDir: string
  isNew: boolean
}

export interface ProjectStatusResponse {
  project: string
  files: FileStatus[]
}

export interface FileDiffResponse {
  project: string
  file: string
  diff: string
}

export interface ApiResult<T> {
  data?: T
  error?: string
}

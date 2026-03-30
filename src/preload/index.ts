import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'
import type { ProjectStatusResponse, FileDiffResponse, ApiResult } from '../shared/types'

const api = {
  selectFolder: (): Promise<string | null> => ipcRenderer.invoke('select-folder'),
  getProjectStatus: (projectPath: string): Promise<ApiResult<ProjectStatusResponse>> =>
    ipcRenderer.invoke('getProjectStatus', projectPath),
  getFileDiff: (projectPath: string, filePath: string): Promise<ApiResult<FileDiffResponse>> =>
    ipcRenderer.invoke('getFileDiff', projectPath, filePath)
}

if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI
  // @ts-ignore (define in dts)
  window.api = api
}

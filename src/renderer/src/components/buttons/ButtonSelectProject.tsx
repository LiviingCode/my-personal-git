import React from 'react'

const ButtonSelectProject = ({
  projectSelect,
  selectFolderGit
}: {
  projectSelect: string
  selectFolderGit: (folder: string) => void
}): React.ReactElement => {
  const handleClick = async (): Promise<void | undefined> => {
    const folderPath = await window.api.selectFolder()
    if (!folderPath) return

    selectFolderGit(folderPath)
  }

  return (
    <div
      onClick={handleClick}
      className="flex items-center gap-2 px-3 py-2 w-[70vh] rounded-md border border-gray-300 bg-white cursor-pointer hover:bg-gray-50 transition-colors"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-4 h-4 text-gray-500 shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />
      </svg>

      <span className={`text-sm truncate ${projectSelect ? 'text-gray-800' : 'text-gray-400'}`}>
        {projectSelect || 'Selecione uma pasta...'}
      </span>
    </div>
  )
}

export default React.memo(ButtonSelectProject)

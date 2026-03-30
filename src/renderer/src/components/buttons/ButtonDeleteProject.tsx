import React from 'react'

const ButtonSelectProject = ({ handleExit }: { handleExit: () => void }): React.ReactElement => {
  return (
    <button
      type="button"
      onClick={handleExit}
      className="px-3 py-1.5 text-sm text-gray-400 hover:text-red-400 bg-gray-800 hover:bg-red-900/20 border border-gray-700 hover:border-red-800 rounded-md transition-colors"
    >
      Sair do Projeto
    </button>
  )
}

export default React.memo(ButtonSelectProject)

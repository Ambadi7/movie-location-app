import { useState } from 'react'

function SceneForm({ onAddScene }) {
  const [sceneNumber, setSceneNumber] = useState('')
  const [sceneDescription, setSceneDescription] = useState('')
  const [sceneTime, setSceneTime] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    const trimmedNumber = sceneNumber.trim()
    const trimmedDescription = sceneDescription.trim()

    if (!trimmedNumber || !trimmedDescription || !sceneTime) {
      setError('Please enter scene number, description, and scene time.')
      return
    }

    onAddScene({
      id: Date.now().toString() + Math.random().toString(36).slice(2, 6),
      sceneNumber: trimmedNumber,
      sceneDescription: trimmedDescription,
      sceneTime,
    })

    setSceneNumber('')
    setSceneDescription('')
    setSceneTime('')
    setError('')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <label
            htmlFor="scene-number"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Scene Number
          </label>
          <input
            id="scene-number"
            type="text"
            value={sceneNumber}
            onChange={(event) => {
              setSceneNumber(event.target.value)
              if (error) setError('')
            }}
            placeholder="e.g. 1A"
            className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="scene-time"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Scene Time
          </label>
          <input
            id="scene-time"
            type="time"
            value={sceneTime}
            onChange={(event) => {
              setSceneTime(event.target.value)
              if (error) setError('')
            }}
            className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="scene-description"
          className="mb-1 block text-sm font-medium text-slate-700"
        >
          Scene Description
        </label>
        <input
          id="scene-description"
          type="text"
          value={sceneDescription}
          onChange={(event) => {
            setSceneDescription(event.target.value)
            if (error) setError('')
          }}
          placeholder="e.g. INT. COFFEE SHOP - DAY"
          className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
        />
      </div>

      {error && (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="cursor-pointer rounded bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 focus:outline-none"
      >
        Add Scene
      </button>
    </form>
  )
}

export default SceneForm

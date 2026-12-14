import { useState } from 'react'

function CastForm({ onAddCast }) {
  const [castName, setCastName] = useState('')
  const [characterName, setCharacterName] = useState('')
  const [callTime, setCallTime] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    const trimmedCastName = castName.trim()
    const trimmedCharacterName = characterName.trim()

    if (!trimmedCastName || !trimmedCharacterName || !callTime) {
      setError('Please enter cast name, character name, and call time.')
      return
    }

    onAddCast({
      id: Date.now().toString() + Math.random().toString(36).slice(2, 6),
      castName: trimmedCastName,
      characterName: trimmedCharacterName,
      callTime,
    })

    setCastName('')
    setCharacterName('')
    setCallTime('')
    setError('')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label
            htmlFor="cast-name"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Cast Name
          </label>
          <input
            id="cast-name"
            type="text"
            value={castName}
            onChange={(event) => {
              setCastName(event.target.value)
              if (error) setError('')
            }}
            placeholder="e.g. Maya Lin"
            className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="character-name"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Character Name
          </label>
          <input
            id="character-name"
            type="text"
            value={characterName}
            onChange={(event) => {
              setCharacterName(event.target.value)
              if (error) setError('')
            }}
            placeholder="e.g. Detective Vance"
            className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="cast-call-time"
          className="mb-1 block text-sm font-medium text-slate-700"
        >
          Call Time
        </label>
        <input
          id="cast-call-time"
          type="time"
          value={callTime}
          onChange={(event) => {
            setCallTime(event.target.value)
            if (error) setError('')
          }}
          className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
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
        Add Cast Member
      </button>
    </form>
  )
}

export default CastForm

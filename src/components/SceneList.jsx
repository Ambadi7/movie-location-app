function formatTime(timeString) {
  if (!timeString) return '—'
  const [hoursText, minutesText] = timeString.split(':')
  const hours = Number(hoursText)
  const minutes = Number(minutesText)
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return timeString

  const period = hours >= 12 ? 'PM' : 'AM'
  const displayHour = hours % 12 || 12
  return `${displayHour}:${String(minutes).padStart(2, '0')} ${period}`
}

function SceneList({ scenes, onDeleteScene }) {
  if (scenes.length === 0) {
    return (
      <p className="rounded border border-dashed border-slate-200 bg-slate-50 px-3 py-4 text-center text-sm text-slate-500">
        No scenes added yet.
      </p>
    )
  }

  return (
    <ul className="divide-y divide-slate-200 rounded border border-slate-200 bg-white">
      {scenes.map((scene) => (
        <li
          key={scene.id}
          className="flex items-start justify-between gap-3 px-3 py-2.5"
        >
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-blue-700">
                {formatTime(scene.sceneTime)}
              </span>
              <span className="text-sm font-semibold text-slate-900">
                Scene {scene.sceneNumber}
              </span>
            </div>
            <p className="mt-0.5 break-words text-sm text-slate-600">
              {scene.sceneDescription}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onDeleteScene(scene.id)}
            className="shrink-0 cursor-pointer rounded border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:border-red-200 hover:bg-red-50 hover:text-red-700"
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  )
}

export default SceneList

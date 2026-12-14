function formatDate(dateString) {
  if (!dateString) return 'Not set'
  const parts = dateString.split('-')
  if (parts.length !== 3) return dateString

  const year = Number(parts[0])
  const month = Number(parts[1])
  const day = Number(parts[2])
  const date = new Date(year, month - 1, day)

  if (Number.isNaN(date.getTime())) return dateString

  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function formatTime(timeString) {
  if (!timeString) return 'Not set'
  const [hoursText, minutesText] = timeString.split(':')
  const hours = Number(hoursText)
  const minutes = Number(minutesText)
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return timeString

  const period = hours >= 12 ? 'PM' : 'AM'
  const displayHour = hours % 12 || 12
  return `${displayHour}:${String(minutes).padStart(2, '0')} ${period}`
}

function CallSheet({ shootDetails, scenes, cast }) {
  function handlePrint() {
    window.print()
  }

  return (
    <section
      id="call-sheet-section"
      className="rounded-md border border-slate-200 bg-white p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Production Call Sheet
          </p>
          <h2 className="mt-0.5 text-lg font-semibold text-slate-900">
            Daily Shoot Schedule
          </h2>
        </div>

        <button
          type="button"
          onClick={handlePrint}
          className="no-print cursor-pointer rounded border border-slate-300 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none"
        >
          Print Call Sheet
        </button>
      </div>

      {/* Shoot Summary */}
      <div className="mt-4 grid grid-cols-1 gap-3 rounded border border-slate-200 bg-slate-50 p-4 sm:grid-cols-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Shoot Date
          </p>
          <p className="mt-1 text-sm font-semibold text-slate-900">
            {formatDate(shootDetails.shootDate)}
          </p>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Shoot Location
          </p>
          <p className="mt-1 break-words text-sm font-semibold text-slate-900">
            {shootDetails.shootLocation || 'Not set'}
          </p>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            General Call Time
          </p>
          <p className="mt-1 text-sm font-semibold text-slate-900">
            {formatTime(shootDetails.generalCallTime)}
          </p>
        </div>
      </div>

      {/* Scenes Schedule */}
      <div className="mt-6">
        <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-700">
          Scenes ({scenes.length})
        </h3>

        {scenes.length === 0 ? (
          <p className="rounded border border-dashed border-slate-200 px-3 py-4 text-center text-sm text-slate-500">
            No scenes scheduled yet.
          </p>
        ) : (
          <>
            <div className="hidden overflow-x-auto rounded border border-slate-200 sm:block print:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-600">
                    <th className="w-28 px-3 py-2">Time</th>
                    <th className="w-28 px-3 py-2">Scene</th>
                    <th className="px-3 py-2">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {scenes.map((scene) => (
                    <tr key={scene.id}>
                      <td className="px-3 py-2.5 font-medium text-slate-900">
                        {formatTime(scene.sceneTime)}
                      </td>
                      <td className="px-3 py-2.5 font-semibold text-slate-900">
                        {scene.sceneNumber}
                      </td>
                      <td className="px-3 py-2.5 text-slate-700">
                        {scene.sceneDescription}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <ul className="divide-y divide-slate-200 rounded border border-slate-200 sm:hidden print:hidden">
              {scenes.map((scene) => (
                <li key={scene.id} className="px-3 py-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-900">
                      Scene {scene.sceneNumber}
                    </span>
                    <span className="text-xs font-semibold text-blue-700">
                      {formatTime(scene.sceneTime)}
                    </span>
                  </div>
                  <p className="mt-1 break-words text-sm text-slate-600">
                    {scene.sceneDescription}
                  </p>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      {/* Cast Call Times */}
      <div className="mt-6">
        <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-700">
          Cast ({cast.length})
        </h3>

        {cast.length === 0 ? (
          <p className="rounded border border-dashed border-slate-200 px-3 py-4 text-center text-sm text-slate-500">
            No cast members scheduled yet.
          </p>
        ) : (
          <>
            <div className="hidden overflow-x-auto rounded border border-slate-200 sm:block print:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-600">
                    <th className="w-28 px-3 py-2">Call Time</th>
                    <th className="px-3 py-2">Cast Member</th>
                    <th className="px-3 py-2">Character</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {cast.map((member) => (
                    <tr key={member.id}>
                      <td className="px-3 py-2.5 font-medium text-slate-900">
                        {formatTime(member.callTime)}
                      </td>
                      <td className="px-3 py-2.5 font-semibold text-slate-900">
                        {member.castName}
                      </td>
                      <td className="px-3 py-2.5 text-slate-700">
                        {member.characterName}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <ul className="divide-y divide-slate-200 rounded border border-slate-200 sm:hidden print:hidden">
              {cast.map((member) => (
                <li key={member.id} className="px-3 py-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-900">
                      {member.castName}
                    </span>
                    <span className="text-xs font-semibold text-blue-700">
                      {formatTime(member.callTime)}
                    </span>
                  </div>
                  <p className="mt-1 break-words text-sm text-slate-600">
                    Character: {member.characterName}
                  </p>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  )
}

export default CallSheet

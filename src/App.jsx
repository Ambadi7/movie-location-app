import { useEffect, useState } from 'react'
import ShootDetails from './components/ShootDetails'
import SceneForm from './components/SceneForm'
import SceneList from './components/SceneList'
import CastForm from './components/CastForm'
import CastList from './components/CastList'
import CallSheet from './components/CallSheet'

const STORAGE_KEY = 'tiny-call-sheet-data'

const EMPTY_SHOOT_DETAILS = {
  shootDate: '',
  shootLocation: '',
  generalCallTime: '',
}

function loadCallSheetData() {
  try {
    const rawData = localStorage.getItem(STORAGE_KEY)
    if (!rawData) {
      return {
        shootDetails: EMPTY_SHOOT_DETAILS,
        scenes: [],
        cast: [],
      }
    }

    const parsed = JSON.parse(rawData)
    return {
      shootDetails: {
        shootDate: parsed?.shootDetails?.shootDate || '',
        shootLocation: parsed?.shootDetails?.shootLocation || '',
        generalCallTime: parsed?.shootDetails?.generalCallTime || '',
      },
      scenes: Array.isArray(parsed?.scenes) ? parsed.scenes : [],
      cast: Array.isArray(parsed?.cast) ? parsed.cast : [],
    }
  } catch {
    return {
      shootDetails: EMPTY_SHOOT_DETAILS,
      scenes: [],
      cast: [],
    }
  }
}

function saveCallSheetData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

function timeToMinutes(timeString) {
  if (!timeString) return Number.MAX_SAFE_INTEGER
  const [hours, minutes] = timeString.split(':').map(Number)
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return Number.MAX_SAFE_INTEGER
  return hours * 60 + minutes
}

function sortScenesByTime(scenes) {
  return [...scenes].sort(
    (a, b) => timeToMinutes(a.sceneTime) - timeToMinutes(b.sceneTime)
  )
}

function sortCastByCallTime(cast) {
  return [...cast].sort(
    (a, b) => timeToMinutes(a.callTime) - timeToMinutes(b.callTime)
  )
}

function App() {
  const [initialData] = useState(() => loadCallSheetData())
  const [shootDetails, setShootDetails] = useState(initialData.shootDetails)
  const [scenes, setScenes] = useState(initialData.scenes)
  const [cast, setCast] = useState(initialData.cast)

  useEffect(() => {
    saveCallSheetData({ shootDetails, scenes, cast })
  }, [shootDetails, scenes, cast])

  function handleSaveShootDetails(updatedDetails) {
    setShootDetails(updatedDetails)
  }

  function handleAddScene(newScene) {
    setScenes((prevScenes) => [...prevScenes, newScene])
  }

  function handleDeleteScene(sceneId) {
    setScenes((prevScenes) => prevScenes.filter((scene) => scene.id !== sceneId))
  }

  function handleAddCast(newMember) {
    setCast((prevCast) => [...prevCast, newMember])
  }

  function handleDeleteCast(memberId) {
    setCast((prevCast) => prevCast.filter((member) => member.id !== memberId))
  }

  const sortedScenes = sortScenesByTime(scenes)
  const sortedCast = sortCastByCallTime(cast)

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-5xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        <header className="no-print border-b border-slate-200 pb-4">
          <h1 className="text-xl font-semibold text-slate-900">Tiny Call Sheet</h1>
          <p className="mt-1 text-sm text-slate-500">
            Enter shoot details, scenes, and cast call times to build one clean call sheet.
          </p>
        </header>

        {/* Section 1: Shoot Information */}
        <div className="no-print">
          <ShootDetails
            shootDetails={shootDetails}
            onSaveShootDetails={handleSaveShootDetails}
          />
        </div>

        {/* Section 2: Manage Scenes and Cast */}
        <section className="no-print grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-md border border-slate-200 bg-white p-5">
            <div className="mb-4">
              <h2 className="text-base font-semibold text-slate-900">Manage Scenes</h2>
              <p className="text-sm text-slate-500">
                Scenes are automatically sorted earliest first.
              </p>
            </div>

            <SceneForm onAddScene={handleAddScene} />

            <div className="mt-5">
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Scene List ({sortedScenes.length})
              </h3>
              <SceneList scenes={sortedScenes} onDeleteScene={handleDeleteScene} />
            </div>
          </div>

          <div className="rounded-md border border-slate-200 bg-white p-5">
            <div className="mb-4">
              <h2 className="text-base font-semibold text-slate-900">Manage Cast</h2>
              <p className="text-sm text-slate-500">
                Cast members are automatically sorted by call time.
              </p>
            </div>

            <CastForm onAddCast={handleAddCast} />

            <div className="mt-5">
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Cast List ({sortedCast.length})
              </h3>
              <CastList cast={sortedCast} onDeleteCast={handleDeleteCast} />
            </div>
          </div>
        </section>

        {/* Section 3: Call Sheet Preview */}
        <CallSheet
          shootDetails={shootDetails}
          scenes={sortedScenes}
          cast={sortedCast}
        />
      </div>
    </div>
  )
}

export default App

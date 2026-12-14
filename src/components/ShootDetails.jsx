import { useEffect, useState } from 'react'

function ShootDetails({ shootDetails, onSaveShootDetails }) {
  const [shootDate, setShootDate] = useState(shootDetails.shootDate || '')
  const [shootLocation, setShootLocation] = useState(shootDetails.shootLocation || '')
  const [generalCallTime, setGeneralCallTime] = useState(shootDetails.generalCallTime || '')
  const [isSaved, setIsSaved] = useState(false)

  useEffect(() => {
    setShootDate(shootDetails.shootDate || '')
    setShootLocation(shootDetails.shootLocation || '')
    setGeneralCallTime(shootDetails.generalCallTime || '')
  }, [shootDetails])

  function handleSubmit(event) {
    event.preventDefault()

    onSaveShootDetails({
      shootDate,
      shootLocation: shootLocation.trim(),
      generalCallTime,
    })

    setIsSaved(true)
  }

  function handleDateChange(event) {
    setShootDate(event.target.value)
    setIsSaved(false)
  }

  function handleLocationChange(event) {
    setShootLocation(event.target.value)
    setIsSaved(false)
  }

  function handleCallTimeChange(event) {
    setGeneralCallTime(event.target.value)
    setIsSaved(false)
  }

  return (
    <section className="rounded-md border border-slate-200 bg-white p-5">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-slate-900">Shoot Information</h2>
        <p className="text-sm text-slate-500">
          Set the shoot date, primary location, and general crew call time.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="shoot-date"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Shoot Date
          </label>
          <input
            id="shoot-date"
            type="date"
            value={shootDate}
            onChange={handleDateChange}
            className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="shoot-location"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Shoot Location
          </label>
          <input
            id="shoot-location"
            type="text"
            value={shootLocation}
            onChange={handleLocationChange}
            placeholder="e.g. Studio B, 420 Oak St"
            className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="general-call-time"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            General Call Time
          </label>
          <input
            id="general-call-time"
            type="time"
            value={generalCallTime}
            onChange={handleCallTimeChange}
            className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-3 sm:col-span-3">
          <button
            type="submit"
            className="cursor-pointer rounded bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 focus:outline-none"
          >
            Save Details
          </button>

          {isSaved && (
            <span className="text-sm text-emerald-700" role="status">
              Shoot details saved.
            </span>
          )}
        </div>
      </form>
    </section>
  )
}

export default ShootDetails

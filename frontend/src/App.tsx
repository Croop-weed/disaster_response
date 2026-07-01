import { useState } from 'react'
import './App.css'
import MultiStepForm from './MultiStepForm'
import DisasterPreparednessDashboard from './Dashboard'
import type { PredictionResponse } from './Dashboard'

function App() {
  const [predictionResponse, setPredictionResponse] = useState<PredictionResponse | null>(null)

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-8">
          <p className="text-sm uppercase tracking-[0.3em] text-amber-400">Disaster Response Predictor</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white">Submit event data, then review the live result dashboard.</h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-400">This app sends your disaster profile to the backend prediction service and renders the returned response in the dashboard panel.</p>
        </header>

        {/* Layout changed to a vertical stack */}
        <div className="flex flex-col gap-10">
          
          {/* Dashboard (Results) is now on top */}
          <section className="rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-xl">
            <DisasterPreparednessDashboard predictionResponse={predictionResponse} />
          </section>

          {/* MultiStepForm is now positioned below the dashboard */}
          <section className="rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-xl">
            <MultiStepForm onSuccess={(result) => setPredictionResponse(result)} />
          </section>
          
        </div>
      </div>
    </div>
  )
}

export default App
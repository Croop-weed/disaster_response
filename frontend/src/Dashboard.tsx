"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export interface PredictionResponse {
  prediction: number;
  stored_row?: Record<string, unknown> | null;
}

interface DashboardProps {
  predictionResponse: PredictionResponse | null;
}

const formatNumber = (value: unknown): string => {
  if (value === undefined || value === null) return '-';
  if (typeof value === 'number') return value.toLocaleString();
  return String(value);
};

const formatHours = (value: number | undefined): string => {
  if (value === undefined || Number.isNaN(value)) return '--';
  return `${value.toFixed(1)}`;
};

const buildTier = (hours: number | undefined): string => {
  if (hours === undefined || Number.isNaN(hours)) return 'Awaiting data';
  if (hours <= 12) return 'Platinum Response';
  if (hours <= 24) return 'Gold Response';
  if (hours <= 48) return 'Silver Response';
  return 'Bronze Response';
};

const getChartData = (predictionResponse: PredictionResponse | null) => {
  if (!predictionResponse || !predictionResponse.stored_row) return [];
  const row = predictionResponse.stored_row;
  return [
    { label: 'Severity', value: Number(row.severity_index ?? 0) },
    { label: 'Casualties', value: Number(row.casualties ?? 0) },
    { label: 'Recovery', value: Number(row.recovery_days ?? 0) },
    { label: 'Prediction', value: Number(predictionResponse.prediction ?? 0) },
  ];
};

export default function DisasterPreparednessDashboard({ predictionResponse }: DashboardProps) {
  const row = predictionResponse?.stored_row ?? {};
  const chartData = getChartData(predictionResponse);
  const storedInputRows: [string, unknown][] = [
    ['Severity index', row.severity_index],
    ['Casualties', row.casualties],
    ['Recovery days', row.recovery_days],
    ['Response time', row.response_time_hours],
    ['Economic loss', row.economic_loss_usd],
    ['Aid amount', row.aid_amount_usd],
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Prediction dashboard</p>
            <h2 className="mt-2 text-3xl font-bold text-white">{predictionResponse ? 'Prediction result' : 'Awaiting submission'}</h2>
          </div>
          <div className="rounded-3xl bg-slate-950 px-4 py-3 text-sm text-slate-300">
            {predictionResponse ? formatHours(predictionResponse.prediction) : 'No result yet'}
          </div>
        </div>
        <p className="mt-3 text-sm text-slate-400">The dashboard reflects backend predictions and stored input values.</p>
      </div>

      {/* Top Cards Grid */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Predicted response</p>
          <p className="mt-4 text-5xl font-black text-amber-400">{predictionResponse ? formatHours(predictionResponse.prediction) : '--'}</p>
          <p className="mt-2 text-sm text-slate-400">Estimated disaster response duration from backend.</p>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Disaster type</p>
          <p className="mt-4 text-xl font-semibold text-white">{formatNumber(row.disaster_name)}</p>
          <p className="mt-1 text-sm text-slate-400">{formatNumber(row.country)}</p>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Response tier</p>
          <p className="mt-4 text-xl font-semibold text-amber-400">{buildTier(predictionResponse?.prediction)}</p>
          <p className="mt-1 text-sm text-slate-400">Based on predicted response duration.</p>
        </div>
      </div>

      {/* Main content switched to a stacked block layout (Result on Top, Inputs Below) */}
      <div className="flex flex-col gap-6">
        
        {/* Metric Overview (Result Chart) - Now placed on top */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <div className="flex items-center justify-between">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Metric overview</p>
            <span className="text-xs text-slate-500">Bar chart</span>
          </div>

          <div className="mt-5 h-[320px]">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid stroke="#1f2937" vertical={false} />
                  <XAxis dataKey="label" stroke="#94a3b8" tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} />
                  <Tooltip
                    cursor={{ fill: 'rgba(148, 163, 184, 0.08)' }}
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: 12 }}
                  />
                  <Bar dataKey="value" fill="#f59e0b" radius={[12, 12, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="grid h-full place-items-center rounded-3xl border border-dashed border-slate-700 bg-slate-950 px-4 text-center text-sm text-slate-500">
                Submit the form to view your event data on the chart.
              </div>
            )}
          </div>
        </div>

        {/* Stored Inputs Block - Placed below the chart */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Stored input</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {storedInputRows.map(([label, value]) => (
              <div key={label} className="rounded-3xl bg-slate-950 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{label}</p>
                <p className="mt-2 text-lg font-semibold text-white">{formatNumber(value)}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
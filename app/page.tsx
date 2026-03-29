import Image from "next/image";


export default function SocialUnrestDashboard() {
  const kpis = [
    { label: "Best Model", value: "XGBoost" },
    { label: "Average Risk", value: "42%" },
    { label: "High-Risk Days", value: "18" },
    { label: "Latest Risk", value: "Moderate" },
  ];

  const modelPerformance = [
    { model: "XGBoost", accuracy: 0.89, precision: 0.87, recall: 0.85, f1: 0.86 },
    { model: "Random Forest", accuracy: 0.86, precision: 0.84, recall: 0.82, f1: 0.83 },
    { model: "Logistic Regression", accuracy: 0.81, precision: 0.79, recall: 0.77, f1: 0.78 },
    { model: "SVM", accuracy: 0.8, precision: 0.78, recall: 0.76, f1: 0.77 },
  ];

  const riskTrend = [
    { date: "Mar 20", risk: 0.22, events: 4 },
    { date: "Mar 21", risk: 0.28, events: 5 },
    { date: "Mar 22", risk: 0.34, events: 6 },
    { date: "Mar 23", risk: 0.31, events: 5 },
    { date: "Mar 24", risk: 0.48, events: 9 },
    { date: "Mar 25", risk: 0.57, events: 11 },
    { date: "Mar 26", risk: 0.63, events: 14 },
    { date: "Mar 27", risk: 0.51, events: 10 },
    { date: "Mar 28", risk: 0.44, events: 8 },
    { date: "Mar 29", risk: 0.39, events: 7 },
  ];

  const alerts = [
    { date: "2026-03-26", district: "Colombo", level: "High", note: "Protest frequency and economic stress indicators increased." },
    { date: "2026-03-25", district: "Gampaha", level: "Moderate", note: "Sentiment spike detected with elevated event activity." },
    { date: "2026-03-24", district: "Kandy", level: "Moderate", note: "Risk rose above baseline after multi-factor movement." },
    { date: "2026-03-22", district: "Kurunegala", level: "Low", note: "Stable indicators with low conflict intensity." },
  ];

  const maxRisk = Math.max(...riskTrend.map((d) => d.risk));
  const maxEvents = Math.max(...riskTrend.map((d) => d.events));

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 p-6 md:p-10">
      <div className="max-w-7xl mx-auto space-y-8">
        <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">ML Monitoring Dashboard</p>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight mt-2">Early Prediction of Social Unrest</h1>
            <p className="text-slate-600 mt-3 max-w-3xl">
              Frontend dashboard for monitoring model performance, daily unrest risk, event activity, and recent alerts.
            </p>
          </div>
          <div className="rounded-2xl bg-white shadow-sm border border-slate-200 px-4 py-3">
            <p className="text-sm text-slate-500">Coverage</p>
            <p className="font-semibold">Sri Lanka · National Monitoring View</p>
          </div>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {kpis.map((item) => (
            <div key={item.label} className="rounded-3xl bg-white p-5 shadow-sm border border-slate-200">
              <p className="text-sm text-slate-500">{item.label}</p>
              <p className="text-2xl md:text-3xl font-bold mt-2">{item.value}</p>
            </div>
          ))}
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 rounded-3xl bg-white p-6 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-semibold">Predicted Risk Trend</h2>
                <p className="text-sm text-slate-500 mt-1">Daily unrest probability generated from the trained classification model.</p>
              </div>
            </div>

            <div className="h-72 flex items-end gap-3">
              {riskTrend.map((point) => (
                <div key={point.date} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full max-w-10 rounded-t-2xl bg-slate-900/90" style={{ height: `${(point.risk / maxRisk) * 220}px` }} />
                  <div className="text-center">
                    <p className="text-xs font-medium">{Math.round(point.risk * 100)}%</p>
                    <p className="text-[11px] text-slate-500">{point.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm border border-slate-200">
            <h2 className="text-xl font-semibold">Recent Alerts</h2>
            <p className="text-sm text-slate-500 mt-1 mb-5">Latest risk notifications from the prediction pipeline.</p>
            <div className="space-y-4">
              {alerts.map((alert) => (
                <div key={`${alert.date}-${alert.district}`} className="rounded-2xl border border-slate-200 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold">{alert.district}</p>
                      <p className="text-xs text-slate-500">{alert.date}</p>
                    </div>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 border border-slate-200">
                      {alert.level}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 mt-3">{alert.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-white p-6 shadow-sm border border-slate-200">
            <h2 className="text-xl font-semibold">Daily Event Activity</h2>
            <p className="text-sm text-slate-500 mt-1 mb-6">Observed event count used to build short-term rolling indicators.</p>
            <div className="h-72 flex items-end gap-3">
              {riskTrend.map((point) => (
                <div key={`${point.date}-events`} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full max-w-10 rounded-t-2xl bg-slate-300" style={{ height: `${(point.events / maxEvents) * 220}px` }} />
                  <div className="text-center">
                    <p className="text-xs font-medium">{point.events}</p>
                    <p className="text-[11px] text-slate-500">{point.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm border border-slate-200 overflow-hidden">
            <h2 className="text-xl font-semibold">Model Performance</h2>
            <p className="text-sm text-slate-500 mt-1 mb-6">Evaluation summary for the trained machine learning models.</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left border-b border-slate-200 text-slate-500">
                    <th className="pb-3 pr-4">Model</th>
                    <th className="pb-3 pr-4">Accuracy</th>
                    <th className="pb-3 pr-4">Precision</th>
                    <th className="pb-3 pr-4">Recall</th>
                    <th className="pb-3">F1</th>
                  </tr>
                </thead>
                <tbody>
                  {modelPerformance.map((row) => (
                    <tr key={row.model} className="border-b border-slate-100 last:border-0">
                      <td className="py-4 pr-4 font-medium">{row.model}</td>
                      <td className="py-4 pr-4">{row.accuracy}</td>
                      <td className="py-4 pr-4">{row.precision}</td>
                      <td className="py-4 pr-4">{row.recall}</td>
                      <td className="py-4">{row.f1}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}


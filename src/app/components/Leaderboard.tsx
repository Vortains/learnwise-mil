import { useState } from "react";
import { Trophy, TrendingUp } from "lucide-react";

const JKS = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

const WEEKLY = [
  { name: "Alya Putri",      milScore: 91, criticalThinking: 88, reflection: 85, independence: 82, lastWeek: 84 },
  { name: "Rani Dewi",       milScore: 88, criticalThinking: 84, reflection: 82, independence: 79, lastWeek: 80 },
  { name: "Nabila Sari",     milScore: 84, criticalThinking: 78, reflection: 80, independence: 74, lastWeek: 79 },
  { name: "Rizky Pratama",   milScore: 72, criticalThinking: 65, reflection: 70, independence: 63, lastWeek: 64 },
  { name: "Bagas Wicaksono", milScore: 77, criticalThinking: 70, reflection: 74, independence: 68, lastWeek: 72 },
  { name: "Siti Rahayu",     milScore: 65, criticalThinking: 58, reflection: 62, independence: 55, lastWeek: 60 },
  { name: "Fajar Nugraha",   milScore: 53, criticalThinking: 49, reflection: 51, independence: 45, lastWeek: 50 },
  { name: "Dimas Hartanto",  milScore: 48, criticalThinking: 41, reflection: 44, independence: 38, lastWeek: 43 },
];

const WEEKLY_SORTED = [...WEEKLY].sort((a, b) => b.milScore - a.milScore);

const MONTHLY = [...WEEKLY]
  .map((s) => ({ ...s, milScore: Math.min(100, s.milScore + 4), criticalThinking: Math.min(100, s.criticalThinking + 2), reflection: Math.min(100, s.reflection + 3), independence: Math.min(100, s.independence + 2) }))
  .sort((a, b) => b.milScore - a.milScore);

const GROWTH = [...WEEKLY]
  .map((s) => ({ ...s, gain: s.milScore - s.lastWeek }))
  .sort((a, b) => b.gain - a.gain)
  .map((s, i) => ({ ...s, growthRank: i + 1 }));

type Tab = "weekly" | "monthly" | "growth";
const MEDAL = ["🥇", "🥈", "🥉"];

export function Leaderboard() {
  const [tab, setTab] = useState<Tab>("growth");

  const isGrowth = tab === "growth";
  const myWeeklyRank  = WEEKLY_SORTED.findIndex((s) => s.name === "Rizky Pratama") + 1;
  const myMonthlyRank = MONTHLY.findIndex((s) => s.name === "Rizky Pratama") + 1;
  const myGrowthEntry = GROWTH.find((s) => s.name === "Rizky Pratama");
  const rows = tab === "weekly" ? WEEKLY_SORTED : tab === "monthly" ? MONTHLY : GROWTH.filter((s) => s.name === "Rizky Pratama");

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900" style={JKS}>Learning Milestones</h1>
        <p className="text-slate-500 mt-0.5">Class 11-IPA-1 · Track your growth before viewing class scores</p>
        <p className="text-xs text-slate-400 mt-0.5">Pilot Simulation Data</p>
      </div>

      {/* My position */}
      <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-5 mb-6">
        <div className="text-xs text-indigo-600 font-semibold uppercase tracking-wider mb-1">Your current position</div>
        <div className="flex items-center gap-4">
          <div className="flex-none w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-lg">RP</div>
          <div className="flex-1">
            <div className="font-bold text-indigo-900" style={JKS}>Rizky Pratama</div>
            {!isGrowth && (
              <div className="text-sm text-indigo-700">
                You are ranked <span className="font-bold">#{tab === "weekly" ? myWeeklyRank : myMonthlyRank}</span> this {tab === "weekly" ? "week" : "month"}
              </div>
            )}
            {isGrowth && myGrowthEntry && (
              <div className="text-sm text-indigo-700">
                You improved <span className="font-bold text-green-700">+{myGrowthEntry.gain} points</span> this week!
              </div>
            )}
          </div>
          <TrendingUp size={24} className="text-indigo-600 flex-none" />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {([
          { key: "growth",  label: "📈 My Growth" },
          { key: "weekly",  label: "Class View: Week" },
          { key: "monthly", label: "Class View: Month" },
        ] as { key: Tab; label: string }[]).map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${tab === key ? "bg-indigo-600 text-white" : "bg-white border border-[#E2E8F0] text-slate-600 hover:bg-slate-50"}`}
            style={JKS}
          >
            {label}
          </button>
        ))}
      </div>

      {isGrowth && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-5 text-sm text-green-800">
          <span className="font-semibold">Personal Growth Mode</span> compares your progress with last week. Class score views remain optional and separate from your personal learning journey.
        </div>
      )}

      {/* Table */}
      <div className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden mb-6">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-slate-400 uppercase tracking-wider bg-slate-50 border-b border-[#E2E8F0]">
                <th className="px-5 py-3 text-left">{isGrowth ? "Period" : "Rank"}</th>
                <th className="px-5 py-3 text-left">Student</th>
                {!isGrowth && <th className="px-5 py-3 text-center">MIL Score</th>}
                <th className="px-5 py-3 text-center">Critical Thinking</th>
                <th className="px-5 py-3 text-center">Reflection</th>
                <th className="px-5 py-3 text-center">Independent</th>
                {isGrowth  && <th className="px-5 py-3 text-center">Gain</th>}
                {!isGrowth && <th className="px-5 py-3 text-center">Change</th>}
              </tr>
            </thead>
            <tbody>
              {rows.map((s, i) => {
                const rank  = isGrowth ? (s as typeof GROWTH[0]).growthRank : i + 1;
                const isMe  = s.name === "Rizky Pratama";
                const gain  = (s as typeof GROWTH[0]).gain;
                const delta = s.milScore - s.lastWeek;

                return (
                  <tr key={s.name} className={`border-t border-slate-50 transition-colors ${isMe ? "bg-indigo-50" : "hover:bg-slate-50"}`}>
                    <td className="px-5 py-4">
                      {isGrowth
                        ? <span className="text-sm font-medium text-slate-500">This Week</span>
                        : rank <= 3
                        ? <span className="text-xl">{MEDAL[rank - 1]}</span>
                        : <span className="font-mono text-sm text-slate-400">#{rank}</span>
                      }
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${isMe ? "bg-indigo-600 text-white" : "bg-indigo-100 text-indigo-700"}`}>
                          {s.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                        </div>
                        <div>
                          <span className={`font-medium ${isMe ? "text-indigo-900" : "text-slate-900"}`}>{s.name}</span>
                          {isMe && <span className="ml-2 text-xs font-bold text-indigo-600">You</span>}
                        </div>
                      </div>
                    </td>
                    {!isGrowth && <td className="px-5 py-4 text-center font-bold text-slate-900">{s.milScore}</td>}
                    <td className="px-5 py-4 text-center text-slate-700">{s.criticalThinking}</td>
                    <td className="px-5 py-4 text-center text-slate-700">{s.reflection}</td>
                    <td className="px-5 py-4 text-center text-slate-700">{s.independence}</td>
                    {isGrowth && (
                      <td className="px-5 py-4 text-center">
                        <span className={`font-bold text-sm ${gain > 0 ? "text-green-600" : gain < 0 ? "text-red-500" : "text-slate-400"}`}>
                          {gain > 0 ? `+${gain}` : gain}
                        </span>
                      </td>
                    )}
                    {!isGrowth && (
                      <td className="px-5 py-4 text-center">
                        <span className={`text-xs font-bold ${delta > 0 ? "text-green-600" : delta < 0 ? "text-red-500" : "text-slate-400"}`}>
                          {delta > 0 ? `+${delta}` : delta === 0 ? "±0" : delta}
                        </span>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Legend */}
      <div className="bg-slate-50 border border-[#E2E8F0] rounded-xl p-4 text-xs text-slate-500 space-y-1.5">
        <div className="font-semibold text-slate-700 mb-2 flex items-center gap-2"><Trophy size={14} className="text-amber-500" />Score Legend</div>
        <div className="grid sm:grid-cols-2 gap-1.5">
          <span><span className="font-semibold text-slate-700">MIL Score:</span> Overall Media & Information Literacy performance</span>
          <span><span className="font-semibold text-slate-700">Critical Thinking:</span> Ability to analyze and evaluate information independently</span>
          <span><span className="font-semibold text-slate-700">Reflection:</span> Depth and consistency of learning journal entries</span>
          <span><span className="font-semibold text-slate-700">Independent:</span> Proportion of tasks completed without AI assistance</span>
        </div>
        <p className="pt-1 text-slate-400 italic">All scores are pilot simulation data for prototype demonstration purposes.</p>
      </div>
    </div>
  );
}

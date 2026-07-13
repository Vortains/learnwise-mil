import { useState } from "react";
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
} from "recharts";
import { Flame, Trophy, Star, Brain, Target, CheckCircle, Clock, ArrowRight, BookOpen } from "lucide-react";

const JKS = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

function arcPath(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const x1 = cx + r * Math.cos(startAngle);
  const y1 = cy - r * Math.sin(startAngle);
  const x2 = cx + r * Math.cos(endAngle);
  const y2 = cy - r * Math.sin(endAngle);
  const largeArc = Math.abs(startAngle - endAngle) > Math.PI ? 1 : 0;
  return `M ${x1.toFixed(3)} ${y1.toFixed(3)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(3)} ${y2.toFixed(3)}`;
}

function IndependenceMeter({ humanPct }: { humanPct: number }) {
  const r = 72, cx = 110, cy = 100, sw = 18;
  const θ = Math.PI * (1 - humanPct / 100);
  const tipX = cx + (r - 8) * Math.cos(θ);
  const tipY = cy - (r - 8) * Math.sin(θ);
  const color = humanPct >= 65 ? "#22C55E" : humanPct >= 35 ? "#F59E0B" : "#EF4444";
  const statusLabel = humanPct >= 65 ? "Healthy Learning Habits" : humanPct >= 35 ? "Moderate Risk" : "High Dependency Risk";

  return (
    <div className="flex flex-col items-center py-4">
      <svg width="220" height="130" viewBox="0 0 220 130" aria-label="Learning independence meter">
        <path d={arcPath(cx, cy, r, Math.PI, 0)} fill="none" stroke="#E2E8F0" strokeWidth={sw + 3} strokeLinecap="round" />
        <path d={arcPath(cx, cy, r, Math.PI, Math.PI * 0.65)} fill="none" stroke="#FCA5A5" strokeWidth={sw} strokeLinecap="butt" />
        <path d={arcPath(cx, cy, r, Math.PI * 0.65, Math.PI * 0.35)} fill="none" stroke="#FCD34D" strokeWidth={sw} strokeLinecap="butt" />
        <path d={arcPath(cx, cy, r, Math.PI * 0.35, 0)} fill="none" stroke="#86EFAC" strokeWidth={sw} strokeLinecap="butt" />
        <line x1={cx} y1={cy} x2={tipX.toFixed(2)} y2={tipY.toFixed(2)} stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx={cx} cy={cy} r="7" fill="#1E293B" />
        <circle cx={cx} cy={cy} r="3" fill="white" />
        <text x={cx - r - 14} y={cy + 22} fontSize="9" fill="#EF4444" textAnchor="middle" fontWeight="700">Dependent</text>
        <text x={cx + r + 14} y={cy + 22} fontSize="9" fill="#22C55E" textAnchor="middle" fontWeight="700">Independent</text>
      </svg>
      <div className="text-center -mt-1">
        <div className="text-4xl font-extrabold" style={{ color, ...JKS }}>{humanPct}%</div>
        <div className="text-sm text-slate-500 mt-0.5">Independent Thinking · {100 - humanPct}% AI-Assisted</div>
        <div className="mt-3 inline-block text-sm font-semibold px-4 py-1.5 rounded-full" style={{ backgroundColor: `${color}18`, color }}>
          {statusLabel}
        </div>
      </div>
    </div>
  );
}

const milSkillData = [
  { skill: "Critical Thinking",  score: 78, fullMark: 100, color: "#4F46E5" },
  { skill: "Fact Verification",  score: 65, fullMark: 100, color: "#06B6D4" },
  { skill: "Reflection",         score: 82, fullMark: 100, color: "#F59E0B" },
  { skill: "Problem Solving",    score: 71, fullMark: 100, color: "#22C55E" },
  { skill: "Media Literacy",     score: 88, fullMark: 100, color: "#EC4899" },
];

const weeklyData = [
  { day: "Mon", human: 62, ai: 38 },
  { day: "Tue", human: 67, ai: 33 },
  { day: "Wed", human: 72, ai: 28 },
  { day: "Thu", human: 75, ai: 25 },
  { day: "Fri", human: 80, ai: 20 },
  { day: "Sat", human: 83, ai: 17 },
  { day: "Sun", human: 78, ai: 22 },
];

const BADGES = [
  { emoji: "🏆", name: "Responsible Learner", earned: true,  desc: "Used AI ethically and reflectively for 7 consecutive days" },
  { emoji: "🧠", name: "Critical Thinker",    earned: true,  desc: "Solved 5 problems independently without AI assistance" },
  { emoji: "🔍", name: "Fact Checker",        earned: true,  desc: "Independently verified 10 AI responses against primary sources" },
  { emoji: "💪", name: "Independent Solver",  earned: false, progress: 3, total: 5, desc: "Solve 5 complex problems independently" },
  { emoji: "🌟", name: "MIL Champion",        earned: false, progress: 0, total: 1, desc: "Complete all Media & Information Literacy modules" },
];

const CHALLENGES = [
  { title: "Try It Yourself First",    desc: "Attempt the Mathematics problem set for 30 minutes without any AI help, then compare your approach.",      xp: 50, done: true  },
  { title: "Write in Your Own Words",  desc: "Write a 200-word summary of today's History lesson using your own understanding, without any AI assistance.",    xp: 40, done: false },
  { title: "Verify Before You Trust",  desc: "Take 3 AI responses and find the original sources that either confirm or contradict them.",                   xp: 30, done: false },
];

const ACTIVITY = [
  { time: "2 hours ago",   text: "Completed Module 3: Understanding Bias in Digital Information", type: "module"  },
  { time: "Yesterday",     text: "Reflection journal submitted · Week 4",                          type: "journal" },
  { time: "2 days ago",    text: "Earned the Fact Checker badge",                                  type: "badge"   },
  { time: "3 days ago",    text: "Critical Thinking score improved by 8 points",                   type: "score"   },
];

export function StudentDashboard() {
  const [humanPct] = useState(78);
  const [showAllChallenges, setShowAllChallenges] = useState(false);
  const [moduleStarted, setModuleStarted] = useState(false);
  const [practicePlanned, setPracticePlanned] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900" style={JKS}>Welcome back, Rizky! 👋</h1>
          <p className="text-slate-500 mt-1">Class 11-IPA-1 · Bu Rina Kusuma · Week 12 of 20</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-orange-50 border border-orange-200 rounded-xl px-4 py-2">
            <Flame size={18} className="text-orange-500" />
            <span className="font-semibold text-orange-700" style={JKS}>14 Day Learning Streak</span>
          </div>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "MIL Score",       value: "84",   unit: "/ 100", icon: <Star size={18} />,      color: "text-amber-600", bg: "bg-amber-50",  border: "border-amber-200"  },
          { label: "Critical Thinking", value: "78", unit: "/ 100", icon: <Brain size={18} />,     color: "text-indigo-600", bg: "bg-indigo-50", border: "border-indigo-200" },
          { label: "Modules Done",    value: "5",    unit: "/ 6",   icon: <CheckCircle size={18} />, color: "text-green-600", bg: "bg-green-50", border: "border-green-200"  },
          { label: "XP Earned",       value: "1,240", unit: "pts",  icon: <BookOpen size={18} />,  color: "text-purple-600", bg: "bg-purple-50", border: "border-purple-200" },
        ].map((s) => (
          <div key={s.label} className={`bg-white border ${s.border} rounded-2xl p-5`}>
            <div className={`w-9 h-9 rounded-xl ${s.bg} flex items-center justify-center ${s.color} mb-3`}>{s.icon}</div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-slate-900" style={JKS}>{s.value}</span>
              <span className="text-sm text-slate-400">{s.unit}</span>
            </div>
            <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        {/* Independence Meter */}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-semibold text-slate-900" style={JKS}>Learning Independence Meter</h2>
            <span className="text-xs text-slate-400">This Week</span>
          </div>
          <IndependenceMeter humanPct={humanPct} />
        </div>

        {/* MIL Skills Radar */}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900" style={JKS}>MIL Skills Snapshot</h2>
            <span className="text-xs text-slate-400">Overall</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={milSkillData}>
              <PolarGrid stroke="#E2E8F0" />
              <PolarAngleAxis dataKey="skill" tick={{ fontSize: 10, fill: "#64748B" }} />
              <Radar name="Score" dataKey="score" stroke="#4F46E5" fill="#4F46E5" fillOpacity={0.18} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
          <div className="space-y-2.5 mt-3">
            {milSkillData.map((s) => (
              <div key={s.skill} className="flex items-center gap-2 text-xs">
                <span className="text-slate-500 w-28 truncate">{s.skill}</span>
                <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${s.score}%`, backgroundColor: s.color }} />
                </div>
                <span className="font-bold w-7 text-right" style={{ color: s.color }}>{s.score}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6">
          <h2 className="font-semibold text-slate-900 mb-4" style={JKS}>Recent Activity</h2>
          <div className="space-y-4">
            {ACTIVITY.map((a, i) => (
              <div key={i} className="flex gap-3 text-sm">
                <div className="flex-none w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center">
                  {a.type === "module"  && <CheckCircle size={14} className="text-indigo-600" />}
                  {a.type === "journal" && <Clock size={14} className="text-amber-600" />}
                  {a.type === "badge"   && <Trophy size={14} className="text-yellow-500" />}
                  {a.type === "score"   && <Target size={14} className="text-green-600" />}
                </div>
                <div>
                  <p className="text-slate-700 leading-snug">{a.text}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Your Next Step */}
      <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-5 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center flex-none">
            <ArrowRight size={20} className="text-indigo-600" />
          </div>
          <div>
            <p className="text-xs text-indigo-500 font-semibold uppercase tracking-wider mb-0.5">Your Next Step</p>
            <p className="font-semibold text-indigo-900" style={JKS}>Module 6: Digital Ethics and Responsible AI</p>
            <p className="text-xs text-indigo-700 mt-0.5">Last module remaining · Estimated 25 min · +120 XP on completion</p>
          </div>
        </div>
        <button
          onClick={() => setModuleStarted(true)}
          className={`flex-none px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${moduleStarted ? "bg-green-600 text-white" : "bg-indigo-600 text-white hover:bg-indigo-700"}`}
          style={JKS}
        >
          {moduleStarted ? "Module Ready" : "Start Module"}
        </button>
      </div>
      {moduleStarted && (
        <div className="-mt-5 mb-8 flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          <CheckCircle size={16} className="flex-none" />
          Module 6 is ready. Open Learning Modules to continue your learning journey.
        </div>
      )}

      <div className="mb-8 rounded-2xl border border-indigo-200 bg-indigo-50 p-5 sm:flex sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-indigo-100">
            <Target size={20} className="text-indigo-600" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">Suggested Next Activity</p>
            <h2 className="mt-1 font-semibold text-indigo-950" style={JKS}>Practice source verification independently</h2>
            <p className="mt-1 text-sm leading-relaxed text-indigo-800">Choose one claim from your next lesson, compare it with two reliable sources, then note what changed in your understanding.</p>
          </div>
        </div>
        <button
          onClick={() => setPracticePlanned(true)}
          className={`mt-4 flex-none rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors sm:mt-0 ${practicePlanned ? "bg-green-600 text-white" : "bg-indigo-600 text-white hover:bg-indigo-700"}`}
          style={JKS}
        >
          {practicePlanned ? "Practice Planned" : "Add to My Practice"}
        </button>
      </div>

      {/* Weekly trend */}
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 mb-8">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="font-semibold text-slate-900" style={JKS}>This Week's Progress</h2>
            <p className="text-xs text-slate-400 mt-0.5">Independent thinking vs. AI-assisted work</p>
            <p className="text-xs text-slate-400">Pilot Simulation Data</p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-indigo-500 inline-block" />Independent</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-slate-200 inline-block" />AI-Assisted</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={weeklyData} barSize={28}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
            <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} domain={[0, 100]} unit="%" />
            <Tooltip formatter={(v: number) => `${v}%`} contentStyle={{ borderRadius: 10, border: "1px solid #E2E8F0", boxShadow: "0 4px 12px rgba(0,0,0,0.06)" }} />
            <Bar dataKey="human" stackId="a" fill="#4F46E5" radius={[0, 0, 0, 0]} />
            <Bar dataKey="ai" stackId="a" fill="#E0E7FF" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100 text-xs text-green-600 font-medium">
          <span>↑</span>
          <span>Independent thinking grew from 62% to 83% over this week.</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Badges */}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6">
          <h2 className="font-semibold text-slate-900 mb-4" style={JKS}>My Achievements</h2>
          <div className="space-y-3">
            {BADGES.map((b) => (
              <div key={b.name} className={`flex items-center gap-4 p-3 rounded-xl transition-colors ${b.earned ? "bg-amber-50 border border-amber-100" : "bg-slate-50 border border-slate-100"}`}>
                <div className={`text-2xl flex-none ${b.earned ? "" : "grayscale opacity-40"}`}>{b.emoji}</div>
                <div className="flex-1 min-w-0">
                  <div className={`text-sm font-semibold ${b.earned ? "text-slate-900" : "text-slate-400"}`} style={JKS}>{b.name}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{b.desc}</div>
                  {!b.earned && b.progress !== undefined && (
                    <div className="mt-1.5 flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-slate-200 rounded-full">
                        <div className="h-full bg-indigo-400 rounded-full" style={{ width: `${(b.progress / b.total!) * 100}%` }} />
                      </div>
                      <span className="text-xs text-slate-400">{b.progress}/{b.total}</span>
                    </div>
                  )}
                </div>
                {b.earned && <CheckCircle size={18} className="text-amber-500 flex-none" />}
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Challenges */}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900" style={JKS}>Weekly Challenges</h2>
            <span className="text-xs text-indigo-600 font-semibold">1 of 3 completed</span>
          </div>
          <div className="space-y-3">
            {(showAllChallenges ? CHALLENGES : CHALLENGES.filter((c) => !c.done)).map((c) => (
              <div key={c.title} className={`p-4 rounded-xl border ${c.done ? "bg-green-50 border-green-200" : "bg-white border-[#E2E8F0]"}`}>
                <div className="flex items-start gap-3">
                  <div className={`flex-none w-6 h-6 rounded-full flex items-center justify-center mt-0.5 ${c.done ? "bg-green-500" : "border-2 border-slate-300"}`}>
                    {c.done && <span className="text-white text-xs">✓</span>}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className={`text-sm font-semibold ${c.done ? "text-green-800 line-through" : "text-slate-900"}`} style={JKS}>{c.title}</span>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${c.done ? "bg-green-100 text-green-600" : "bg-amber-50 text-amber-600"}`}>+{c.xp} XP</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{c.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={() => setShowAllChallenges(!showAllChallenges)}
            className="w-full mt-4 text-center text-sm font-semibold text-indigo-600 hover:text-indigo-800 flex items-center justify-center gap-1 transition-colors"
          >
            {showAllChallenges ? "Show less" : "View all challenges"} <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

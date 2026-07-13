import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  TrendingUp, TrendingDown, AlertCircle, CheckCircle, Clock,
  Users, BookOpen, Brain, Shield, Star, Lightbulb, Target,
} from "lucide-react";

const JKS = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

/* ── Data ─────────────────────────────────────────────────────── */

const OVERVIEW_CARDS = [
  { label: "Students Completing Milestones", value: "6 / 8", icon: <CheckCircle size={20} />, color: "text-green-600", bg: "bg-green-50", border: "border-green-200", sub: "75% completion rate" },
  { label: "Reflection Submission Rate",     value: "82%",   icon: <BookOpen size={20} />,    color: "text-indigo-600", bg: "bg-indigo-50", border: "border-indigo-200", sub: "+18% from last month" },
  { label: "Critical Thinking Growth",       value: "+14pts",icon: <Brain size={20} />,        color: "text-purple-600", bg: "bg-purple-50", border: "border-purple-200", sub: "Class avg over 4 weeks" },
  { label: "Verification Progress",          value: "71%",   icon: <Shield size={20} />,       color: "text-cyan-600",   bg: "bg-cyan-50",   border: "border-cyan-200",   sub: "Habit formation on track" },
  { label: "Average MIL Score",             value: "72",    icon: <Star size={20} />,          color: "text-amber-600", bg: "bg-amber-50",  border: "border-amber-200",  sub: "Out of 100" },
  { label: "Students Requiring Support",    value: "2",     icon: <AlertCircle size={20} />,   color: "text-red-600",   bg: "bg-red-50",    border: "border-red-200",    sub: "Flagged for follow-up" },
];

const WEEKLY_PROGRESS = [
  { week: "Wk 9",  milScore: 61, reflection: 65, verification: 58, critThinking: 60 },
  { week: "Wk 10", milScore: 65, reflection: 70, verification: 62, critThinking: 64 },
  { week: "Wk 11", milScore: 70, reflection: 75, verification: 68, critThinking: 70 },
  { week: "Wk 12", milScore: 72, reflection: 82, verification: 71, critThinking: 74 },
];

const MILESTONE_COMPLETION = [
  { milestone: "Media Literacy",    pct: 100 },
  { milestone: "Source Verification", pct: 88 },
  { milestone: "Critical Thinking", pct: 75 },
  { milestone: "Responsible AI",    pct: 63 },
  { milestone: "Reflection Journal", pct: 50 },
  { milestone: "Media Bias",        pct: 0  },
];

const TIMELINE = [
  { week: 1, title: "Introduction to Media Literacy", status: "completed", pct: 100 },
  { week: 2, title: "Source Verification",            status: "completed", pct: 88  },
  { week: 3, title: "Critical Thinking Practice",     status: "completed", pct: 75  },
  { week: 4, title: "Responsible AI Use",             status: "completed", pct: 63  },
  { week: 5, title: "Reflection Journal",             status: "in-progress", pct: 50 },
  { week: 6, title: "Media Bias Analysis",            status: "upcoming",  pct: 0   },
];

const NEEDS_SUPPORT = [
  { name: "Fajar Nugraha",  issue: "Low reflection participation",  milScore: 53, trend: "down", detail: "Submitted 1 of 4 reflections this month" },
  { name: "Dimas Hartanto", issue: "Declining critical thinking",    milScore: 48, trend: "down", detail: "Score dropped 6 points over 2 weeks" },
];

const STRONG_IMPROVEMENT = [
  { name: "Alya Putri",  gain: "+7",  area: "Verification skills",   note: "Consistently cross-references sources" },
  { name: "Nabila Sari", gain: "+5",  area: "Reflection quality",    note: "Written depth increased significantly" },
  { name: "Rani Dewi",   gain: "+8",  area: "Critical thinking",     note: "Strongest growth in the class this week" },
];

const ACHIEVEMENTS = [
  { label: "Reflection Completion",       pct: 82, color: "bg-indigo-500", textColor: "text-indigo-700" },
  { label: "Source Verification",         pct: 88, color: "bg-cyan-500",   textColor: "text-cyan-700"   },
  { label: "Responsible AI Activities",   pct: 63, color: "bg-green-500",  textColor: "text-green-700"  },
  { label: "Media Literacy Improvement",  pct: 75, color: "bg-purple-500", textColor: "text-purple-700" },
  { label: "Critical Thinking Development", pct: 74, color: "bg-amber-500", textColor: "text-amber-700" },
];

const INSIGHTS = [
  { icon: <TrendingUp size={16} className="text-green-600 flex-none mt-0.5" />, text: "Reflection participation increased by 18% this month. This is the strongest improvement in class engagement so far.", bg: "bg-green-50 border-green-200" },
  { icon: <CheckCircle size={16} className="text-indigo-600 flex-none mt-0.5" />, text: "Most students successfully completed the Source Verification milestone with an 88% class completion rate.", bg: "bg-indigo-50 border-indigo-200" },
  { icon: <AlertCircle size={16} className="text-amber-600 flex-none mt-0.5" />, text: "Two students may benefit from additional support during Reflection activities. Consider a one-on-one check-in this week.", bg: "bg-amber-50 border-amber-200" },
  { icon: <Brain size={16} className="text-purple-600 flex-none mt-0.5" />, text: "Critical Thinking scores continue to improve across the class, with an average gain of 14 points over four weeks.", bg: "bg-purple-50 border-purple-200" },
  { icon: <Target size={16} className="text-cyan-600 flex-none mt-0.5" />, text: "Information Verification habits are forming steadily. Students are cross-referencing sources 71% of the time, up from 58% four weeks ago.", bg: "bg-cyan-50 border-cyan-200" },
];

/* ── Timeline status config ──────────────────────────────────── */
const STATUS_CONFIG = {
  completed:   { label: "Completed",   icon: <CheckCircle size={16} />, color: "text-green-700",  bg: "bg-green-50",   border: "border-green-300",  dot: "bg-green-500"  },
  "in-progress":{ label: "In Progress", icon: <Clock size={16} />,        color: "text-indigo-700", bg: "bg-indigo-50",  border: "border-indigo-300", dot: "bg-indigo-500" },
  upcoming:    { label: "Upcoming",    icon: <Star size={16} />,          color: "text-slate-500",  bg: "bg-slate-50",   border: "border-slate-200",  dot: "bg-slate-300"  },
};

/* ── Component ────────────────────────────────────────────────── */
export function TeacherMilestones() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900" style={JKS}>Teacher Milestones</h1>
        <p className="text-slate-500 mt-0.5">Bu Rina Kusuma · Class 11-IPA-1 · Week 12 of 20</p>
        <p className="text-xs text-slate-400 mt-0.5">Pilot Simulation Data</p>
      </div>

      {/* ── Section 1: Classroom Overview ── */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {OVERVIEW_CARDS.map((c) => (
          <div key={c.label} className={`bg-white border ${c.border} rounded-2xl p-5`}>
            <div className={`w-10 h-10 rounded-xl ${c.bg} flex items-center justify-center ${c.color} mb-3`}>{c.icon}</div>
            <div className="text-2xl font-bold text-slate-900 mb-0.5" style={JKS}>{c.value}</div>
            <div className="text-xs font-semibold text-slate-700 mb-0.5">{c.label}</div>
            <div className="text-xs text-slate-400">{c.sub}</div>
          </div>
        ))}
      </div>

      {/* ── Section 2: Classroom Progress Charts ── */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">

        {/* Weekly Learning Progress */}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6">
          <h2 className="font-semibold text-slate-900 mb-0.5" style={JKS}>Weekly Learning Progress</h2>
          <p className="text-xs text-slate-400 mb-5">Class averages across 4 competency areas · Pilot Simulation Data</p>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={WEEKLY_PROGRESS}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="week" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} domain={[40, 100]} />
              <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #E2E8F0", boxShadow: "0 4px 12px rgba(0,0,0,0.06)" }} />
              <Line type="monotone" dataKey="milScore"     stroke="#4F46E5" strokeWidth={2.5} dot={{ fill: "#4F46E5", r: 4 }} name="MIL Score" />
              <Line type="monotone" dataKey="reflection"   stroke="#F59E0B" strokeWidth={2}   dot={{ fill: "#F59E0B", r: 3 }} name="Reflection" />
              <Line type="monotone" dataKey="verification" stroke="#06B6D4" strokeWidth={2}   dot={{ fill: "#06B6D4", r: 3 }} name="Verification" />
              <Line type="monotone" dataKey="critThinking" stroke="#8B5CF6" strokeWidth={2}   dot={{ fill: "#8B5CF6", r: 3 }} name="Critical Thinking" />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-4 mt-3 text-xs text-slate-500">
            {[["#4F46E5", "MIL Score"], ["#F59E0B", "Reflection"], ["#06B6D4", "Verification"], ["#8B5CF6", "Critical Thinking"]].map(([color, label]) => (
              <span key={label} className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 inline-block rounded-full" style={{ backgroundColor: color }} />{label}
              </span>
            ))}
          </div>
        </div>

        {/* Milestone Completion Rate */}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6">
          <h2 className="font-semibold text-slate-900 mb-0.5" style={JKS}>Milestone Completion Rate</h2>
          <p className="text-xs text-slate-400 mb-5">Percentage of students who completed each milestone</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={MILESTONE_COMPLETION} layout="vertical" barSize={14}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" horizontal={false} />
              <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 10, fill: "#94A3B8" }} axisLine={false} tickLine={false} unit="%" />
              <YAxis type="category" dataKey="milestone" tick={{ fontSize: 10, fill: "#64748B" }} axisLine={false} tickLine={false} width={110} />
              <Tooltip formatter={(v: number) => `${v}%`} contentStyle={{ borderRadius: 10, border: "1px solid #E2E8F0" }} />
              <Bar dataKey="pct" fill="#4F46E5" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── Section 3: Milestone Timeline ── */}
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 mb-8">
        <div className="flex items-center gap-3 mb-6">
          <Users size={20} className="text-indigo-600" />
          <div>
            <h2 className="font-semibold text-slate-900" style={JKS}>Classroom Milestone Timeline</h2>
            <p className="text-xs text-slate-400">Learning progression across 6 weeks</p>
          </div>
        </div>
        <div className="relative">
          {/* Connector line */}
          <div className="absolute left-[22px] top-6 bottom-6 w-0.5 bg-slate-200" />
          <div className="space-y-5">
            {TIMELINE.map((item) => {
              const s = STATUS_CONFIG[item.status as keyof typeof STATUS_CONFIG];
              return (
                <div key={item.week} className="flex items-start gap-5">
                  {/* Dot */}
                  <div className={`flex-none w-11 h-11 rounded-full border-2 ${s.border} flex items-center justify-center text-xs font-bold relative z-10 ${s.bg} ${s.color}`}>
                    {item.week}
                  </div>
                  {/* Content */}
                  <div className="flex-1 min-w-0 pt-1.5">
                    <div className="flex items-center justify-between gap-4 flex-wrap">
                      <div>
                        <div className="font-semibold text-slate-900 text-sm" style={JKS}>{item.title}</div>
                        <div className={`flex items-center gap-1 text-xs font-medium mt-0.5 ${s.color}`}>
                          {s.icon}{s.label}
                        </div>
                      </div>
                      {item.status !== "upcoming" && (
                        <div className="flex items-center gap-3 flex-none">
                          <div className="w-28 h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div className={`h-full rounded-full ${s.dot}`} style={{ width: `${item.pct}%` }} />
                          </div>
                          <span className="text-xs font-semibold text-slate-600 w-9 text-right">{item.pct}%</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Section 4: Students Requiring Attention ── */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">

        {/* Needs Support */}
        <div className="bg-white border border-red-200 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle size={18} className="text-red-600" />
            <h2 className="font-semibold text-slate-900" style={JKS}>Students Requiring Attention</h2>
          </div>
          <div className="space-y-4">
            {NEEDS_SUPPORT.map((s) => (
              <div key={s.name} className="flex items-start gap-4 p-4 bg-red-50 border border-red-100 rounded-xl">
                <div className="flex-none w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-xs font-bold text-red-700">
                  {s.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-slate-900 text-sm" style={JKS}>{s.name}</span>
                    <span className="flex items-center gap-1 text-xs text-red-600 font-medium">
                      <TrendingDown size={12} />MIL {s.milScore}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-red-700 mt-0.5">{s.issue}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{s.detail}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-red-100 text-xs text-slate-500">
            Recommended action: Schedule individual check-ins and assign simplified reflection prompts.
          </div>
        </div>

        {/* Strong Improvement */}
        <div className="bg-white border border-green-200 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp size={18} className="text-green-600" />
            <h2 className="font-semibold text-slate-900" style={JKS}>Students Showing Strong Improvement</h2>
          </div>
          <div className="space-y-4">
            {STRONG_IMPROVEMENT.map((s) => (
              <div key={s.name} className="flex items-start gap-4 p-4 bg-green-50 border border-green-100 rounded-xl">
                <div className="flex-none w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-xs font-bold text-green-700">
                  {s.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-slate-900 text-sm" style={JKS}>{s.name}</span>
                    <span className="text-xs text-green-700 font-bold bg-green-100 px-2 py-0.5 rounded-full">{s.gain} pts</span>
                  </div>
                  <div className="text-xs font-semibold text-green-700 mt-0.5">{s.area}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{s.note}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-green-100 text-xs text-slate-500">
            Consider sharing their strategies with the class as positive learning examples.
          </div>
        </div>
      </div>

      {/* ── Section 5: Classroom Achievement Summary ── */}
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 mb-8">
        <div className="flex items-center gap-3 mb-5">
          <Star size={20} className="text-amber-500" />
          <div>
            <h2 className="font-semibold text-slate-900" style={JKS}>Classroom Achievement Summary</h2>
            <p className="text-xs text-slate-400">Progress indicators across key competency areas</p>
          </div>
        </div>
        <div className="space-y-4">
          {ACHIEVEMENTS.map((a) => (
            <div key={a.label}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-medium text-slate-700">{a.label}</span>
                <span className={`text-sm font-bold ${a.textColor}`}>{a.pct}%</span>
              </div>
              <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${a.color} transition-all duration-500`}
                  style={{ width: `${a.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Section 6: Teacher Insights ── */}
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-5">
          <Lightbulb size={20} className="text-amber-500" />
          <div>
            <h2 className="font-semibold text-slate-900" style={JKS}>Teacher Insights</h2>
            <p className="text-xs text-slate-400">Automatically generated from classroom data this week</p>
          </div>
        </div>
        <div className="space-y-3">
          {INSIGHTS.map((ins, i) => (
            <div key={i} className={`flex items-start gap-3 p-4 rounded-xl border ${ins.bg}`}>
              {ins.icon}
              <p className="text-sm text-slate-700 leading-relaxed">{ins.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-slate-100">
          <p className="text-xs text-slate-400 italic">Insights are derived from pilot simulation data for prototype demonstration purposes.</p>
        </div>
      </div>

    </div>
  );
}

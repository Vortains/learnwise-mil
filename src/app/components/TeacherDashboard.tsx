import { useState } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { AlertTriangle, TrendingUp, TrendingDown, MessageSquare, BookOpen, X } from "lucide-react";

const JKS = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

const STUDENTS = [
  { name: "Alya Putri",      milScore: 91, critical: 88, dependency: 18, trend: "up",     risk: "low"    },
  { name: "Nabila Sari",     milScore: 84, critical: 78, dependency: 32, trend: "up",     risk: "low"    },
  { name: "Rizky Pratama",   milScore: 72, critical: 65, dependency: 51, trend: "stable", risk: "medium" },
  { name: "Siti Rahayu",     milScore: 65, critical: 58, dependency: 64, trend: "down",   risk: "medium" },
  { name: "Fajar Nugraha",   milScore: 53, critical: 49, dependency: 78, trend: "down",   risk: "high"   },
  { name: "Dimas Hartanto",  milScore: 48, critical: 41, dependency: 85, trend: "down",   risk: "high"   },
  { name: "Rani Dewi",       milScore: 88, critical: 84, dependency: 22, trend: "up",     risk: "low"    },
  { name: "Bagas Wicaksono", milScore: 77, critical: 70, dependency: 44, trend: "stable", risk: "medium" },
];

const classWeeklyData = [
  { week: "Wk 9",  avgHuman: 62, avgAI: 38 },
  { week: "Wk 10", avgHuman: 66, avgAI: 34 },
  { week: "Wk 11", avgHuman: 71, avgAI: 29 },
  { week: "Wk 12", avgHuman: 76, avgAI: 24 },
];

const moduleCompletionData = [
  { name: "Digital Literacy",      pct: 88 },
  { name: "Fact Verification",     pct: 75 },
  { name: "Critical Thinking",     pct: 61 },
  { name: "Information Bias",      pct: 54 },
  { name: "Citation & Attribution",pct: 40 },
  { name: "Digital Ethics",        pct: 28 },
];

const DISCUSSIONS = [
  "What is the difference between using AI as a tutor versus using it to complete our assignments for us?",
  "Share an experience where you found information from AI that turned out to be incorrect. How did you discover it?",
  "Why is it important to understand the limits of AI's capabilities before trusting its output?",
];

const TEACHING_RECS = [
  {
    icon: "📝",
    title: "Assign Reflection Activity",
    desc: "Fajar Nugraha and Dimas Hartanto show AI reliance above 80%. Assign a structured reflection prompt they must complete independently before the next session.",
    tag: "2 Students · High Priority",
    bg: "bg-red-50", border: "border-red-100", tagBg: "bg-red-100", tagColor: "text-red-700",
  },
  {
    icon: "🔍",
    title: "Recommend Source Verification Exercise",
    desc: "Fact Verification module completion sits at 75%. Reinforce with a class-wide exercise: verify 3 news articles from different outlets before next week.",
    tag: "Whole Class · Module Support",
    bg: "bg-amber-50", border: "border-amber-100", tagBg: "bg-amber-100", tagColor: "text-amber-700",
  },
  {
    icon: "🤝",
    title: "Encourage Peer Collaboration",
    desc: "Students with medium AI reliance (Rizky, Siti, Bagas) may benefit from structured peer discussions where AI use is not permitted.",
    tag: "3 Students · Medium Priority",
    bg: "bg-blue-50", border: "border-blue-100", tagBg: "bg-blue-100", tagColor: "text-blue-700",
  },
  {
    icon: "📅",
    title: "Schedule Follow-up Discussion",
    desc: "Critical Thinking module completion is at 61%. Consider a 20-minute class discussion focused on evaluating information sources independently.",
    tag: "Whole Class · Critical Thinking",
    bg: "bg-indigo-50", border: "border-indigo-100", tagBg: "bg-indigo-100", tagColor: "text-indigo-700",
  },
];

const RISK_CONFIG = {
  low:    { label: "Low Risk",        color: "text-green-600", bg: "bg-green-50", border: "border-green-200" },
  medium: { label: "Medium Risk",     color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-200" },
  high:   { label: "Needs Attention", color: "text-red-600",   bg: "bg-red-50",   border: "border-red-200"   },
};

export function TeacherDashboard() {
  const [showDiscussionModal, setShowDiscussionModal] = useState(false);

  const atRisk = STUDENTS.filter((s) => s.risk === "high");
  const avgMIL = Math.round(STUDENTS.reduce((a, s) => a + s.milScore, 0) / STUDENTS.length);
  const reflectionCompletion = 82;
  const verificationProgress = 71;
  const criticalThinkingGrowth = 14;
  const classroomEngagement = 76;
  const riskOrder = { high: 0, medium: 1, low: 2 };
  const sortedStudents = [...STUDENTS].sort((a, b) => riskOrder[a.risk as keyof typeof riskOrder] - riskOrder[b.risk as keyof typeof riskOrder]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Discussion Modal */}
      {showDiscussionModal && (
        <div className="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4" onClick={() => setShowDiscussionModal(false)}>
          <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-slate-900" style={JKS}>Suggested Class Discussion Questions</h3>
              <button onClick={() => setShowDiscussionModal(false)} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
            </div>
            <div className="space-y-3">
              {DISCUSSIONS.map((d, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-indigo-50 border border-indigo-100 rounded-xl">
                  <div className="flex-none w-7 h-7 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold">{i + 1}</div>
                  <p className="text-sm text-indigo-900 font-medium flex-1">{d}</p>
                </div>
              ))}
            </div>
            <button
              onClick={() => setShowDiscussionModal(false)}
              className="mt-5 w-full bg-indigo-600 text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-indigo-700 transition-colors"
              style={JKS}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900" style={JKS}>Teacher Insights</h1>
          <p className="text-slate-500 mt-0.5">Bu Rina Kusuma · Class 11-IPA-1 · Week 12</p>
          <p className="text-xs text-slate-400 mt-0.5">Pilot Simulation Data</p>
        </div>
        <button
          onClick={() => setShowDiscussionModal(true)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-indigo-700 transition-colors"
          style={JKS}
        >
          <MessageSquare size={16} />
          Create Class Discussion
        </button>
      </div>

      {/* Class stats */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {[
          { label: "Average MIL Score",    value: avgMIL,          unit: "/ 100",   icon: "🏆", bg: "bg-amber-50",  border: "border-amber-200",  text: "text-amber-700"  },
          { label: "Reflection Completion", value: `${reflectionCompletion}%`, unit: "", icon: "📝", bg: "bg-indigo-50", border: "border-indigo-200", text: "text-indigo-700" },
          { label: "Critical Thinking Growth", value: `+${criticalThinkingGrowth}`, unit: " pts", icon: "🧠", bg: "bg-purple-50", border: "border-purple-200", text: "text-purple-700" },
          { label: "Verification Progress", value: `${verificationProgress}%`, unit: "", icon: "🔍", bg: "bg-cyan-50", border: "border-cyan-200", text: "text-cyan-700" },
          { label: "Students Need Support",value: atRisk.length,   unit: "/ 8",     icon: "⚠️", bg: "bg-red-50",    border: "border-red-200",    text: "text-red-700"    },
          { label: "Classroom Engagement", value: `${classroomEngagement}%`, unit: "", icon: "📊", bg: "bg-green-50", border: "border-green-200", text: "text-green-700" },
        ].map((s) => (
          <div key={s.label} className={`bg-white border ${s.border} rounded-2xl p-5`}>
            <div className="text-2xl mb-2">{s.icon}</div>
            <div className={`text-2xl font-bold ${s.text}`} style={JKS}>
              {s.value}<span className="text-base font-normal text-slate-400 ml-1">{s.unit}</span>
            </div>
            <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-5 gap-6 mb-8">
        {/* Class trend chart */}
        <div className="lg:col-span-3 bg-white border border-[#E2E8F0] rounded-2xl p-6">
          <h2 className="font-semibold text-slate-900 mb-0.5" style={JKS}>Weekly Progress Summary</h2>
          <p className="text-xs text-slate-400 mb-5">Class learning independence over the last 4 weeks · Pilot Simulation Data</p>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={classWeeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="week" tick={{ fontSize: 12, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} domain={[0, 100]} unit="%" />
              <Tooltip formatter={(v: number) => `${v}%`} contentStyle={{ borderRadius: 10, border: "1px solid #E2E8F0" }} />
              <Line type="monotone" dataKey="avgHuman" stroke="#4F46E5" strokeWidth={2.5} dot={{ fill: "#4F46E5", r: 4 }} name="Independent" />
              <Line type="monotone" dataKey="avgAI" stroke="#F59E0B" strokeWidth={2.5} dot={{ fill: "#F59E0B", r: 4 }} strokeDasharray="4 2" name="AI-Assisted" />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex items-center gap-5 mt-4 text-xs text-slate-500">
            <span className="flex items-center gap-1.5"><span className="w-4 h-0.5 bg-indigo-600 inline-block" />Independent</span>
            <span className="flex items-center gap-1.5"><span className="w-4 h-0.5 bg-amber-500 inline-block" />AI-Assisted</span>
            <span className="flex items-center gap-1.5 ml-auto text-green-600 font-semibold"><TrendingUp size={14} />Independence up 14% this month</span>
          </div>
        </div>

        {/* Module completion */}
        <div className="lg:col-span-2 bg-white border border-[#E2E8F0] rounded-2xl p-6">
          <h2 className="font-semibold text-slate-900 mb-4" style={JKS}>Module Completion</h2>
          <div className="space-y-3">
            {moduleCompletionData.map((m) => (
              <div key={m.name}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-slate-600">{m.name}</span>
                  <span className="text-slate-700 font-semibold">{m.pct}%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${m.pct >= 70 ? "bg-green-500" : m.pct >= 45 ? "bg-amber-400" : "bg-slate-300"}`}
                    style={{ width: `${m.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Teaching Recommendations */}
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 mb-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center flex-none">
            <BookOpen size={18} className="text-indigo-600" />
          </div>
          <div>
            <h2 className="font-semibold text-slate-900" style={JKS}>Teaching Recommendations</h2>
            <p className="text-xs text-slate-400">Based on current classroom performance · Week 12</p>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {TEACHING_RECS.map((rec) => (
            <div key={rec.title} className={`border rounded-xl p-4 ${rec.border} ${rec.bg}`}>
              <div className="flex items-start gap-3">
                <div className="text-xl flex-none mt-0.5">{rec.icon}</div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 mb-1" style={JKS}>{rec.title}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{rec.desc}</p>
                  <span className={`inline-block mt-2 text-xs font-semibold px-2 py-0.5 rounded-full ${rec.tagBg} ${rec.tagColor}`}>{rec.tag}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* At-risk alert */}
      {atRisk.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-5 mb-6">
          <div className="flex items-center gap-3 mb-3">
            <AlertTriangle size={20} className="text-red-600" />
            <h3 className="font-semibold text-red-800" style={JKS}>{atRisk.length} Students Need More Support</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {atRisk.map((s) => (
              <div key={s.name} className="flex items-center gap-2 bg-white border border-red-200 rounded-xl px-3 py-2 text-sm">
                <span className="w-2 h-2 rounded-full bg-red-500 flex-none" />
                <span className="font-medium text-slate-800">{s.name}</span>
                <span className="text-red-600 font-semibold">{s.dependency}% AI</span>
              </div>
            ))}
          </div>
          <p className="text-sm text-red-700 mt-3">Recommendation: Schedule a face-to-face session and assign tasks that encourage independent work.</p>
        </div>
      )}

      {/* Student table */}
      <div className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden mb-8">
        <div className="flex items-center justify-between p-6 border-b border-[#E2E8F0]">
          <div>
            <h2 className="font-semibold text-slate-900" style={JKS}>Student Overview</h2>
            <p className="text-xs text-slate-400 mt-0.5">Pilot Simulation Data</p>
          </div>
          <span className="text-sm text-slate-400">{STUDENTS.length} students</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-slate-400 uppercase tracking-wider bg-slate-50">
                <th className="px-6 py-3 text-left">Student</th>
                <th className="px-6 py-3 text-center">MIL Score</th>
                <th className="px-6 py-3 text-center">Critical Thinking</th>
                <th className="px-6 py-3 text-center">AI Reliance</th>
                <th className="px-6 py-3 text-center">Trend</th>
                <th className="px-6 py-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {sortedStudents.map((s) => {
                const risk = RISK_CONFIG[s.risk as keyof typeof RISK_CONFIG];
                return (
                  <tr key={s.name} className="border-t border-slate-50 hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-xs">
                          {s.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                        </div>
                        <span className="font-medium text-slate-900">{s.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="font-bold text-slate-900">{s.milScore}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="font-medium text-slate-700">{s.critical}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-16 h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${s.dependency >= 65 ? "bg-red-400" : s.dependency >= 40 ? "bg-amber-400" : "bg-green-400"}`}
                            style={{ width: `${s.dependency}%` }}
                          />
                        </div>
                        <span className="text-xs text-slate-500">{s.dependency}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      {s.trend === "up"   ? <TrendingUp size={16} className="text-green-500 mx-auto" />
                       : s.trend === "down" ? <TrendingDown size={16} className="text-red-500 mx-auto" />
                       : <span className="text-slate-300">·</span>}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${risk.bg} ${risk.color} border ${risk.border}`}>
                        {risk.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Discussion prompts */}
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <MessageSquare size={20} className="text-indigo-600" />
          <h2 className="font-semibold text-slate-900" style={JKS}>Suggested Class Discussions</h2>
        </div>
        <div className="space-y-3">
          {DISCUSSIONS.map((d, i) => (
            <div key={i} className="flex items-start gap-4 p-4 bg-indigo-50 border border-indigo-100 rounded-xl">
              <div className="flex-none w-7 h-7 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold">{i + 1}</div>
              <p className="text-sm text-indigo-900 font-medium flex-1">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-slate-100">
          <p className="text-xs text-slate-400 italic">Data and metrics shown are pilot simulation examples for prototype demonstration.</p>
        </div>
      </div>
    </div>
  );
}

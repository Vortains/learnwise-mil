import { useState } from "react";
import { motion } from "motion/react";
import {
  Brain, Users, BarChart3, Shield, BookOpen, ChevronRight, TrendingUp,
  Award, Globe, AlertTriangle, Target, Activity, XCircle, CheckCircle,
  GraduationCap, Building2, Monitor, Languages, Search, FileText,
} from "lucide-react";

const JKS = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

const FEATURES = [
  { icon: <Brain size={22} className="text-indigo-600" />, title: "Learning Independence Meter", desc: "A live view of how much of a student's work reflects independent thinking, helping them build healthy habits over time.", bg: "bg-indigo-50" },
  { icon: <Shield size={22} className="text-green-600" />, title: "Responsible Use Guide", desc: "Green, yellow, and red zones give students a clear framework for deciding when and how to involve AI in their learning.", bg: "bg-green-50" },
  { icon: <BarChart3 size={22} className="text-amber-600" />, title: "MIL Skills Snapshot", desc: "Track growth in critical thinking, information verification, media literacy, and reflection across key competency areas.", bg: "bg-amber-50" },
  { icon: <BookOpen size={22} className="text-purple-600" />, title: "MIL Learning Modules", desc: "Structured lessons on media literacy, information verification, fact-checking, ethical reasoning, and digital citizenship.", bg: "bg-purple-50" },
  { icon: <Users size={22} className="text-rose-600" />, title: "Teacher Insights", desc: "A clear picture of classroom trends, with tools to spot students who may need guidance and generate discussion activities.", bg: "bg-rose-50" },
  { icon: <Award size={22} className="text-cyan-600" />, title: "Learning Milestones", desc: "Students earn recognitions like Critical Thinker and Fact Checker through reflections, challenges, and peer discussions.", bg: "bg-cyan-50" },
];

const PLATFORM_STATS = [
  { value: "6", label: "MIL Learning Modules" },
  { value: "7", label: "UNESCO-Aligned Competencies" },
  { value: "3", label: "Learning Roles" },
  { value: "12+", label: "Classroom Activities" },
];

const MIL_OUTCOMES = [
  { emoji: "🧠", title: "Critical Thinking", desc: "Students learn to question, verify, and evaluate information before accepting it as true.", color: "border-indigo-200 bg-indigo-50", badge: "text-indigo-700" },
  { emoji: "🤖", title: "Responsible AI Use", desc: "Students use AI as a learning assistant rather than a replacement for their own reasoning and effort.", color: "border-green-200 bg-green-50", badge: "text-green-700" },
  { emoji: "📝", title: "Reflection", desc: "Students regularly reflect on how they gathered information and reached their own conclusions.", color: "border-amber-200 bg-amber-50", badge: "text-amber-700" },
  { emoji: "🔍", title: "Verification", desc: "Students develop systematic habits of checking sources and identifying misinformation.", color: "border-cyan-200 bg-cyan-50", badge: "text-cyan-700" },
  { emoji: "🌐", title: "Digital Citizenship", desc: "Students practice ethical, responsible, and respectful participation in digital environments.", color: "border-purple-200 bg-purple-50", badge: "text-purple-700" },
];

const HOW_STEPS = [
  { num: "01", title: "Reflect on Your Habits", desc: "Start with a short self-assessment to understand how you currently engage with information and AI tools." },
  { num: "02", title: "Build MIL Skills", desc: "Work through structured lessons on information verification, critical evaluation, ethical reasoning, and digital citizenship." },
  { num: "03", title: "Track Your Growth", desc: "Watch your learning independence grow as you complete activities and develop stronger critical thinking habits." },
  { num: "04", title: "Earn Recognition", desc: "Collect milestones, rise in your class leaderboard, and build habits that will carry you through your career." },
];

const CHALLENGE_STATS = [
  { emoji: "🎓", stat: "73%", label: "Students Over-rely on AI", desc: "Research suggests students increasingly use AI to get quick answers rather than develop genuine understanding and reasoning skills.", source: "Based on education research trends" },
  { emoji: "👩‍🏫", stat: "68%", label: "Teachers Lack Visibility", desc: "Teachers find it difficult to tell healthy AI-assisted learning from excessive over-dependence in their classrooms.", source: "Education technology surveys" },
  { emoji: "⚙️", stat: "92%", label: "Tools Built for Speed", desc: "Most AI tools are designed to save time, not to develop critical thinking or encourage deeper information literacy.", source: "Digital education literature" },
];

const COMPARISON_ROWS = [
  { traditional: "Provides answers immediately", learnwise: "Guides students to reason first" },
  { traditional: "Optimizes for speed", learnwise: "Optimizes for understanding" },
  { traditional: "Measures output quantity", learnwise: "Measures learning growth" },
  { traditional: "Replaces student effort", learnwise: "Supports and scaffolds effort" },
  { traditional: "Focuses on task completion", learnwise: "Focuses on reflection and verification" },
];

const MIL_METRICS = [
  { label: "Learning Independence", pct: 67, color: "#4F46E5", icon: <Target size={16} />, desc: "Tracks growth in independent reasoning and reduction of direct answer-seeking.", trend: "+12%" },
  { label: "Critical Thinking", pct: 82, color: "#22C55E", icon: <Brain size={16} />, desc: "Measures improvement in evaluating, questioning, and verifying information.", trend: "+18%" },
  { label: "Information Verification", pct: 74, color: "#F59E0B", icon: <Search size={16} />, desc: "Tracks how often students verify sources before accepting information.", trend: "+9%" },
  { label: "Reflection Completion", pct: 89, color: "#8B5CF6", icon: <FileText size={16} />, desc: "Measures how consistently students reflect on their own learning process.", trend: "+6%" },
];

const GLOBAL_CONTEXTS = [
  { icon: <GraduationCap size={26} />, label: "Secondary Schools", desc: "Curriculum-aligned modules for Grades 7 to 12 across Indonesian education contexts", color: "bg-indigo-50 text-indigo-600 border-indigo-100" },
  { icon: <Building2 size={26} />, label: "Universities", desc: "Scalable for higher education and professional development programs", color: "bg-purple-50 text-purple-600 border-purple-100" },
  { icon: <Monitor size={26} />, label: "Online Platforms", desc: "Designed to integrate with existing LMS systems and digital learning environments", color: "bg-cyan-50 text-cyan-600 border-cyan-100" },
  { icon: <Languages size={26} />, label: "Multilingual Support", desc: "Supporting Bahasa Indonesia and diverse educational contexts globally", color: "bg-green-50 text-green-600 border-green-100" },
];

const AT_RISK_STUDENTS = [
  { name: "Dimas H.", dependency: 85, score: 48 },
  { name: "Fajar N.", dependency: 78, score: 53 },
  { name: "Bagas W.", dependency: 71, score: 61 },
];

function CircleProgress({ pct, color }: { pct: number; color: string }) {
  const r = 36;
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;
  return (
    <div className="relative flex items-center justify-center" style={{ width: 88, height: 88 }}>
      <svg width="88" height="88" viewBox="0 0 88 88" className="absolute inset-0" style={{ transform: "rotate(-90deg)" }}>
        <circle cx="44" cy="44" r={r} fill="none" stroke="#E2E8F0" strokeWidth="7" />
        <circle cx="44" cy="44" r={r} fill="none" stroke={color} strokeWidth="7" strokeLinecap="round"
          strokeDasharray={`${dash.toFixed(2)} ${circ.toFixed(2)}`} />
      </svg>
      <span className="text-sm font-bold relative z-10" style={{ color, ...JKS }}>{pct}%</span>
    </div>
  );
}

function StudentLandingPreview() {
  const activities = [
    {
      icon: <Target size={16} />,
      title: "Personal Learning Tips",
      desc: "Start by explaining a new idea in your own words before asking for help to build your independent understanding."
    },
    {
      icon: <Search size={16} />,
      title: "Suggested Next Activity",
      desc: "Compare one claim with two reliable sources and verify facts before accepting statements as absolute truth."
    },
    {
      icon: <FileText size={16} />,
      title: "Reflection Prompt",
      desc: "What evidence changed or strengthened your thinking today? Reflect on your research journey."
    },
    {
      icon: <Shield size={16} />,
      title: "Independent Learning Tips",
      desc: "Use AI as a constructive brainstorm partner or critic to refine your ideas, not as an easy shortcut to bypass effort."
    },
  ];

  return (
    <>
      <div>
        <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 text-sm font-medium px-4 py-2 rounded-full mb-5 border border-indigo-100">
          <Brain size={15} />
          Your Learning Path
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4" style={JKS}>
          Grow Your Skills Independently
        </h2>
        <p className="text-slate-500 text-lg mb-6 leading-relaxed">
          LearnWise helps you build critical thinking, reflection, and verification habits one purposeful activity at a time.
        </p>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.title} className="flex gap-4 rounded-[20px] border border-slate-200 bg-white p-4 hover:border-indigo-200 hover:shadow-sm transition-all">
              <div className="flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                {activity.icon}
              </div>
              <div>
                <div className="text-sm font-medium text-slate-900" style={JKS}>
                  {activity.title}
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                  {activity.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="overflow-hidden rounded-2xl border border-indigo-200 bg-white shadow-sm">
        <div className="flex items-center gap-3 border-b border-indigo-200 bg-indigo-50 p-4">
          <CheckCircle size={18} className="text-indigo-600" />
          <span className="text-sm font-semibold text-indigo-900" style={JKS}>Your Next Learning Step</span>
        </div>
        <div className="space-y-4 p-5">
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">Recommended Practice</p>
            <p className="mt-1 text-sm font-semibold text-slate-900" style={JKS}>Verify a claim before accepting it</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              Choose a claim from class, compare two sources, then write a one-sentence conclusion.
            </p>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">Reflection Prompt</p>
            <p className="mt-1 text-sm text-amber-900">How did checking sources affect your confidence in the information?</p>
          </div>
          <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
            <span className="font-medium text-green-700">Independent practice</span>
            <span className="text-slate-400">Estimated 10 min</span>
          </div>
        </div>
      </div>
    </>
  );
}

interface Props {
  onGetStarted: () => void;
  role: "student" | "teacher";
}

export function LandingPage({ onGetStarted, role }: Props) {
  const [sentGuidance, setSentGuidance] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">

      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-blue-50 border-b border-slate-200">
        <div className="absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full bg-indigo-100 opacity-40 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-blue-100 opacity-30 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 rounded-full px-4 py-1.5 mb-7 text-sm font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                Media &amp; Information Literacy Platform
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-bold leading-tight mb-6 text-slate-900" style={JKS}>
                Think Critically<br />
                Verify Information<br />
                <span className="text-indigo-600">Use AI Responsibly</span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 max-w-xl leading-relaxed">
                LearnWise is a Media and Information Literacy platform that helps Indonesian schools teach students how to think critically, verify sources, and use AI as a responsible learning tool.
              </p>
              <div className="flex flex-wrap gap-4">
                <button onClick={onGetStarted} className="flex items-center gap-2 bg-indigo-600 text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-indigo-700 transition-colors shadow-sm" style={JKS}>
                  Explore the Platform <ChevronRight size={18} />
                </button>
              </div>

              {/* UNESCO alignment badge */}
              <div className="mt-8 inline-flex items-center gap-2 text-xs text-slate-500 bg-white border border-slate-200 rounded-lg px-3 py-2">
                <span className="text-blue-500">🏛</span>
                Inspired by UNESCO Media and Information Literacy competencies
              </div>
            </motion.div>

            {/* Hero dashboard mockup */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="hidden lg:block">
              <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                {/* Top bar */}
                <div className="bg-indigo-600 px-5 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded bg-white/20 flex items-center justify-center text-white text-[10px] font-bold">LW</div>
                    <span className="text-white text-sm font-semibold" style={JKS}>{role === "student" ? "Rizky's Learning Journey" : "Classroom Insights"}</span>
                  </div>
                  <span className="text-xs bg-green-400/20 text-green-300 px-2 py-0.5 rounded-full font-medium">{role === "student" ? "Week 12 of 20" : "Class 11-IPA-1"}</span>
                </div>

                {role === "student" ? (
                  <div className="p-5 space-y-4">
                    <div className="bg-slate-50 border border-slate-100 rounded-xl p-4">
                      <div className="flex justify-between items-center mb-2"><span className="text-sm font-semibold text-slate-700" style={JKS}>Learning Independence</span><span className="text-sm font-bold text-indigo-600">78%</span></div>
                      <div className="h-2.5 bg-slate-200 rounded-full overflow-hidden"><div className="h-full w-[78%] bg-indigo-500 rounded-full" /></div>
                      <div className="flex justify-between text-xs text-slate-400 mt-1.5"><span>Independent thinking</span><span>22% AI-assisted</span></div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {[{ label: "Critical Thinking", val: 82, color: "bg-indigo-500", text: "text-indigo-600" }, { label: "Fact Verification", val: 74, color: "bg-green-500", text: "text-green-600" }, { label: "Media Literacy", val: 69, color: "bg-amber-400", text: "text-amber-600" }, { label: "Reflection", val: 91, color: "bg-purple-400", text: "text-purple-600" }].map((s) => (
                        <div key={s.label} className="bg-slate-50 border border-slate-100 rounded-lg p-3"><div className={`text-base font-bold ${s.text}`} style={JKS}>{s.val}</div><div className="text-[10px] text-slate-500 mt-0.5 leading-tight">{s.label}</div><div className="mt-1.5 h-1 bg-slate-200 rounded-full"><div className={`h-full ${s.color} rounded-full`} style={{ width: `${s.val}%` }} /></div></div>
                      ))}
                    </div>
                    <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-xl p-3"><span className="text-lg">🏅</span><div><div className="text-sm font-semibold text-amber-800" style={JKS}>Fact Checker milestone earned</div><div className="text-xs text-amber-600">Verified 10 sources independently this week</div></div></div>
                  </div>
                ) : (
                  <div className="p-5 space-y-4">
                    <div className="grid grid-cols-3 gap-3">
                      {[{ label: "Average MIL", value: "72", color: "text-indigo-600" }, { label: "Reflection", value: "82%", color: "text-amber-600" }, { label: "Engagement", value: "76%", color: "text-green-600" }].map((metric) => <div key={metric.label} className="rounded-lg border border-slate-100 bg-slate-50 p-3"><div className={`text-base font-bold ${metric.color}`} style={JKS}>{metric.value}</div><div className="mt-0.5 text-[10px] text-slate-500">{metric.label}</div></div>)}
                    </div>
                    <div className="rounded-xl border border-slate-100 bg-slate-50 p-4"><div className="mb-2 flex items-center justify-between"><span className="text-sm font-semibold text-slate-700" style={JKS}>Weekly Progress</span><span className="text-xs font-semibold text-green-600">+14 pts</span></div><div className="flex h-16 items-end gap-2">{[52, 60, 65, 71, 76].map((height, index) => <div key={index} className="flex-1 rounded-t bg-indigo-500" style={{ height: `${height}%` }} />)}</div><div className="mt-2 text-xs text-slate-400">Critical thinking growth across the class</div></div>
                    <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-3"><span className="text-lg">⚠️</span><div><div className="text-sm font-semibold text-red-800" style={JKS}>2 students need support</div><div className="text-xs text-red-600">Reflection and verification follow-up recommended</div></div></div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── PLATFORM STATS ── */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {PLATFORM_STATS.map((s, i) => (
              <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="text-center">
                <div className="text-3xl font-bold text-indigo-600 mb-1" style={JKS}>{s.value}</div>
                <div className="text-sm text-slate-500">{s.label}</div>
              </motion.div>
            ))}
          </div>
          <p className="text-center text-xs text-slate-400 mt-6 italic">LearnWise prototype · UNESCO Youth Hackathon 2026</p>
        </div>
      </section>

      {/* ── 1. THE CHALLENGE ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-red-50 text-red-600 text-sm font-medium px-4 py-2 rounded-full mb-5 border border-red-100">
            <AlertTriangle size={15} />
            The Challenge
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4" style={JKS}>
            Why Media &amp; Information Literacy Matters
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            As AI tools become widely available, a new set of challenges is emerging in classrooms that traditional approaches are not yet equipped to address.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {CHALLENGE_STATS.map((c, i) => (
            <motion.div key={c.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.12 }}
              className="bg-white border border-[#E2E8F0] rounded-2xl p-7 hover:shadow-sm transition-shadow">
              <div className="text-4xl mb-4">{c.emoji}</div>
              <div className="text-4xl font-bold text-red-600 mb-1" style={JKS}>{c.stat}</div>
              <div className="font-semibold text-slate-900 mb-2" style={JKS}>{c.label}</div>
              <p className="text-sm text-slate-500 leading-relaxed mb-2">{c.desc}</p>
              <span className="text-[10px] text-slate-400 italic">{c.source}</span>
            </motion.div>
          ))}
        </div>

        <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-10 text-center">
          <div className="text-4xl mb-5">💬</div>
          <blockquote className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4 leading-snug" style={JKS}>
            "The goal of education is not to fill a bucket, but to light a fire."
          </blockquote>
          <p className="text-slate-600 text-base max-w-xl mx-auto leading-relaxed">
            Media and Information Literacy gives students the tools to think critically about the information they consume and share, with or without AI.
          </p>
        </div>
      </section>

      {/* ── 2. WHY CURRENT AI TOOLS ARE NOT ENOUGH ── */}
      <section className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-700 text-sm font-medium px-4 py-2 rounded-full mb-5 border border-amber-100">
              <XCircle size={15} />
              Why Current Tools Fall Short
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4" style={JKS}>
              Most AI Tools Were Not Designed for Learning
            </h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">
              They were designed for speed and efficiency, not for developing the thinking skills that students need for life.
            </p>
          </div>

          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl overflow-hidden mb-8">
            <div className="grid grid-cols-2 border-b border-[#E2E8F0]">
              <div className="p-5 bg-slate-100 flex items-center gap-3">
                <XCircle size={18} className="text-red-500 flex-none" />
                <span className="font-semibold text-slate-700 text-sm" style={JKS}>Standard AI Assistants</span>
              </div>
              <div className="p-5 bg-indigo-600 flex items-center gap-3">
                <CheckCircle size={18} className="text-green-300 flex-none" />
                <span className="font-semibold text-white text-sm" style={JKS}>LearnWise</span>
              </div>
            </div>
            {COMPARISON_ROWS.map((row, i) => (
              <div key={i} className="grid grid-cols-2 border-b border-[#E2E8F0] last:border-b-0 hover:bg-indigo-50/30 transition-colors">
                <div className="p-4 flex items-center gap-3 border-r border-[#E2E8F0]">
                  <span className="w-5 h-5 rounded-full bg-red-100 text-red-500 flex-none flex items-center justify-center text-xs font-bold">✗</span>
                  <span className="text-sm text-slate-600">{row.traditional}</span>
                </div>
                <div className="p-4 flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex-none flex items-center justify-center text-xs font-bold">✓</span>
                  <span className="text-sm font-medium text-indigo-700">{row.learnwise}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-xl font-semibold text-slate-900" style={JKS}>
              LearnWise turns AI from an{" "}
              <span className="text-red-500">answer machine</span>{" "}into a{" "}
              <span className="text-indigo-600">thinking companion</span>.
            </p>
          </div>
        </div>
      </section>

      {/* ── 3. MIL ETHICS FRAMEWORK ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 text-sm font-medium px-4 py-2 rounded-full mb-5 border border-indigo-100">
            <Shield size={15} />
            MIL Framework for Responsible AI Use
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4" style={JKS}>
            A Clear Standard for Responsible Learning
          </h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            Not all uses of AI in education are equal. LearnWise gives students and teachers a shared language to make that distinction.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-green-50 border-2 border-green-200 rounded-3xl p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-green-500 flex items-center justify-center text-white text-xl">✓</div>
              <div>
                <div className="text-xs font-semibold text-green-600 uppercase tracking-widest mb-0.5">Encouraged</div>
                <h3 className="text-xl font-bold text-green-900" style={JKS}>Use AI to Learn</h3>
              </div>
            </div>
            <ul className="space-y-3">
              {[
                "Explain concepts you do not yet understand clearly",
                "Generate practice questions to test your knowledge",
                "Give feedback on a draft you have written yourself",
                "Offer alternative explanations until something clicks",
                "Help you find and evaluate sources for further reading",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-green-800">
                  <CheckCircle size={16} className="text-green-500 flex-none mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6 p-3 bg-green-100 border border-green-200 rounded-xl text-xs text-green-700 font-medium">
              Builds critical thinking, information literacy, and independent reasoning
            </div>
          </div>

          <div className="bg-red-50 border-2 border-red-200 rounded-3xl p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-red-500 flex items-center justify-center text-white text-xl">✗</div>
              <div>
                <div className="text-xs font-semibold text-red-500 uppercase tracking-widest mb-0.5">Not Recommended</div>
                <h3 className="text-xl font-bold text-red-900" style={JKS}>Do Not Replace Learning</h3>
              </div>
            </div>
            <ul className="space-y-3">
              {[
                "Submit work completed entirely by AI without your own contribution",
                "Write essays without personally engaging with the ideas",
                "Solve exam questions without understanding the method",
                "Accept AI responses without verifying the information",
                "Use AI as a replacement for developing your own reasoning",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-red-800">
                  <XCircle size={16} className="text-red-400 flex-none mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6 p-3 bg-red-100 border border-red-200 rounded-xl text-xs text-red-700 font-medium">
              Creates dependency, weakens reasoning, and undermines academic integrity
            </div>
          </div>
        </div>

        <div className="bg-indigo-50 border border-indigo-200 rounded-xl py-5 px-8 text-center">
          <p className="text-lg font-semibold text-indigo-900" style={JKS}>
            "Ask AI to think <em>with</em> you, not <em>instead</em> of you."
          </p>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3" style={JKS}>Built for Media &amp; Information Literacy Education</h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">A complete platform for students, teachers, and school administrators across Indonesia.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[20px] p-6 hover:shadow-sm transition-shadow">
                <div className={`w-10 h-10 rounded-xl ${f.bg} flex items-center justify-center mb-4`}>{f.icon}</div>
                <h3 className="font-semibold text-slate-900 mb-2" style={JKS}>{f.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3" style={JKS}>How it works</h2>
          <p className="text-slate-500 text-base max-w-lg mx-auto">Four steps to building stronger Media and Information Literacy habits.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {HOW_STEPS.map((step) => (
            <div key={step.num} className="text-center">
              <div className="w-12 h-12 rounded-xl bg-indigo-600 text-white flex items-center justify-center mx-auto mb-4 text-sm font-bold" style={JKS}>{step.num}</div>
              <h3 className="font-semibold text-slate-900 mb-2" style={JKS}>{step.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 4. IMPACT MEASUREMENT ── */}
      <section className="bg-slate-50 border-y border-slate-200 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 text-sm font-medium px-4 py-2 rounded-full mb-5 border border-indigo-200">
              <BarChart3 size={15} />
              Sample Classroom Data
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4" style={JKS}>
              Measuring What Actually Matters
            </h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">
              LearnWise surfaces learning indicators that go beyond test scores, tracking critical thinking, verification habits, and reflection.
            </p>
            <p className="text-xs text-slate-400 mt-2 italic">The following metrics represent a pilot simulation for illustrative purposes.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {MIL_METRICS.map((m, i) => (
              <motion.div key={m.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-sm transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${m.color}15`, color: m.color }}>
                    {m.icon}
                  </div>
                  <span className="text-xs font-semibold text-green-700 bg-green-100 px-2 py-1 rounded-full">{m.trend} example</span>
                </div>
                <div className="flex items-end gap-3 mb-4">
                  <CircleProgress pct={m.pct} color={m.color} />
                  <div>
                    <div className="text-xs text-slate-400 uppercase tracking-wider mb-1">Pilot data</div>
                    <div className="text-xs text-slate-500 leading-snug">Simulated term result</div>
                  </div>
                </div>
                <h3 className="font-semibold text-slate-900 text-sm mb-1" style={JKS}>{m.label}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{m.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Progress chart */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
              <div>
                <h3 className="font-bold text-slate-900 text-lg" style={JKS}>Sample Classroom Progress</h3>
                <p className="text-slate-500 text-sm mt-0.5">Independent thinking vs. AI-assisted work over 6 weeks</p>
                <p className="text-xs text-slate-400 mt-0.5">Pilot simulation · Class 11-IPA-1</p>
              </div>
              <div className="flex gap-4 text-xs text-slate-500">
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-indigo-500 inline-block" />Student Work</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-slate-200 inline-block" />AI-Assisted</span>
              </div>
            </div>
            <div className="flex items-end gap-3 h-32">
              {[
                { wk: "Wk 8", h: 52 }, { wk: "Wk 9", h: 60 }, { wk: "Wk 10", h: 65 },
                { wk: "Wk 11", h: 71 }, { wk: "Wk 12", h: 76 }, { wk: "Wk 13", h: 83 },
              ].map((d) => (
                <div key={d.wk} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full flex flex-col h-24">
                    <div className="w-full bg-slate-200" style={{ height: `${100 - d.h}%` }} />
                    <div className="w-full rounded-t bg-indigo-500 transition-all" style={{ height: `${d.h}%` }} />
                  </div>
                  <span className="text-[10px] text-slate-400">{d.wk}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 mt-4 pt-4 border-t border-slate-100">
              <TrendingUp size={16} className="text-green-500" />
              <span className="text-sm text-green-700 font-medium">Student contribution grew from 52% to 83% over 6 weeks in this pilot example.</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. TEACHER GUIDANCE / STUDENT PREVIEW ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {role === "student" ? (
            <StudentLandingPreview />
          ) : (
            <>
              <div>
                <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-700 text-sm font-medium px-4 py-2 rounded-full mb-5 border border-amber-100">
                  <AlertTriangle size={15} />
                  Teacher Guidance System
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4" style={JKS}>
                  Teacher Guidance
                </h2>
                <p className="text-slate-500 text-lg mb-6 leading-relaxed">
                  When a student's learning independence drops below a healthy level, LearnWise alerts the teacher and suggests practical, evidence-based next steps.
                </p>
                <div className="space-y-4">
                  {[
                    { icon: "💪", title: "Encourage Independent Problem Solving", desc: "Assign problems that students must attempt on their own for at least 30 minutes before turning to any assistance." },
                    { icon: "📓", title: "Assign Reflection Exercises", desc: "Ask students to write down their thinking process before and after using AI, making the reasoning visible and teachable." },
                    { icon: "🔍", title: "Guide Structured Information Verification", desc: "Replace open-ended AI access with specific source-checking tasks designed to build verification skills." },
                  ].map((a) => (
                    <div key={a.title} className="flex gap-4 p-4 bg-white border border-[#E2E8F0] rounded-[20px] hover:border-indigo-200 hover:shadow-sm transition-all">
                      <div className="text-xl flex-none">{a.icon}</div>
                      <div>
                        <div className="font-medium text-slate-900 text-sm mb-0.5" style={JKS}>{a.title}</div>
                        <p className="text-xs text-slate-500 leading-relaxed">{a.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Guidance mockup */}
              <div className="bg-white border border-[#E2E8F0] rounded-2xl shadow-sm overflow-hidden">
                <div className="bg-amber-50 border-b border-amber-200 p-4 flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                  <span className="font-semibold text-amber-800 text-sm" style={JKS}>3 Students Need Support</span>
                  <span className="ml-auto text-xs text-amber-600 bg-amber-100 px-2 py-0.5 rounded-full font-medium">Needs Attention</span>
                </div>
                <div className="p-5 space-y-4">
                  {AT_RISK_STUDENTS.map((s) => (
                    <div key={s.name} className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-xs font-bold">
                            {s.name.split(" ").map((n: string) => n[0]).join("")}
                          </div>
                          <div>
                            <div className="font-medium text-slate-900 text-sm">{s.name}</div>
                            <div className="text-xs text-red-500 font-medium">AI Reliance: {s.dependency}%</div>
                          </div>
                        </div>
                        <span className="text-xs bg-red-50 text-red-600 border border-red-200 px-2 py-0.5 rounded-full font-medium">At Risk</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                        <span>MIL Score:</span>
                        <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                          <div className="h-full bg-red-400 rounded-full" style={{ width: `${s.score}%` }} />
                        </div>
                        <span className="font-semibold text-red-600 w-6">{s.score}</span>
                      </div>
                      <div className="flex gap-2 mt-3">
                        <button
                          onClick={() => setSentGuidance(sentGuidance === s.name ? null : s.name)}
                          className={`flex-1 text-xs py-1.5 rounded-lg font-medium transition-colors ${sentGuidance === s.name ? "bg-green-600 text-white" : "bg-indigo-600 text-white hover:bg-indigo-700"}`}
                          style={JKS}
                        >
                          {sentGuidance === s.name ? "✓ Guidance Sent" : "Send Guidance"}
                        </button>
                        <button disabled className="text-xs border border-[#E2E8F0] text-slate-400 px-3 py-1.5 rounded-lg cursor-not-allowed opacity-60">
                          View Profile
                        </button>
                      </div>
                    </div>
                  ))}
                  <div className="text-center pt-1">
                    <div className="text-xs text-slate-400 flex items-center justify-center gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                      5 students in healthy zone · 2 in moderate range
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {/* ── 6. GLOBAL IMPACT ── */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 text-sm font-medium px-4 py-2 rounded-full mb-5 border border-green-100">
              <Globe size={15} />
              Global Reach
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4" style={JKS}>
              Designed for Every Classroom
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">
              LearnWise is built to adapt across institution types, age groups, languages, and learning contexts, starting from Indonesia.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {GLOBAL_CONTEXTS.map((g, i) => (
              <motion.div key={g.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                className={`border-2 rounded-2xl p-6 text-center ${g.color}`}>
                <div className="flex justify-center mb-4">{g.icon}</div>
                <h3 className="font-semibold mb-2 text-slate-900" style={JKS}>{g.label}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{g.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-100 rounded-3xl p-8 lg:p-12 grid lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2">
              <h3 className="text-2xl font-bold text-slate-900 mb-3" style={JKS}>Learning Outcomes Aligned with UNESCO</h3>
              <p className="text-slate-600 leading-relaxed mb-5">
                LearnWise supports UNESCO's Education 2030 framework by developing students' critical thinking, digital literacy, and ethical reasoning: competencies essential for responsible global citizenship.
              </p>
              <p className="text-xs text-slate-400 italic mb-4">Inspired by UNESCO Media and Information Literacy competencies. This is an independent educational project and does not imply official UNESCO endorsement.</p>
              <div className="flex flex-wrap gap-2">
                {["Critical Thinking", "Digital Literacy", "Responsible AI Use", "Lifelong Learning", "Global Citizenship", "Reflective Practice", "Information Verification"].map((tag) => (
                  <span key={tag} className="text-xs bg-indigo-100 text-indigo-700 px-3 py-1.5 rounded-full font-medium border border-indigo-200">{tag}</span>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <div className="text-[10px] font-semibold text-indigo-500 uppercase tracking-widest mb-1 text-center" style={JKS}>
                Projected Global Impact
              </div>
              {[
                { label: "Target Countries", val: "18+", desc: "Designed for adaptation across multiple education systems worldwide." },
                { label: "Planned Languages", val: "12", desc: "Localization roadmap for multilingual learning environments." },
                { label: "Potential Institutions", val: "620+", desc: "Schools, universities, and education organizations for future pilot programs." },
              ].map((s) => (
                <div key={s.label} className="bg-white border border-indigo-100 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-slate-700" style={JKS}>{s.label}</span>
                    <span className="font-bold text-indigo-600" style={JKS}>{s.val}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-snug">{s.desc}</p>
                </div>
              ))}
              <p className="text-[10px] text-slate-400 text-center leading-relaxed pt-1">
                Figures represent implementation goals and scalability<br />projections for future deployment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── EXPECTED LEARNING OUTCOMES ── */}
      <section className="bg-slate-50 border-y border-slate-200 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 text-sm font-medium px-4 py-2 rounded-full mb-5 border border-indigo-100">
              <GraduationCap size={15} />
              MIL Learning Journey
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-3" style={JKS}>Expected Learning Outcomes</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">How LearnWise develops Media and Information Literacy competencies in students, based on UNESCO's MIL framework.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {MIL_OUTCOMES.map((o) => (
              <div key={o.title} className={`border-2 ${o.color} rounded-2xl p-6 hover:shadow-sm transition-shadow`}>
                <div className="text-3xl mb-4">{o.emoji}</div>
                <h3 className={`font-bold text-sm mb-2 ${o.badge}`} style={JKS}>{o.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{o.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-slate-400 mt-8 italic">Outcomes align with UNESCO Media and Information Literacy competency framework. This is an independent educational project.</p>
        </div>
      </section>

      {/* ── 7. FINAL MESSAGE ── */}
      <section className="bg-white border-t border-slate-200 py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* UNESCO-inspired decorative line */}
          <div className="flex items-center justify-center gap-3 mb-10">
            <div className="w-8 h-0.5 bg-indigo-200 rounded-full" />
            <div className="w-2 h-2 rounded-full bg-indigo-400" />
            <div className="w-16 h-0.5 bg-indigo-400 rounded-full" />
            <div className="w-2 h-2 rounded-full bg-indigo-400" />
            <div className="w-8 h-0.5 bg-indigo-200 rounded-full" />
          </div>

          <div className="text-5xl mb-8">🎓</div>
          <h2 className="text-4xl sm:text-5xl font-bold leading-tight mb-6 text-slate-900" style={JKS}>
            Education is about learning to think,<br />
            <span className="text-indigo-600">not just learning to ask.</span>
          </h2>
          <p className="text-slate-600 text-lg mb-4 leading-relaxed max-w-xl mx-auto">
            Media and Information Literacy is not a subject. It is a foundation for every subject, and for life in a world shaped by information.
          </p>
          <p className="text-slate-500 text-base mb-12 leading-relaxed max-w-xl mx-auto">
            LearnWise helps Indonesian students and teachers build that foundation together, one reflection at a time.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={onGetStarted}
              className="flex items-center justify-center gap-2 bg-indigo-600 text-white font-semibold px-10 py-4 rounded-xl text-base hover:bg-indigo-700 transition-colors shadow-sm"
              style={JKS}
            >
              Start Learning <ChevronRight size={20} />
            </button>
            <button
              onClick={onGetStarted}
              className="flex items-center justify-center gap-2 border border-slate-300 text-slate-700 font-medium px-10 py-4 rounded-xl hover:border-indigo-400 hover:text-indigo-700 transition-colors"
            >
              For Teachers
            </button>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-6 max-w-sm mx-auto">
            {[
              { val: "Free", label: "For Schools" },
              { val: "5 min", label: "Setup Time" },
              { val: "Open", label: "Source Framework" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl font-bold text-slate-900 mb-0.5" style={JKS}>{s.val}</div>
                <div className="text-xs text-slate-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-slate-900 text-slate-400 pt-14 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Brand column */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white text-xs font-bold">LW</div>
                <span className="font-bold text-white" style={JKS}>LearnWise</span>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed mb-4">
                A Media and Information Literacy platform that helps Indonesian schools teach students to think critically, verify information, and use AI responsibly.
              </p>
              <div className="inline-flex items-center gap-1.5 text-xs text-slate-500 bg-slate-800 px-3 py-1.5 rounded-lg">
                <span className="text-blue-400">🏛</span>
                UNESCO Youth Hackathon 2026
              </div>
            </div>

            {/* Platform links */}
            <div>
              <h4 className="text-white font-semibold text-sm mb-4" style={JKS}>Platform</h4>
              <ul className="space-y-2.5 text-sm">
                {["MIL Learning Modules", "Student Dashboard", "Teacher Insights", "Responsible Use Guide", "Reflection Journal", "Learning Milestones"].map((link) => (
                  <li key={link}>
                    <span className="text-slate-400 hover:text-slate-200 cursor-default transition-colors">{link}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="text-white font-semibold text-sm mb-4" style={JKS}>Resources</h4>
              <ul className="space-y-2.5 text-sm">
                {["Lesson Plans", "Classroom Activities", "Case Studies", "Guides &amp; Worksheets", "MIL Framework Documentation", "Teacher Handbook"].map((link) => (
                  <li key={link}>
                    <span className="text-slate-400 hover:text-slate-200 cursor-default transition-colors">{link}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* About */}
            <div>
              <h4 className="text-white font-semibold text-sm mb-4" style={JKS}>About</h4>
              <ul className="space-y-2.5 text-sm">
                {["About LearnWise", "UNESCO MIL Alignment", "Educational Use", "Contact", "Privacy Policy", "Terms of Use"].map((link) => (
                  <li key={link}>
                    <span className="text-slate-400 hover:text-slate-200 cursor-default transition-colors">{link}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left">
                <p className="text-slate-500 text-sm">"Learn with AI, think for yourself."</p>
                <p className="text-slate-600 text-xs mt-1">
                  © 2026 LearnWise. Submitted to UNESCO Youth Hackathon 2026. Built for students who think for themselves.
                </p>
              </div>
              <div className="flex items-center gap-2 bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-xs text-slate-400">
                <span>⚠️</span>
                <span>Prototype Notice: This is a high-fidelity educational prototype. All data shown is simulated for demonstration purposes.</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

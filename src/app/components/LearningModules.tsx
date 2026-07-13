import { useState } from "react";
import { CheckCircle, Clock, ChevronDown, ChevronUp, Star, BookOpen, Play, Users, Eye, X } from "lucide-react";

const JKS = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

const MODULES = [
  {
    id: 1,
    title: "Digital Literacy Foundations",
    desc: "Understand digital ecosystems, how information flows online, and the principles of responsible digital participation.",
    status: "completed",
    duration: "25 min",
    xp: 150,
    progress: 100,
    emoji: "📱",
    color: "indigo",
    lessons: [
      "How digital media ecosystems work",
      "Understanding information quality and credibility",
      "Digital rights and responsibilities",
      "Online participation and communication norms",
    ],
  },
  {
    id: 2,
    title: "Fact Verification & Sources",
    desc: "Learn systematic techniques for verifying claims, evaluating sources, and spotting misinformation in the digital age.",
    status: "completed",
    duration: "30 min",
    xp: 200,
    progress: 100,
    emoji: "🔍",
    color: "cyan",
    lessons: [
      "Cross-referencing information across multiple sources",
      "Identifying reliable vs. unreliable sources",
      "Reverse image search and content verification",
      "Fact-checking methodology",
    ],
  },
  {
    id: 3,
    title: "Critical Thinking with AI",
    desc: "Develop skills to critically assess AI-generated content and use AI as a thinking partner rather than an answer machine.",
    status: "completed",
    duration: "35 min",
    xp: 250,
    progress: 100,
    emoji: "🤖",
    color: "purple",
    lessons: [
      "Understanding how AI language models work",
      "Identifying AI errors and hallucinations",
      "Using AI for learning, not shortcuts",
      "Maintaining intellectual independence with AI tools",
    ],
  },
  {
    id: 4,
    title: "Media Bias & Misinformation",
    desc: "Recognize cognitive biases, media framing techniques, and strategies for balanced information consumption.",
    status: "completed",
    duration: "30 min",
    xp: 200,
    progress: 100,
    emoji: "⚖️",
    color: "amber",
    lessons: [
      "Types of cognitive bias and how they affect judgment",
      "Media framing and narrative techniques",
      "Identifying propaganda and misleading content",
      "Strategies for balanced information intake",
    ],
  },
  {
    id: 5,
    title: "Citation & Academic Integrity",
    desc: "Master ethical information use, proper attribution, and the principles that protect academic honesty.",
    status: "in-progress",
    duration: "25 min",
    xp: 150,
    progress: 60,
    emoji: "📝",
    color: "green",
    lessons: [
      "Why attribution matters in academic work",
      "Citation formats and when to use them",
      "What counts as plagiarism (including AI-assisted)",
      "Building a personal research ethics framework",
    ],
  },
  {
    id: 6,
    title: "Digital Citizenship",
    desc: "Explore what it means to participate ethically in digital communities and uphold shared values online.",
    status: "locked",
    duration: "30 min",
    xp: 200,
    progress: 0,
    emoji: "🌐",
    color: "rose",
    lessons: [
      "Ethical norms in online spaces",
      "Digital empathy and responsible communication",
      "Protecting personal data and privacy",
      "Contributing positively to digital communities",
    ],
  },
];

const COLOR_MAP: Record<string, { badge: string; border: string; bg: string; text: string; progress: string; btn: string }> = {
  indigo: { badge: "bg-indigo-100 text-indigo-700", border: "border-indigo-200", bg: "bg-indigo-50", text: "text-indigo-700", progress: "bg-indigo-500", btn: "bg-indigo-600 hover:bg-indigo-700" },
  cyan:   { badge: "bg-cyan-100 text-cyan-700",     border: "border-cyan-200",   bg: "bg-cyan-50",   text: "text-cyan-700",   progress: "bg-cyan-500",   btn: "bg-cyan-600 hover:bg-cyan-700"   },
  purple: { badge: "bg-purple-100 text-purple-700", border: "border-purple-200", bg: "bg-purple-50", text: "text-purple-700", progress: "bg-purple-500", btn: "bg-purple-600 hover:bg-purple-700"},
  amber:  { badge: "bg-amber-100 text-amber-700",   border: "border-amber-200",  bg: "bg-amber-50",  text: "text-amber-700",  progress: "bg-amber-500",  btn: "bg-amber-500 hover:bg-amber-600"  },
  green:  { badge: "bg-green-100 text-green-700",   border: "border-green-200",  bg: "bg-green-50",  text: "text-green-700",  progress: "bg-green-500",  btn: "bg-green-600 hover:bg-green-700"  },
  rose:   { badge: "bg-rose-100 text-rose-700",     border: "border-rose-200",   bg: "bg-rose-50",   text: "text-rose-700",   progress: "bg-rose-400",   btn: "bg-rose-500 hover:bg-rose-600"    },
};

type LearningModulesProps = { role?: "student" | "teacher" };

export function LearningModules({ role = "student" }: LearningModulesProps) {
  return role === "teacher" ? <TeacherLearningModules /> : <StudentLearningModules />;
}

function StudentLearningModules() {
  const [expanded, setExpanded] = useState<number | null>(5);
  const [activeModule, setActiveModule] = useState<(typeof MODULES)[number] | null>(null);

  const completed  = MODULES.filter((m) => m.status === "completed").length;
  const inProgress = MODULES.filter((m) => m.status === "in-progress").length;
  const totalXP    = MODULES.filter((m) => m.status === "completed").reduce((a, m) => a + m.xp, 0);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {activeModule && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4" onClick={() => setActiveModule(null)}>
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl" onClick={(event) => event.stopPropagation()}>
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">Learning session</p>
                <h2 className="mt-1 font-bold text-slate-900" style={JKS}>{activeModule.title}</h2>
              </div>
              <button onClick={() => setActiveModule(null)} className="text-slate-400 hover:text-slate-600" aria-label="Close learning session"><X size={20} /></button>
            </div>
            <p className="text-sm leading-relaxed text-slate-600">Your lesson is ready. Continue with the guided activities, then record a short reflection on what you verified and learned.</p>
            <button onClick={() => setActiveModule(null)} className="mt-5 w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700" style={JKS}>Begin Activity</button>
          </div>
        </div>
      )}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900" style={JKS}>Media & Information Literacy Modules</h1>
        <p className="text-slate-500 mt-1">Interactive lessons for critical thinking, media literacy, and responsible AI use.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { icon: <CheckCircle size={18} className="text-green-600" />, label: "Completed",   value: `${completed} / ${MODULES.length}`, bg: "bg-green-50",  border: "border-green-200"  },
          { icon: <Play size={18} className="text-indigo-600" />,       label: "In Progress", value: inProgress,                         bg: "bg-indigo-50", border: "border-indigo-200" },
          { icon: <Star size={18} className="text-amber-500" />,        label: "XP Earned",   value: `${totalXP.toLocaleString()} pts`,  bg: "bg-amber-50",  border: "border-amber-200"  },
        ].map((s) => (
          <div key={s.label} className={`${s.bg} border ${s.border} rounded-2xl p-5`}>
            <div className="flex items-center gap-2 mb-1">{s.icon}<span className="text-xs text-slate-500">{s.label}</span></div>
            <div className="text-xl font-bold text-slate-900" style={JKS}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Module list */}
      <div className="space-y-4">
        {MODULES.map((mod) => {
          const c = COLOR_MAP[mod.color];
          const isExpanded = expanded === mod.id;
          const isLocked = mod.status === "locked";

          return (
            <div
              key={mod.id}
              className={`bg-white border-2 rounded-2xl overflow-hidden transition-all duration-300 ${isExpanded ? c.border : "border-[#E2E8F0]"} ${isLocked ? "opacity-60" : ""}`}
            >
              <button
                className="w-full flex items-center gap-4 p-5 text-left"
                onClick={() => !isLocked && setExpanded(isExpanded ? null : mod.id)}
                disabled={isLocked}
              >
                <div className={`flex-none w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${c.bg}`}>
                  {mod.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-slate-900" style={JKS}>{mod.title}</span>
                    {mod.status === "completed"   && <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">✓ Completed</span>}
                    {mod.status === "in-progress" && <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-semibold">In Progress</span>}
                    {mod.status === "locked"      && <span className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full font-semibold">🔒 Locked</span>}
                  </div>
                  <p className="text-sm text-slate-500 mt-0.5 line-clamp-1">{mod.desc}</p>
                  <div className="flex items-center gap-4 mt-2 flex-wrap">
                    <span className="flex items-center gap-1 text-xs text-slate-400"><Clock size={12} />{mod.duration}</span>
                    <span className="flex items-center gap-1 text-xs text-slate-400"><Star size={12} className="text-amber-400" />+{mod.xp} XP</span>
                    {mod.status === "in-progress" && (
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${c.progress}`} style={{ width: `${mod.progress}%` }} />
                        </div>
                        <span className="text-xs text-slate-400">Progress {mod.progress}%</span>
                      </div>
                    )}
                  </div>
                </div>
                {!isLocked && (
                  <div className="text-slate-400 flex-none">
                    {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </div>
                )}
              </button>

              {isExpanded && (
                <div className={`border-t border-[#E2E8F0] px-5 pb-5 pt-4 ${c.bg}`}>
                  <p className="text-sm text-slate-600 mb-4">{mod.desc}</p>
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <BookOpen size={14} className={c.text} />
                      <span className="text-xs font-semibold text-slate-700 uppercase tracking-wider">What You'll Learn</span>
                    </div>
                    <ul className="space-y-1.5">
                      {mod.lessons.map((l) => (
                        <li key={l} className="flex items-center gap-2 text-sm text-slate-700">
                          <span className={`w-1.5 h-1.5 rounded-full flex-none ${c.progress}`} />
                          {l}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${c.badge}`}>
                      Counts toward MIL Score
                    </span>
                    <button onClick={() => setActiveModule(mod)} className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white transition-colors ${c.btn}`}>
                      {mod.status === "completed"   && <><CheckCircle size={14} />Review Module</>}
                      {mod.status === "in-progress" && <><Play size={14} />Continue Learning</>}
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

const CLASS_PROGRESS = [88, 75, 61, 54, 40, 28];

function TeacherLearningModules() {
  const [previewModule, setPreviewModule] = useState<(typeof MODULES)[number] | null>(null);
  const supportCount = CLASS_PROGRESS.filter((progress) => progress < 50).length;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {previewModule && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4" onClick={() => setPreviewModule(null)}>
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl" onClick={(event) => event.stopPropagation()}>
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">Student module preview</p>
                <h2 className="mt-1 font-bold text-slate-900" style={JKS}>{previewModule.title}</h2>
              </div>
              <button onClick={() => setPreviewModule(null)} className="text-slate-400 hover:text-slate-600" aria-label="Close module preview"><X size={20} /></button>
            </div>
            <p className="text-sm text-slate-600">{previewModule.desc}</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-700">
              {previewModule.lessons.map((lesson) => <li key={lesson} className="flex gap-2"><span className="text-indigo-500">•</span>{lesson}</li>)}
            </ul>
            <button onClick={() => setPreviewModule(null)} className="mt-5 w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700" style={JKS}>Close Preview</button>
          </div>
        </div>
      )}

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900" style={JKS}>Curriculum Management</h1>
        <p className="mt-1 text-slate-500">Monitor classroom progress and preview the MIL learning experience for your students.</p>
        <p className="mt-1 text-xs text-slate-400">Pilot Simulation Data</p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8 lg:grid-cols-4">
        {[
          { label: "Published Modules", value: "6", icon: <BookOpen size={18} className="text-indigo-600" />, bg: "bg-indigo-50", border: "border-indigo-200" },
          { label: "Class Completion", value: "58%", icon: <Users size={18} className="text-green-600" />, bg: "bg-green-50", border: "border-green-200" },
          { label: "Active This Week", value: "8", icon: <Play size={18} className="text-amber-600" />, bg: "bg-amber-50", border: "border-amber-200" },
          { label: "Modules Needing Support", value: `${supportCount}`, icon: <Star size={18} className="text-rose-600" />, bg: "bg-rose-50", border: "border-rose-200" },
        ].map((stat) => (
          <div key={stat.label} className={`${stat.bg} border ${stat.border} rounded-2xl p-5`}>
            <div className="mb-2">{stat.icon}</div><div className="text-xl font-bold text-slate-900" style={JKS}>{stat.value}</div><div className="text-xs text-slate-500">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        {MODULES.map((module, index) => {
          const progress = CLASS_PROGRESS[index];
          const color = COLOR_MAP[module.color];
          return (
            <div key={module.id} className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className={`flex h-12 w-12 flex-none items-center justify-center rounded-xl text-2xl ${color.bg}`}>{module.emoji}</div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2"><h2 className="font-semibold text-slate-900" style={JKS}>{module.title}</h2><span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${color.badge}`}>{module.status === "locked" ? "Scheduled" : "Published"}</span></div>
                  <p className="mt-1 text-sm text-slate-500">{module.desc}</p>
                  <div className="mt-3 flex items-center gap-3"><div className="h-2 flex-1 max-w-xs overflow-hidden rounded-full bg-slate-100"><div className={`h-full rounded-full ${color.progress}`} style={{ width: `${progress}%` }} /></div><span className="text-xs font-semibold text-slate-600">{progress}% class completion</span></div>
                </div>
                <button onClick={() => setPreviewModule(module)} className="flex flex-none items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2.5 text-sm font-semibold text-indigo-700 transition-colors hover:bg-indigo-100" style={JKS}><Eye size={15} />Preview Student Module</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

import { useState } from "react";
import { Flame, CheckCircle, Clock } from "lucide-react";

const JKS = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

const QUESTIONS = [
  {
    key: "goal",
    prompt: "What was your main learning goal today, and how did you approach it?",
    placeholder: "Describe your intention and the steps you actually took...",
    timeHint: "3–5 min",
  },
  {
    key: "ai",
    prompt: "How did you use AI assistance today? Was it helpful or did it create dependency?",
    placeholder: "Be honest about when you used AI and whether it supported or replaced your own thinking...",
    timeHint: "3–5 min",
  },
  {
    key: "verified",
    prompt: "Did you verify the information you encountered? How did you check its accuracy?",
    placeholder: "Describe the sources you cross-referenced and how you confirmed the information was reliable...",
    timeHint: "2–4 min",
  },
  {
    key: "next",
    prompt: "What will you do differently in your next learning session?",
    placeholder: "Think about one concrete change you can make to improve your independence and critical thinking...",
    timeHint: "2–3 min",
  },
];

const PAST_ENTRIES = [
  {
    week: 3,
    answers: [
      { q: "Main learning goal", a: "My goal was to understand how media framing affects public perception. I read two articles on the same event from different outlets and compared the language and emphasis used." },
      { q: "AI usage", a: "I asked AI to explain what 'agenda-setting theory' means. I found it helpful, but I made sure to read the original academic definition afterward to verify the explanation." },
      { q: "Verification", a: "I checked three different sources including a peer-reviewed article from the school library database. All three confirmed the same core facts, which gave me more confidence in my conclusion." },
      { q: "Next time", a: "I want to try spending the first 15 minutes working without AI to build my own initial understanding before using AI as a check." },
    ],
    milScore: 78,
    aiUsage: 35,
    completed: true,
  },
  {
    week: 2,
    answers: [
      { q: "Main learning goal", a: "I wanted to understand how to evaluate the credibility of online sources. I found it harder than expected because some unreliable sites look very professional." },
      { q: "AI usage", a: "I relied on AI more than I intended. I asked it to summarize articles for me instead of reading them myself. I realized this meant I was missing important details and context." },
      { q: "Verification", a: "I only verified one of the four sources I used. I need to build the habit of checking all key claims, not just the ones I'm unsure about." },
      { q: "Next time", a: "I will read at least two paragraphs of every source myself before asking AI for a summary. I also want to practice using the SIFT method more consistently." },
    ],
    milScore: 69,
    aiUsage: 58,
    completed: true,
  },
];

export function ReflectionJournal() {
  const [activeTab, setActiveTab] = useState<"new" | "past">("new");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const answeredCount = Object.values(answers).filter((v) => v.trim().length > 0).length;
  const totalChars    = Object.values(answers).reduce((a, v) => a + v.length, 0);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900" style={JKS}>Reflection Journal</h1>
          <p className="text-slate-500 mt-1">Rizky Pratama · Take a moment to reflect on your learning process today.</p>
        </div>
        <div className="flex items-center gap-2 bg-orange-50 border border-orange-200 rounded-xl px-4 py-2">
          <Flame size={18} className="text-orange-500" />
          <span className="font-semibold text-orange-700" style={JKS}>14 Day Learning Streak</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {(["new", "past"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${activeTab === tab ? "bg-indigo-600 text-white" : "bg-white border border-[#E2E8F0] text-slate-600 hover:bg-slate-50"}`}
            style={JKS}
          >
            {tab === "new" ? "New Entry" : "Past Entries"}
          </button>
        ))}
      </div>

      {activeTab === "new" && (
        <div>
          {submitted ? (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
              <CheckCircle size={48} className="text-green-500 mx-auto mb-4" />
              <h2 className="text-xl font-bold text-green-900 mb-2" style={JKS}>Reflection Saved!</h2>
              <p className="text-green-700 mb-2">Your journal entry for today has been recorded.</p>
              <p className="text-green-600 font-semibold">+30 XP earned</p>
              <button
                onClick={() => { setSubmitted(false); setAnswers({}); }}
                className="mt-6 px-6 py-2.5 bg-green-600 text-white rounded-xl text-sm font-semibold hover:bg-green-700 transition-colors"
                style={JKS}
              >
                Write Another Entry
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {QUESTIONS.map((q, i) => (
                <div key={q.key} className="bg-white border border-[#E2E8F0] rounded-2xl p-5">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex items-start gap-3">
                      <span className="flex-none w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center">{i + 1}</span>
                      <p className="text-sm font-semibold text-slate-800" style={JKS}>{q.prompt}</p>
                    </div>
                    <span className="flex items-center gap-1 text-xs text-slate-400 flex-none">
                      <Clock size={11} />{q.timeHint}
                    </span>
                  </div>
                  <textarea
                    rows={4}
                    className="w-full text-sm text-slate-700 bg-slate-50 rounded-xl p-3 border border-slate-200 resize-none focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all placeholder:text-slate-400"
                    placeholder={q.placeholder}
                    value={answers[q.key] ?? ""}
                    onChange={(e) => setAnswers((prev) => ({ ...prev, [q.key]: e.target.value }))}
                  />
                  {(answers[q.key]?.length ?? 0) > 80 && (
                    <div className="flex items-center gap-1 mt-1.5 text-xs text-green-600">
                      <CheckCircle size={11} />
                      <span>Good response</span>
                    </div>
                  )}
                </div>
              ))}

              <div className="flex items-center justify-between pt-2 flex-wrap gap-3">
                <div className="text-xs text-slate-400">
                  <span className="font-semibold text-slate-600">{answeredCount}</span> of {QUESTIONS.length} questions answered · {totalChars} characters
                </div>
                <button
                  onClick={() => answeredCount >= 2 && setSubmitted(true)}
                  disabled={answeredCount < 2}
                  className={`px-6 py-3 rounded-xl font-semibold text-sm transition-colors ${answeredCount >= 2 ? "bg-indigo-600 text-white hover:bg-indigo-700" : "bg-slate-100 text-slate-400 cursor-not-allowed"}`}
                  style={JKS}
                >
                  Save Reflection (+30 XP)
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === "past" && (
        <div className="space-y-6">
          {PAST_ENTRIES.map((entry) => (
            <div key={entry.week} className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#E2E8F0] bg-slate-50">
                <div>
                  <h3 className="font-semibold text-slate-900" style={JKS}>Week {entry.week} Reflection</h3>
                  <div className="flex items-center gap-3 mt-0.5 text-xs text-slate-400">
                    <span>MIL Score: <span className="font-bold text-indigo-700">{entry.milScore}</span></span>
                    <span>AI Reliance: <span className="font-bold text-amber-600">{entry.aiUsage}%</span></span>
                  </div>
                </div>
                {entry.completed && (
                  <span className="flex items-center gap-1 text-xs text-green-700 font-semibold bg-green-50 border border-green-200 px-2.5 py-1 rounded-full">
                    <CheckCircle size={11} />Completed
                  </span>
                )}
              </div>
              <div className="divide-y divide-slate-50">
                {entry.answers.map((a, i) => (
                  <div key={i} className="px-5 py-4">
                    <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-1">{a.q}</p>
                    <p className="text-sm text-slate-700 leading-relaxed">{a.a}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

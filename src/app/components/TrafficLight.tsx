import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const JKS = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

const ZONES = [
  {
    id: "green",
    label: "Green Zone",
    sublabel: "Recommended Use",
    emoji: "🟢",
    color: "#22C55E",
    bg: "bg-green-50",
    border: "border-green-200",
    textColor: "text-green-800",
    lightBg: "#DCFCE7",
    items: [
      { icon: "💡", title: "Generating Ideas", desc: "Use AI to brainstorm a wide range of ideas, then evaluate and select the best ones using your own judgment." },
      { icon: "📖", title: "Understanding Concepts", desc: "Ask AI to explain a difficult concept, then restate the explanation in your own words to test your understanding." },
      { icon: "✍️", title: "Getting Feedback", desc: "Submit a draft you wrote yourself first, then use AI to identify areas for improvement, not to rewrite it for you." },
      { icon: "🎓", title: "Learning New Topics", desc: "Use AI as a patient tutor that can explain topics from multiple angles until you truly understand them." },
      { icon: "🔍", title: "Finding Learning Resources", desc: "Ask AI to suggest books, articles, or videos on a topic, then evaluate those sources yourself." },
    ],
  },
  {
    id: "yellow",
    label: "Yellow Zone",
    sublabel: "Use With Caution",
    emoji: "🟡",
    color: "#F59E0B",
    bg: "bg-amber-50",
    border: "border-amber-200",
    textColor: "text-amber-800",
    lightBg: "#FEF9C3",
    items: [
      { icon: "📄", title: "Summarizing Articles", desc: "Getting a summary is fine, but always read the original source. Summaries can miss nuance or contain errors." },
      { icon: "🗂️", title: "Creating an Outline", desc: "Use an AI-generated outline as a starting point only. Reorganize it, add your own ideas, and make the structure truly yours." },
      { icon: "📝", title: "Fixing Grammar", desc: "Grammar checking is helpful, but understand WHY the correction was made. Don't let AI rewrite your voice." },
      { icon: "✏️", title: "Polishing a Draft", desc: "Use AI to refine a draft you already wrote yourself. Review every suggestion critically. AI doesn't know your original intent." },
    ],
  },
  {
    id: "red",
    label: "Red Zone",
    sublabel: "Not Recommended",
    emoji: "🔴",
    color: "#EF4444",
    bg: "bg-red-50",
    border: "border-red-200",
    textColor: "text-red-800",
    lightBg: "#FEF2F2",
    items: [
      { icon: "🚫", title: "Submitting AI-Written Answers", desc: "Submitting AI-generated answers means you miss the learning opportunity and may not be able to defend your own work." },
      { icon: "📋", title: "Using AI During Exams", desc: "This is academic dishonesty and undermines your education. It also leaves you unprepared for real-world challenges." },
      { icon: "📑", title: "Copying AI Essays", desc: "Even if you change a few words, an AI-written essay is not your own work. At most schools, this counts as plagiarism." },
      { icon: "⚠️", title: "Digital Plagiarism", desc: "Using AI output without attribution or genuine understanding is a serious academic violation with real consequences." },
    ],
  },
];

export function TrafficLight() {
  const [expanded, setExpanded] = useState<string | null>("green");

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-3" style={JKS}>Responsible Use Guide</h1>
        <p className="text-slate-500 max-w-2xl mx-auto">
          Before using AI for any task, check which zone applies. Make a conscious choice about when and how AI supports your learning.
        </p>
      </div>

      {/* Visual traffic light */}
      <div className="flex justify-center mb-10">
        <div className="bg-slate-800 rounded-3xl p-5 flex flex-col gap-3 shadow-2xl">
          {ZONES.map((z) => (
            <button
              key={z.id}
              onClick={() => setExpanded(expanded === z.id ? null : z.id)}
              className="w-20 h-20 rounded-full flex items-center justify-center text-3xl transition-all duration-300"
              style={{
                backgroundColor: expanded === z.id ? z.color : `${z.color}40`,
                boxShadow: expanded === z.id ? `0 0 20px ${z.color}70, inset 0 2px 4px rgba(0,0,0,0.2)` : "inset 0 2px 4px rgba(0,0,0,0.3)",
              }}
              title={z.label}
            >
              {z.emoji}
            </button>
          ))}
        </div>
      </div>

      {/* Zone accordion */}
      <div className="space-y-4">
        {ZONES.map((zone) => (
          <div key={zone.id} className={`bg-white border-2 ${expanded === zone.id ? zone.border : "border-[#E2E8F0]"} rounded-2xl overflow-hidden transition-all duration-300`}>
            <button
              className="w-full flex items-center justify-between p-5 text-left"
              onClick={() => setExpanded(expanded === zone.id ? null : zone.id)}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style={{ backgroundColor: `${zone.color}20` }}>
                  {zone.emoji}
                </div>
                <div>
                  <div className="font-bold" style={{ ...JKS, color: zone.color }}>{zone.label}</div>
                  <div className="text-sm text-slate-500">{zone.sublabel}</div>
                </div>
              </div>
              <div className="text-slate-400">
                {expanded === zone.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </div>
            </button>

            {expanded === zone.id && (
              <div className="px-5 pb-5 border-t border-[#E2E8F0]">
                <div className="grid sm:grid-cols-2 gap-3 mt-4">
                  {zone.items.map((item) => (
                    <div
                      key={item.title}
                      className="flex gap-3 p-4 rounded-xl"
                      style={{ backgroundColor: zone.lightBg }}
                    >
                      <div className="text-xl flex-none mt-0.5">{item.icon}</div>
                      <div>
                        <div className="text-sm font-semibold mb-1" style={{ color: zone.color, ...JKS }}>{item.title}</div>
                        <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Quick Decision Guide */}
      <div className="mt-10 bg-indigo-50 border border-indigo-200 rounded-2xl p-6">
        <h2 className="font-bold text-indigo-900 mb-4" style={JKS}>Quick Decision Guide</h2>
        <div className="space-y-3 text-sm">
          {[
            {
              q: "Will this task help me learn something new?",
              green: "Yes → Green Zone",
              red: "No (just looking for the answer) → Red Zone",
            },
            {
              q: "Am I reviewing and evaluating what the AI gives me?",
              green: "Yes → Green or Yellow Zone",
              red: "No (copying directly) → Red Zone",
            },
            {
              q: "Could I explain this topic if someone asked me?",
              green: "Yes → Healthy AI use",
              red: "No → You may be over-relying on AI",
            },
          ].map((item, i) => (
            <div key={i} className="bg-white border border-indigo-100 rounded-xl p-4">
              <p className="font-medium text-indigo-900 mb-2">❓ {item.q}</p>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">{item.green}</span>
                <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full font-medium">{item.red}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

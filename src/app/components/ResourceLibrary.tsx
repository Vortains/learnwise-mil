import { useState } from "react";
import { Search, Download, BookOpen, Filter } from "lucide-react";

const JKS = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

const CATEGORIES = ["All Resources", "Lesson Plans", "Classroom Activities", "Case Studies", "Guides & Worksheets"];

const RESOURCES = [
  {
    id: 1,
    title: "Introduction to Media Literacy",
    desc: "A complete beginner's guide to understanding how media shapes our perception of reality, with classroom discussion questions.",
    category: "Lesson Plans",
    grade: "Gr. 10-12",
    duration: "90 min",
    tags: ["Media Literacy", "Beginner", "Discussion"],
    isNew: true,
  },
  {
    id: 2,
    title: "Fact-Checking Workshop",
    desc: "A hands-on workshop where students practice verifying online claims using professional fact-checking tools and techniques.",
    category: "Classroom Activities",
    grade: "Gr. 10-12",
    duration: "60 min",
    tags: ["Verification", "Critical Thinking", "Practical"],
    isNew: false,
  },
  {
    id: 3,
    title: "AI in Education: Opportunities & Risks",
    desc: "A case study exploring how students and teachers can use AI tools responsibly while preserving learning integrity.",
    category: "Case Studies",
    grade: "Gr. 11-12",
    duration: "3 days",
    tags: ["AI Literacy", "Ethics", "Group Work"],
    isNew: true,
  },
  {
    id: 4,
    title: "Identifying Misinformation Online",
    desc: "A worksheet guiding students through the SIFT method: Stop, Investigate, Find better coverage, Trace claims.",
    category: "Guides & Worksheets",
    grade: "Gr. 10-12",
    duration: "45 min",
    tags: ["SIFT Method", "Misinformation", "Self-Guided"],
    isNew: false,
  },
  {
    id: 5,
    title: "Understanding Algorithmic Bias",
    desc: "Lesson plan exploring how recommendation algorithms shape what we see online and how to critically evaluate filter bubbles.",
    category: "Lesson Plans",
    grade: "Gr. 11-12",
    duration: "120 min",
    tags: ["Algorithm Literacy", "Bias", "Advanced"],
    isNew: false,
  },
  {
    id: 6,
    title: "Digital Citizenship Pledge Activity",
    desc: "An interactive activity where students collaboratively define and commit to digital citizenship principles for their classroom.",
    category: "Classroom Activities",
    grade: "Gr. 10-12",
    duration: "45 min",
    tags: ["Digital Citizenship", "Collaborative", "Values"],
    isNew: false,
  },
  {
    id: 7,
    title: "Citation & Attribution Guide",
    desc: "A practical reference sheet covering APA, MLA, and Chicago citation styles with worked examples for student assignments.",
    category: "Guides & Worksheets",
    grade: "Gr. 10-12",
    duration: "Self-Paced",
    tags: ["Citations", "Academic Integrity", "Reference"],
    isNew: false,
  },
  {
    id: 8,
    title: "Social Media Literacy Case Study",
    desc: "Analysis of a real viral misinformation event, tracing how false content spread and how it was eventually debunked.",
    category: "Case Studies",
    grade: "Gr. 11-12",
    duration: "2 days",
    tags: ["Social Media", "Misinformation", "Analysis"],
    isNew: true,
  },
];

export function ResourceLibrary() {
  const [search, setSearch]             = useState("");
  const [activeCategory, setCategory]   = useState("All Resources");
  const [downloading, setDownloading]   = useState<number | null>(null);
  const [downloaded, setDownloaded]     = useState<Set<number>>(new Set());

  const filtered = RESOURCES.filter((r) => {
    const matchSearch = r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.desc.toLowerCase().includes(search.toLowerCase()) ||
      r.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    const matchCat = activeCategory === "All Resources" || r.category === activeCategory;
    return matchSearch && matchCat;
  });

  function handleDownload(id: number) {
    if (downloaded.has(id) || downloading === id) return;
    setDownloading(id);
    setTimeout(() => {
      setDownloading(null);
      setDownloaded((prev) => new Set([...prev, id]));
    }, 1500);
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900" style={JKS}>Resource Library</h1>
        <p className="text-slate-500 mt-1">Classroom-ready materials for Media and Information Literacy education.</p>
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search resources..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-11 pr-4 py-3 bg-white border border-[#E2E8F0] rounded-xl text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all"
        />
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap gap-2 mb-6 items-center">
        <Filter size={16} className="text-slate-400" />
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${activeCategory === cat ? "bg-indigo-600 text-white" : "bg-white border border-[#E2E8F0] text-slate-600 hover:bg-slate-50"}`}
            style={JKS}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="text-sm text-slate-500 mb-4">
        <span className="font-semibold text-slate-800">{filtered.length}</span> resources found
      </div>

      {/* Resource grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white border border-[#E2E8F0] rounded-2xl">
          <BookOpen size={36} className="text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500 font-medium">No resources match your search.</p>
          <button
            onClick={() => { setSearch(""); setCategory("All Resources"); }}
            className="mt-3 text-sm text-indigo-600 font-semibold hover:text-indigo-800 underline"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {filtered.map((r) => (
            <div key={r.id} className="bg-white border border-[#E2E8F0] rounded-2xl p-5 flex flex-col gap-3">
              <div>
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="text-sm font-bold text-slate-900" style={JKS}>{r.title}</span>
                  {r.isNew && <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">NEW</span>}
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">{r.desc}</p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {r.tags.map((tag) => (
                  <span key={tag} className="text-xs bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full">{tag}</span>
                ))}
              </div>

              <div className="flex items-center justify-between mt-auto pt-2 border-t border-slate-100 flex-wrap gap-2">
                <div className="flex items-center gap-2 text-xs text-slate-400 flex-wrap">
                  <span>{r.grade}</span>
                  <span>·</span>
                  <span>{r.duration}</span>
                  <span>·</span>
                  <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{r.category}</span>
                </div>
                <button
                  onClick={() => handleDownload(r.id)}
                  disabled={downloading === r.id}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
                    downloaded.has(r.id)
                      ? "bg-green-100 text-green-700"
                      : downloading === r.id
                      ? "bg-slate-100 text-slate-500 cursor-not-allowed"
                      : "bg-indigo-600 text-white hover:bg-indigo-700"
                  }`}
                  style={JKS}
                >
                  <Download size={13} />
                  {downloaded.has(r.id) ? "✓ Saved" : downloading === r.id ? "Downloading..." : "Download"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

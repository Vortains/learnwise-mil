import { useEffect, useMemo, useState } from "react";
import { Menu, X } from "lucide-react";
import { LandingPage } from "./components/LandingPage";
import { StudentDashboard } from "./components/StudentDashboard";
import { TeacherDashboard } from "./components/TeacherDashboard";
import { TrafficLight } from "./components/TrafficLight";
import { LearningModules } from "./components/LearningModules";
import { ReflectionJournal } from "./components/ReflectionJournal";
import { Leaderboard } from "./components/Leaderboard";
import { ResourceLibrary } from "./components/ResourceLibrary";
import { TeacherMilestones } from "./components/TeacherMilestones";

const JKS = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

type Page =
  | "landing"
  | "dashboard"
  | "teacher-dashboard"
  | "modules"
  | "traffic-light"
  | "journal"
  | "leaderboard"
  | "teacher-milestones"
  | "resources";

type Role = "student" | "teacher";

const STUDENT_NAV: { id: Page; label: string; emoji: string }[] = [
  { id: "dashboard", label: "Dashboard", emoji: "📊" },
  { id: "modules", label: "Learning Modules", emoji: "📚" },
  { id: "traffic-light", label: "Learning Guide", emoji: "🚦" },
  { id: "journal", label: "My Reflection", emoji: "📝" },
  { id: "leaderboard", label: "Milestones", emoji: "🏆" },
];

const TEACHER_NAV: { id: Page; label: string; emoji: string }[] = [
  { id: "teacher-dashboard",  label: "Teacher Insights",  emoji: "📊" },
  { id: "modules",             label: "Learning Modules",  emoji: "📚" },
  { id: "teacher-milestones",  label: "Milestones",        emoji: "🏆" },
  { id: "resources",           label: "Resources",         emoji: "🗂️" },
];

export default function App() {
  const [page, setPage] = useState<Page>("landing");
  const [role, setRole] = useState<Role>("student");
  const [mobileOpen, setMobileOpen] = useState(false);
  const walkthroughMode = useMemo(() => new URLSearchParams(window.location.search).get("walkthrough") === "1", []);
  const [camera, setCamera] = useState({ scale: 1, x: 0, y: 0 });
  const [cursor, setCursor] = useState({ x: 80, y: 100, visible: false, pressed: false, duration: 900 });

  const navItems = role === "student" ? STUDENT_NAV : TEACHER_NAV;

  const handleRoleSwitch = (newRole: Role) => {
    setRole(newRole);
    if (page !== "landing") {
      setPage(newRole === "student" ? "dashboard" : "teacher-dashboard");
    }
    setMobileOpen(false);
  };

  const handleNav = (p: Page) => {
    setPage(p);
    setMobileOpen(false);
  };

  const handleGetStarted = () => {
    setPage(role === "student" ? "dashboard" : "teacher-dashboard");
  };

  const renderPage = () => {
    switch (page) {
      case "landing": return <LandingPage onGetStarted={handleGetStarted} role={role} />;
      case "dashboard": return <StudentDashboard />;
      case "teacher-dashboard": return <TeacherDashboard />;
      case "modules": return <LearningModules role={role} />;
      case "traffic-light": return <TrafficLight />;
      case "journal": return <ReflectionJournal />;
      case "leaderboard": return <Leaderboard />;
      case "teacher-milestones": return <TeacherMilestones />;
      case "resources": return <ResourceLibrary />;
      default: return <LandingPage onGetStarted={handleGetStarted} role={role} />;
    }
  };

  const showNav = page !== "landing";

  useEffect(() => {
    if (!walkthroughMode) return;

    let cancelled = false;

    const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));
    const setCameraPreset = (scale: number, x: number, y: number) => {
      if (cancelled) return;
      setCamera({ scale, x, y });
    };

    const moveCursorTo = async (x: number, y: number, duration = 1200) => {
      if (cancelled) return;
      setCursor((prev) => ({ ...prev, x, y, visible: true, pressed: false, duration }));
      await wait(duration + 80);
    };

    const moveCursorToElement = async (el: Element | null, duration = 1100) => {
      if (!el || cancelled) return;
      const rect = el.getBoundingClientRect();
      const x = rect.left + Math.max(16, Math.min(rect.width - 16, rect.width * 0.5));
      const y = rect.top + Math.max(16, Math.min(rect.height - 16, rect.height * 0.5));
      await moveCursorTo(x, y, duration);
    };

    const clickElement = async (el: HTMLButtonElement | null) => {
      if (!el || cancelled) return;
      await moveCursorToElement(el, 900);
      if (cancelled) return;
      setCursor((prev) => ({ ...prev, pressed: true, duration: 140 }));
      await wait(140);
      el.click();
      setCursor((prev) => ({ ...prev, pressed: false, duration: 220 }));
      await wait(320);
    };

    const findButton = (label: string) =>
      Array.from(document.querySelectorAll("button")).find((btn) =>
        btn.textContent?.replace(/\s+/g, " ").trim().includes(label),
      ) as HTMLButtonElement | undefined;

    const scrollToElement = async (text: string, block: ScrollLogicalPosition = "center") => {
      if (cancelled) return;
      const el = Array.from(document.querySelectorAll("h1,h2,h3,p,span,button")).find((node) =>
        node.textContent?.replace(/\s+/g, " ").trim().includes(text),
      );
      if (!el) return;
      el.scrollIntoView({ behavior: "smooth", block });
      await moveCursorToElement(el, 1300);
      await wait(900);
    };

    const typeIntoSearch = async (value: string) => {
      if (cancelled) return;
      const input = document.querySelector('input[placeholder="Search resources..."]') as HTMLInputElement | null;
      if (!input) return;
      await moveCursorToElement(input, 900);
      input.focus();
      input.value = "";
      input.dispatchEvent(new Event("input", { bubbles: true }));
      await wait(250);
      for (const char of value) {
        if (cancelled) return;
        input.value += char;
        input.dispatchEvent(new Event("input", { bubbles: true }));
        await wait(90);
      }
      await wait(500);
    };

    const run = async () => {
      setRole("student");
      setPage("landing");
      window.scrollTo({ top: 0, behavior: "auto" });
      setCameraPreset(1.03, 0, 0);
      await wait(1400);

      await scrollToElement("Expected Learning Outcomes", "start");
      setCameraPreset(1.015, -6, -8);
      await scrollToElement("Shaping Responsible Thinkers", "center");
      setCameraPreset(1.02, 10, -12);
      window.scrollTo({ top: 0, behavior: "smooth" });
      await wait(1500);

      await clickElement(findButton("Explore the Platform") ?? null);
      setCameraPreset(1.015, 8, -6);
      await wait(1200);

      await clickElement(findButton("Start Module") ?? null);
      await clickElement(findButton("Add to My Practice") ?? null);
      await wait(900);

      setPage("traffic-light");
      setCameraPreset(1.02, -10, -8);
      await wait(1000);
      await clickElement(findButton("Yellow Zone") ?? null);
      await clickElement(findButton("Red Zone") ?? null);
      await wait(900);

      setPage("leaderboard");
      setCameraPreset(1.02, 8, -6);
      await wait(1000);
      await clickElement(findButton("Class View: Week") ?? null);
      await clickElement(findButton("Class View: Month") ?? null);
      await clickElement(findButton("📈 My Growth") ?? null);
      await wait(700);

      setRole("teacher");
      setPage("teacher-dashboard");
      setCameraPreset(1.02, -10, -10);
      await wait(1200);
      await clickElement(findButton("Create Class Discussion") ?? null);
      await clickElement(findButton("Close") ?? null);
      await wait(900);

      setPage("resources");
      setCameraPreset(1.015, 8, -8);
      await wait(1100);
      await typeIntoSearch("verification");
      await clickElement(findButton("Case Studies") ?? null);
      await clickElement(findButton("All Resources") ?? null);
      await wait(800);

      setPage("teacher-milestones");
      setCameraPreset(1.02, -6, -12);
      await wait(1000);
      window.scrollTo({ top: 600, behavior: "smooth" });
      await moveCursorTo(window.innerWidth * 0.7, window.innerHeight * 0.7, 1200);
      await wait(1200);
      window.scrollTo({ top: 0, behavior: "smooth" });
      await wait(900);

      setPage("landing");
      setCameraPreset(0.985, 0, 0);
      window.scrollTo({ top: 0, behavior: "smooth" });
      await moveCursorTo(window.innerWidth * 0.5, 74, 1400);
      await wait(1800);
      setCameraPreset(0.97, 0, 0);
      await wait(2200);
    };

    run();

    return () => {
      cancelled = true;
    };
  }, [walkthroughMode]);

  return (
    <div className="min-h-screen bg-[#F8FAFC]" style={{ fontFamily: "'Inter', sans-serif" }}>
      <nav className="sticky top-0 z-50 bg-white border-b border-[#E2E8F0] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button
              onClick={() => setPage("landing")}
              className="flex items-center gap-2.5 flex-none"
            >
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white text-xs font-extrabold" style={JKS}>
                LW
              </div>
              <div>
                <span className="font-bold text-slate-900" style={JKS}>LearnWise</span>
                <span className="hidden sm:inline text-xs text-slate-400 ml-2">Media &amp; Information Literacy for thoughtful learning</span>
              </div>
            </button>

            {/* Desktop nav links */}
            {showNav && (
              <div className="hidden lg:flex items-center gap-1">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNav(item.id)}
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                      page === item.id
                        ? "bg-indigo-50 text-indigo-700"
                        : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                    }`}
                    style={JKS}
                  >
                    <span>{item.emoji}</span>
                    {item.label}
                  </button>
                ))}
              </div>
            )}

            {/* Right side */}
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center bg-slate-100 rounded-xl p-1">
                {(["student", "teacher"] as Role[]).map((r) => (
                  <button
                    key={r}
                    onClick={() => handleRoleSwitch(r)}
                    className={`px-3.5 py-1.5 text-xs font-semibold capitalize rounded-lg transition-all ${
                      role === r ? "bg-white shadow-sm text-indigo-700" : "text-slate-400 hover:text-slate-600"
                    }`}
                    style={JKS}
                  >
                    {r === "student" ? "🎓 Student" : "👩‍🏫 Teacher"}
                  </button>
                ))}
              </div>

              <div className="flex-none w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-bold" style={JKS}>
                {role === "student" ? "RP" : "RK"}
              </div>

              {showNav && (
                <button
                  className="lg:hidden text-slate-500 hover:text-slate-800"
                  onClick={() => setMobileOpen((o) => !o)}
                >
                  {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Mobile nav */}
        {showNav && mobileOpen && (
          <div className="lg:hidden border-t border-[#E2E8F0] bg-white px-4 py-4 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  page === item.id ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-slate-50"
                }`}
                style={JKS}
              >
                <span className="text-lg">{item.emoji}</span>
                {item.label}
              </button>
            ))}
            <div className="pt-2 border-t border-[#E2E8F0] mt-2">
              <div className="flex items-center gap-2 px-4 py-2">
                <span className="text-xs text-slate-400 font-medium">View as:</span>
                {(["student", "teacher"] as Role[]).map((r) => (
                  <button
                    key={r}
                    onClick={() => handleRoleSwitch(r)}
                    className={`px-3 py-1.5 text-xs font-semibold capitalize rounded-lg transition-all ${
                      role === r ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-500"
                    }`}
                    style={JKS}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </nav>

      <main
        style={
          walkthroughMode
            ? {
                transform: `translate3d(${camera.x}px, ${camera.y}px, 0) scale(${camera.scale})`,
                transformOrigin: "50% 16%",
                transition: "transform 2600ms cubic-bezier(0.22, 1, 0.36, 1)",
                willChange: "transform",
              }
            : undefined
        }
      >
        {renderPage()}
      </main>

      {walkthroughMode && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-[70]"
          style={{
            transform: `translate(${cursor.x}px, ${cursor.y}px) scale(${cursor.pressed ? 0.88 : 1})`,
            transition: `transform ${cursor.duration}ms cubic-bezier(0.2, 0.9, 0.2, 1)`,
            opacity: cursor.visible ? 1 : 0,
          }}
        >
          <div
            className="h-5 w-5 rounded-full border border-slate-900/25 bg-white/95 shadow-md"
            style={{ transform: "translate(-50%, -50%)" }}
          />
        </div>
      )}
    </div>
  );
}

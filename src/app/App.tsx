import { useState } from "react";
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

      <main>{renderPage()}</main>
    </div>
  );
}

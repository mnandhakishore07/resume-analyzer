import React from "react";
import { AppProvider, useApp } from "./context/AppContext.js";
import { Header } from "./components/common/Header.js";
import { Footer } from "./components/common/Footer.js";
import { Landing } from "./components/common/Landing.js";
import { AuthPage } from "./components/common/AuthPage.js";
import { Analytics } from "./components/dashboard/Analytics.js";
import { UploadBox } from "./components/resume/UploadBox.js";
import { AnalysisReport } from "./components/resume/AnalysisReport.js";
import { JobMatching } from "./components/job/JobMatching.js";
import {
  LayoutDashboard,
  Compass,
  Briefcase,
  FileCode,
  LogOut,
  Sparkles,
  User,
  Bell,
  Activity
} from "lucide-react";

const AppContent: React.FC = () => {
  const { activeView, setActiveView, user, logout, resumes } = useApp();

  // Route-guard: Redirect unauthorized views to login
  const renderView = () => {
    switch (activeView) {
      case "landing":
        return <Landing />;
      case "login":
        return <AuthPage initialMode="login" />;
      case "register":
        return <AuthPage initialMode="register" />;
      case "dashboard":
        return user ? <Analytics /> : <AuthPage initialMode="login" />;
      case "analyzer":
        return user ? <UploadBox /> : <AuthPage initialMode="login" />;
      case "report":
        return user ? <AnalysisReport /> : <AuthPage initialMode="login" />;
      case "job-matcher":
        return user ? <JobMatching /> : <AuthPage initialMode="login" />;
      default:
        return <Landing />;
    }
  };

  // Extract initials for Avatar
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  // If user is logged in, use the premium High Density Sidebar Layout
  if (user) {
    const totalCount = resumes.length;
    const planLimit = 15;
    const progressPercent = Math.min((totalCount / planLimit) * 100, 100);

    return (
      <div className="flex h-screen w-screen overflow-hidden bg-[#F8FAFC] text-[#0F172A] font-sans antialiased">
        {/* SIDEBAR */}
        <aside className="hidden md:flex w-64 bg-[#1565C0] flex-col shadow-xl select-none z-10 flex-shrink-0">
          {/* Logo Brand Area */}
          <div className="p-6 border-b border-blue-400/20">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-[#FFC107] rounded-lg flex items-center justify-center font-bold text-[#1565C0] text-xl shadow-inner">
                <FileCode className="h-6 w-6 text-[#1565C0]" />
              </div>
              <span className="text-white font-black text-lg tracking-tight leading-tight">
                CareerIntel
                <br />
                <span className="text-[10px] uppercase tracking-widest text-blue-100 opacity-80 font-medium">
                  AI CAREER SUITE
                </span>
              </span>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
            <div className="text-[10px] font-bold text-blue-200/50 uppercase tracking-widest px-3 mb-2">
              Menu
            </div>
            
            <button
              onClick={() => setActiveView("dashboard")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg border text-left transition-all ${
                activeView === "dashboard"
                  ? "bg-white/10 text-white font-semibold border-white/15 shadow-sm"
                  : "text-blue-100 hover:bg-white/5 border-transparent"
              }`}
            >
              <LayoutDashboard className={`h-4 w-4 ${activeView === "dashboard" ? "text-[#FFC107]" : "text-blue-200/70"}`} />
              <span className="text-sm">Overview</span>
            </button>

            <button
              onClick={() => setActiveView("analyzer")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg border text-left transition-all ${
                activeView === "analyzer" || activeView === "report"
                  ? "bg-white/10 text-white font-semibold border-white/15 shadow-sm"
                  : "text-blue-100 hover:bg-white/5 border-transparent"
              }`}
            >
              <Compass className={`h-4 w-4 ${activeView === "analyzer" || activeView === "report" ? "text-[#FFC107]" : "text-blue-200/70"}`} />
              <span className="text-sm">Resume Analyzer</span>
            </button>

            <button
              onClick={() => setActiveView("job-matcher")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg border text-left transition-all ${
                activeView === "job-matcher"
                  ? "bg-white/10 text-white font-semibold border-white/15 shadow-sm"
                  : "text-blue-100 hover:bg-white/5 border-transparent"
              }`}
            >
              <Briefcase className={`h-4 w-4 ${activeView === "job-matcher" ? "text-[#FFC107]" : "text-blue-200/70"}`} />
              <span className="text-sm">Job Matching</span>
            </button>

            {user.role === "recruiter" && (
              <>
                <div className="pt-4 text-[10px] font-bold text-blue-200/50 uppercase tracking-widest px-3 mb-2">
                  Enterprise
                </div>
                <div className="flex items-center gap-3 px-3 py-2 text-blue-100 bg-white/5 rounded-lg border border-white/5 cursor-default">
                  <Activity className="h-4 w-4 text-emerald-400" />
                  <span className="text-xs">Recruiter Hub (Active)</span>
                </div>
              </>
            )}
          </nav>

          {/* Current Plan Indicator */}
          <div className="p-4 bg-[#0d47a1] border-t border-blue-400/10">
            <div className="bg-white/5 p-3 rounded-xl border border-white/10 text-xs text-left">
              <div className="text-blue-100 opacity-60 mb-1 text-[10px] font-bold uppercase tracking-wider">Current Limit</div>
              <div className="flex justify-between text-white font-semibold mb-1.5">
                <span>Professional AI</span>
                <span>{totalCount}/{planLimit}</span>
              </div>
              <div className="w-full bg-blue-900/50 rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-[#FFC107] h-1.5 rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                ></div>
              </div>
            </div>

            {/* Logout Button */}
            <button
              onClick={logout}
              className="mt-3 w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-bold text-red-200 hover:text-white hover:bg-red-900/30 border border-transparent hover:border-red-500/20 transition-all text-center"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out Session</span>
            </button>
          </div>
        </aside>

        {/* MAIN PANEL CONTENT WRAPPER */}
        <div className="flex-grow flex flex-col min-w-0 h-full overflow-hidden">
          {/* HEADER */}
          <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-8 shadow-sm flex-shrink-0">
            <div className="flex flex-col text-left">
              <h1 className="text-base sm:text-lg font-black text-slate-800 leading-tight capitalize">
                {activeView === "dashboard"
                  ? "Candidate Intelligence Dashboard"
                  : activeView === "analyzer"
                  ? "Interactive Resume Parser"
                  : activeView === "report"
                  ? "AI Assessment Scorecard"
                  : "Job Compatibility Matcher"}
              </h1>
              <p className="hidden sm:block text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                System Status: Neural Engine Active • Region: Global Cloud Node
              </p>
            </div>

            <div className="flex items-center gap-4 sm:gap-6">
              {/* Notification Badge Simulation */}
              <div className="relative cursor-pointer hover:bg-slate-50 p-1.5 rounded-lg transition-colors">
                <Bell className="h-4.5 w-4.5 text-slate-500" />
                <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full border border-white"></span>
              </div>

              {/* User Identity widget */}
              <div className="flex items-center gap-2.5 pl-4 sm:pl-6 border-l border-slate-200">
                <div className="text-right hidden sm:block">
                  <div className="text-xs font-black text-slate-800">{user.name}</div>
                  <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider capitalize">
                    {user.role} Account
                  </div>
                </div>
                <div className="h-9 w-9 rounded-full bg-[#1565C0] text-white flex items-center justify-center font-black border-2 border-white shadow-sm text-xs select-none">
                  {getInitials(user.name)}
                </div>
              </div>
            </div>
          </header>

          {/* MOBILE NAVIGATION RAIL */}
          <nav className="flex md:hidden bg-[#1565C0] text-white border-b border-blue-900/30 flex-shrink-0 text-center text-[10px] font-bold">
            <button
              onClick={() => setActiveView("dashboard")}
              className={`flex-1 py-3 transition-colors ${
                activeView === "dashboard" ? "bg-[#0d47a1] text-[#FFC107]" : "text-blue-100 hover:bg-blue-700"
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveView("analyzer")}
              className={`flex-1 py-3 transition-colors ${
                activeView === "analyzer" || activeView === "report" ? "bg-[#0d47a1] text-[#FFC107]" : "text-blue-100 hover:bg-blue-700"
              }`}
            >
              Analyzer
            </button>
            <button
              onClick={() => setActiveView("job-matcher")}
              className={`flex-1 py-3 transition-colors ${
                activeView === "job-matcher" ? "bg-[#0d47a1] text-[#FFC107]" : "text-blue-100 hover:bg-blue-700"
              }`}
            >
              Job Matcher
            </button>
            <button
              onClick={logout}
              className="flex-shrink-0 px-4 py-3 bg-[#0d47a1] text-red-300 hover:text-white"
            >
              Exit
            </button>
          </nav>

          {/* ACTIVE CONTAINER VIEWPORT */}
          <main className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6">
            <div className="animate-fade-in max-w-6xl mx-auto">{renderView()}</div>
          </main>
        </div>
      </div>
    );
  }

  // Guest Experience (Landing, Login, Register)
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A] transition-colors duration-150">
      <Header />
      <main className="mx-auto w-full max-w-7xl flex-grow px-4 py-8 sm:px-6 lg:px-8">
        <div className="animate-fade-in">{renderView()}</div>
      </main>
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}


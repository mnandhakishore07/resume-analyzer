import React from "react";
import { useApp } from "../../context/AppContext.js";
import { FileText, LogOut, LayoutDashboard, Compass, Briefcase, FileCode, LogIn, UserPlus } from "lucide-react";

export const Header: React.FC = () => {
  const { user, logout, activeView, setActiveView } = useApp();

  return (
    <header className="sticky top-0 z-50 w-full bg-[#1565C0] text-white shadow-md transition-all">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <button
          onClick={() => setActiveView(user ? "dashboard" : "landing")}
          className="flex items-center space-x-2 text-left focus:outline-none"
        >
          <div className="flex h-10 w-10 items-center justify-between rounded-lg bg-white p-2 shadow-inner">
            <FileCode className="h-6 w-6 text-[#1565C0]" />
          </div>
          <div>
            <span className="font-sans text-lg font-bold tracking-tight text-white sm:text-xl">
              Career<span className="text-[#FFC107]">Intel</span>
            </span>
            <p className="hidden text-[10px] text-blue-100 sm:block">AI Resume Analysis Suite</p>
          </div>
        </button>

        {/* Navigation Links (Authorized Users) */}
        {user ? (
          <nav className="hidden space-x-1 md:flex">
            <button
              onClick={() => setActiveView("dashboard")}
              className={`flex items-center space-x-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                activeView === "dashboard"
                  ? "bg-[#0d47a1] text-white shadow-sm"
                  : "text-blue-100 hover:bg-blue-700 hover:text-white"
              }`}
            >
              <LayoutDashboard className="h-4 w-4" />
              <span>Dashboard</span>
            </button>
            <button
              onClick={() => setActiveView("analyzer")}
              className={`flex items-center space-x-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                activeView === "analyzer" || activeView === "report"
                  ? "bg-[#0d47a1] text-[#FFC107] shadow-sm"
                  : "text-blue-100 hover:bg-blue-700 hover:text-white"
              }`}
            >
              <Compass className="h-4 w-4" />
              <span>Resume Analyzer</span>
            </button>
            <button
              onClick={() => setActiveView("job-matcher")}
              className={`flex items-center space-x-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                activeView === "job-matcher"
                  ? "bg-[#0d47a1] text-white shadow-sm"
                  : "text-blue-100 hover:bg-blue-700 hover:text-white"
              }`}
            >
              <Briefcase className="h-4 w-4" />
              <span>Job Matcher</span>
            </button>
          </nav>
        ) : (
          <div className="hidden space-x-2 md:flex">
            <button
              onClick={() => setActiveView("login")}
              className="rounded-lg border border-white/20 px-4 py-2 text-sm font-medium text-white hover:bg-white/10"
            >
              Log In
            </button>
            <button
              onClick={() => setActiveView("register")}
              className="rounded-lg bg-[#FFC107] px-4 py-2 text-sm font-semibold text-[#0F172A] shadow transition hover:bg-[#FFB300]"
            >
              Get Started Free
            </button>
          </div>
        )}

        {/* User profile / actions (Mobile menu + actions) */}
        <div className="flex items-center space-x-4">
          {user ? (
            <div className="flex items-center space-x-3">
              <div className="hidden text-right sm:block">
                <span className="block text-xs font-semibold">{user.name}</span>
                <span className="block text-[10px] text-blue-200 capitalize">{user.role}</span>
              </div>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFC107] font-semibold text-[#0F172A]">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <button
                onClick={logout}
                title="Log Out"
                className="rounded-full p-1.5 text-blue-100 transition hover:bg-blue-700 hover:text-white focus:outline-none"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          ) : (
            <div className="flex space-x-1 md:hidden">
              <button
                onClick={() => setActiveView("login")}
                className="rounded-lg p-2 text-white hover:bg-white/10"
                title="Log In"
              >
                <LogIn className="h-5 w-5" />
              </button>
              <button
                onClick={() => setActiveView("register")}
                className="rounded-lg p-2 text-[#FFC107] hover:bg-white/10"
                title="Register"
              >
                <UserPlus className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Sub-Navigation Bar (Authorized Users) */}
      {user && (
        <div className="flex border-t border-[#0d47a1] bg-[#1565C0] md:hidden">
          <button
            onClick={() => setActiveView("dashboard")}
            className={`flex-1 py-3 text-center text-xs font-semibold transition ${
              activeView === "dashboard" ? "bg-[#0d47a1] text-white" : "text-blue-100"
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveView("analyzer")}
            className={`flex-1 py-3 text-center text-xs font-semibold transition ${
              activeView === "analyzer" || activeView === "report"
                ? "bg-[#0d47a1] text-[#FFC107]"
                : "text-blue-100"
            }`}
          >
            Analyzer
          </button>
          <button
            onClick={() => setActiveView("job-matcher")}
            className={`flex-1 py-3 text-center text-xs font-semibold transition ${
              activeView === "job-matcher" ? "bg-[#0d47a1] text-white" : "text-blue-100"
            }`}
          >
            Job Matcher
          </button>
        </div>
      )}
    </header>
  );
};

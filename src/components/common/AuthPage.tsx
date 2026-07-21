import React, { useState } from "react";
import { useApp } from "../../context/AppContext.js";
import { Lock, Mail, User, ShieldCheck, AlertCircle, ArrowRight } from "lucide-react";

interface AuthPageProps {
  initialMode?: "login" | "register";
}

export const AuthPage: React.FC<AuthPageProps> = ({ initialMode = "login" }) => {
  const { login, register, isLoading, error, clearError, setActiveView } = useApp();
  const [isLogin, setIsLogin] = useState<boolean>(initialMode === "login");
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [role, setRole] = useState<"candidate" | "recruiter">("candidate");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();

    if (isLogin) {
      await login(email, password);
    } else {
      await register(name, email, password, role);
    }
  };

  const handleDemoLogin = async () => {
    setEmail("demo@candidate.com");
    setPassword("password123");
    setIsLogin(true);
    setTimeout(() => {
      login("demo@candidate.com", "password123");
    }, 100);
  };

  return (
    <div className="mx-auto max-w-md py-10">
      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xl text-left space-y-6 sm:p-8">
        {/* Toggle selectors */}
        <div className="flex rounded-lg bg-slate-100 p-1">
          <button
            onClick={() => {
              setIsLogin(true);
              clearError();
            }}
            className={`flex-1 rounded-md py-2.5 text-xs font-bold transition-all ${
              isLogin ? "bg-[#1565C0] text-white shadow" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            Log In
          </button>
          <button
            onClick={() => {
              setIsLogin(false);
              clearError();
            }}
            className={`flex-1 rounded-md py-2.5 text-xs font-bold transition-all ${
              !isLogin ? "bg-[#1565C0] text-white shadow" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Form header */}
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-800">
            {isLogin ? "Welcome Back" : "Register Your Profile"}
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            {isLogin
              ? "Access your candidate dashboards, history logs, and JDs matcher."
              : "Set up your intelligence portal and begin optimization checks."}
          </p>
        </div>

        {/* Errors Alert */}
        {error && (
          <div className="flex items-start space-x-2 rounded-xl bg-red-50 p-4 text-xs font-medium text-red-700">
            <AlertCircle className="h-5 w-5 flex-shrink-0" />
            <div className="flex-1">
              <span className="font-bold">Authentication Refused: </span>
              {error}
            </div>
          </div>
        )}

        {/* Demo login helper */}
        {isLogin && (
          <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-3.5 space-y-2 text-left">
            <div className="flex items-center space-x-1.5 text-xs font-bold text-[#1565C0]">
              <ShieldCheck className="h-4 w-4" />
              <span>Speedrun demo sandbox active:</span>
            </div>
            <p className="text-[10px] text-slate-500 leading-relaxed">
              Skip typing and log in instantly as a pre-populated candidate with resume history records.
            </p>
            <button
              onClick={handleDemoLogin}
              type="button"
              className="inline-flex items-center space-x-1 rounded-md bg-[#1565C0] px-3 py-1.5 text-[10px] font-bold text-white shadow-sm transition hover:bg-[#0d47a1]"
            >
              <span>Instant Login Demo Profile</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        )}

        {/* Main Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name input */}
          {!isLogin && (
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Full Name</label>
              <div className="relative">
                <User className="absolute inset-y-0 left-3 my-auto h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Amanda Jones"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-xs text-slate-700 outline-none transition focus:border-[#1565C0] focus:bg-white"
                />
              </div>
            </div>
          )}

          {/* Email input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Corporate Email</label>
            <div className="relative">
              <Mail className="absolute inset-y-0 left-3 my-auto h-4 w-4 text-slate-400" />
              <input
                type="email"
                required
                placeholder="e.g. amanda@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-xs text-slate-700 outline-none transition focus:border-[#1565C0] focus:bg-white"
              />
            </div>
          </div>

          {/* Password input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Password</label>
            <div className="relative">
              <Lock className="absolute inset-y-0 left-3 my-auto h-4 w-4 text-slate-400" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-xs text-slate-700 outline-none transition focus:border-[#1565C0] focus:bg-white"
              />
            </div>
          </div>

          {/* Role selector (Register only) */}
          {!isLogin && (
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Core Objective</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as any)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-700 outline-none transition focus:border-[#1565C0] focus:bg-white"
              >
                <option value="candidate">Evaluate My Personal Resume (Candidate)</option>
                <option value="recruiter">Scan & Parse Multiple Resumes (Recruiter)</option>
              </select>
            </div>
          )}

          {/* Submit Action */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-xl bg-[#1565C0] py-3 text-sm font-bold text-white shadow transition-all hover:bg-[#0d47a1] disabled:opacity-50"
          >
            {isLoading ? "Validating Session..." : isLogin ? "Authenticate Log In" : "Register SaaS Profile"}
          </button>
        </form>
      </div>
    </div>
  );
};

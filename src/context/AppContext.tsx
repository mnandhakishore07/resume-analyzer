import React, { createContext, useContext, useState, useEffect } from "react";
import { User, ResumeRecord, JobMatchResult, DashboardStats } from "../types.js";

interface AppContextType {
  user: User | null;
  token: string | null;
  resumes: ResumeRecord[];
  stats: DashboardStats | null;
  currentResume: ResumeRecord | null;
  isLoading: boolean;
  error: string | null;
  activeView: "landing" | "login" | "register" | "dashboard" | "analyzer" | "job-matcher" | "report";
  register: (name: string, email: string, password: string, role: "candidate" | "recruiter") => Promise<boolean>;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  uploadResume: (fileName: string, fileSize: string, base64Data: string, mimeType: string) => Promise<ResumeRecord | null>;
  deleteResume: (id: string) => Promise<boolean>;
  matchJob: (resumeId: string, jobTitle: string, companyName: string, jobDescription: string) => Promise<JobMatchResult | null>;
  fetchDashboardStats: () => Promise<void>;
  fetchResumeHistory: () => Promise<void>;
  viewReport: (resume: ResumeRecord) => void;
  setActiveView: (view: "landing" | "login" | "register" | "dashboard" | "analyzer" | "job-matcher" | "report") => void;
  clearError: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [resumes, setResumes] = useState<ResumeRecord[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [currentResume, setCurrentResume] = useState<ResumeRecord | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<AppContextType["activeView"]>("landing");

  // Load user from localStorage on init
  useEffect(() => {
    const savedToken = localStorage.getItem("resume_token");
    const savedUser = localStorage.getItem("resume_user");

    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
      setActiveView("dashboard");
    }
  }, []);

  // Fetch data when token changes
  useEffect(() => {
    if (token) {
      fetchResumeHistory();
      fetchDashboardStats();
    } else {
      setResumes([]);
      setStats(null);
    }
  }, [token]);

  const clearError = () => setError(null);

  const register = async (name: string, email: string, password: string, role: "candidate" | "recruiter"): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Registration failed.");
      }
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem("resume_token", data.token);
      localStorage.setItem("resume_user", JSON.stringify(data.user));
      setActiveView("dashboard");
      return true;
    } catch (err: any) {
      setError(err.message);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Login failed.");
      }
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem("resume_token", data.token);
      localStorage.setItem("resume_user", JSON.stringify(data.user));
      setActiveView("dashboard");
      return true;
    } catch (err: any) {
      setError(err.message);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    setCurrentResume(null);
    localStorage.removeItem("resume_token");
    localStorage.removeItem("resume_user");
    setActiveView("landing");
  };

  const fetchResumeHistory = async () => {
    if (!token) return;
    try {
      const response = await fetch("/api/resume/history", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.ok) {
        const data = await response.json();
        setResumes(data);
      }
    } catch (err) {
      console.error("Error fetching resumes:", err);
    }
  };

  const fetchDashboardStats = async () => {
    if (!token) return;
    try {
      const response = await fetch("/api/dashboard", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.ok) {
        const data = await response.json();
        setStats(data);
      }
    } catch (err) {
      console.error("Error fetching stats:", err);
    }
  };

  const uploadResume = async (fileName: string, fileSize: string, base64Data: string, mimeType: string): Promise<ResumeRecord | null> => {
    if (!token) return null;
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/resume/upload", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ fileName, fileSize, base64Data, mimeType }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to analyze resume.");
      }
      const newResume: ResumeRecord = data;
      setResumes((prev) => [newResume, ...prev]);
      setCurrentResume(newResume);
      fetchDashboardStats();
      setActiveView("report");
      return newResume;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const deleteResume = async (id: string): Promise<boolean> => {
    if (!token) return false;
    try {
      const response = await fetch(`/api/resume/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.ok) {
        setResumes((prev) => prev.filter((r) => r.id !== id));
        if (currentResume && currentResume.id === id) {
          setCurrentResume(null);
          setActiveView("dashboard");
        }
        fetchDashboardStats();
        return true;
      }
    } catch (err) {
      console.error("Error deleting resume:", err);
    }
    return false;
  };

  const matchJob = async (resumeId: string, jobTitle: string, companyName: string, jobDescription: string): Promise<JobMatchResult | null> => {
    if (!token) return null;
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/job/match", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ resumeId, jobTitle, companyName, jobDescription }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to analyze job match.");
      }
      setIsLoading(false);
      return data;
    } catch (err: any) {
      setError(err.message);
      setIsLoading(false);
      return null;
    }
  };

  const viewReport = (resume: ResumeRecord) => {
    setCurrentResume(resume);
    setActiveView("report");
  };

  return (
    <AppContext.Provider
      value={{
        user,
        token,
        resumes,
        stats,
        currentResume,
        isLoading,
        error,
        activeView,
        register,
        login,
        logout,
        uploadResume,
        deleteResume,
        matchJob,
        fetchDashboardStats,
        fetchResumeHistory,
        viewReport,
        setActiveView,
        clearError,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};

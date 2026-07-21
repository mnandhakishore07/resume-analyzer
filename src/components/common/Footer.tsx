import React from "react";
import { FileCode, Globe, Shield, HelpCircle } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-slate-200 bg-white py-8 text-[#0F172A] transition-all">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0">
          {/* Copyright Brand */}
          <div className="flex items-center space-x-2">
            <FileCode className="h-5 w-5 text-[#1565C0]" />
            <span className="font-sans text-sm font-semibold text-slate-800">
              Career<span className="text-[#1565C0]">Intel</span> Platform
            </span>
            <span className="text-xs text-slate-400">| © {new Date().getFullYear()}</span>
          </div>

          {/* Core policy items */}
          <div className="flex space-x-6 text-xs text-slate-500">
            <a href="#privacy" className="flex items-center space-x-1 hover:text-[#1565C0] transition">
              <Shield className="h-3.5 w-3.5" />
              <span>Security & Privacy</span>
            </a>
            <a href="#terms" className="flex items-center space-x-1 hover:text-[#1565C0] transition">
              <Globe className="h-3.5 w-3.5" />
              <span>SaaS Guidelines</span>
            </a>
            <a href="#help" className="flex items-center space-x-1 hover:text-[#1565C0] transition">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>API Support</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

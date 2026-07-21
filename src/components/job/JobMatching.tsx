import React, { useState } from "react";
import { useApp } from "../../context/AppContext.js";
import { JobMatchResult } from "../../types.js";
import { Briefcase, FileText, CheckCircle2, AlertCircle, ArrowRight, Compass, Sparkles, RefreshCw } from "lucide-react";

export const JobMatching: React.FC = () => {
  const { resumes, matchJob, isLoading, error } = useApp();
  const [selectedResumeId, setSelectedResumeId] = useState<string>("");
  const [jobTitle, setJobTitle] = useState<string>("");
  const [companyName, setCompanyName] = useState<string>("");
  const [jobDescription, setJobDescription] = useState<string>("");
  const [matchResult, setMatchResult] = useState<JobMatchResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedResumeId) {
      alert("Please select a resume version to compare.");
      return;
    }
    if (!jobTitle || !jobDescription) {
      alert("Please fill in the Job Title and Job Description.");
      return;
    }

    const result = await matchJob(selectedResumeId, jobTitle, companyName, jobDescription);
    if (result) {
      setMatchResult(result);
    }
  };

  const handleReset = () => {
    setMatchResult(null);
    setJobTitle("");
    setCompanyName("");
    setJobDescription("");
  };

  return (
    <div className="mx-auto max-w-4xl">
      {/* Page header */}
      <div className="text-left">
        <h2 className="text-xl font-bold tracking-tight text-slate-800 sm:text-2xl">Job Compatibility Matcher</h2>
        <p className="mt-1 text-xs text-slate-400">
          Paste a target job posting description to check compatibility, highlight skill gaps, and get step-by-step resume tailoring recommendations.
        </p>
      </div>

      {resumes.length === 0 ? (
        <div className="mt-6 flex min-h-[300px] flex-col items-center justify-center rounded-2xl bg-white p-8 text-center shadow-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-50 text-slate-400">
            <FileText className="h-6 w-6" />
          </div>
          <h3 className="mt-4 text-base font-bold text-slate-800">No Resumes Found</h3>
          <p className="mt-1 text-xs text-slate-500 max-w-sm">
            We need an uploaded resume iteration to match against a job description. Please upload a resume first.
          </p>
        </div>
      ) : (
        <div className="mt-6">
          {!matchResult ? (
            /* Input Form */
            <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm space-y-5 text-left">
              {/* Dropdown for Resume Iteration */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Select Resume Version</label>
                <div className="relative">
                  <select
                    value={selectedResumeId}
                    onChange={(e) => setSelectedResumeId(e.target.value)}
                    required
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-700 outline-none transition focus:border-[#1565C0] focus:bg-white"
                  >
                    <option value="">-- Choose Resume Iteration --</option>
                    {resumes.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.fileName} (Parsed: {new Date(r.createdAt).toLocaleDateString()})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Title & Company Row */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Job Position Title</label>
                  <input
                    type="text"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    placeholder="e.g. Senior Software Engineer"
                    required
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-700 outline-none transition focus:border-[#1565C0] focus:bg-white"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Company Name (Optional)</label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="e.g. Google Cloud"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-700 outline-none transition focus:border-[#1565C0] focus:bg-white"
                  />
                </div>
              </div>

              {/* Job Description TextArea */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Job Posting / Description</label>
                <textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste the full job post requirements, required technologies, responsibilities, and about us section..."
                  required
                  rows={8}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-700 outline-none transition focus:border-[#1565C0] focus:bg-white resize-none"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full rounded-xl bg-[#1565C0] py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-[#0d47a1] hover:shadow-lg disabled:opacity-50"
              >
                {isLoading ? (
                  <span className="flex items-center justify-center space-x-2">
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    <span>Analyzing Job Matching Metrics...</span>
                  </span>
                ) : (
                  <span className="flex items-center justify-center space-x-1">
                    <span>Calculate Compatibility Match</span>
                    <ArrowRight className="h-4 w-4" />
                  </span>
                )}
              </button>
            </form>
          ) : (
            /* Results Presentation Dashboard */
            <div className="space-y-6">
              {/* Score header */}
              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm flex flex-col justify-between items-center sm:flex-row space-y-4 sm:space-y-0 text-left">
                <div>
                  <h3 className="text-lg font-black text-slate-800">
                    {jobTitle} {companyName && `@ ${companyName}`}
                  </h3>
                  <p className="text-xs text-slate-400">Semantic match metrics & interview preparation report</p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-center sm:text-right">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Compatibility</span>
                    <span className={`text-3xl font-black ${matchResult.matchPercentage >= 75 ? "text-green-600" : matchResult.matchPercentage >= 50 ? "text-yellow-500" : "text-red-500"}`}>
                      {matchResult.matchPercentage}%
                    </span>
                  </div>
                  <button
                    onClick={handleReset}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 transition hover:bg-slate-50"
                  >
                    Compare Another
                  </button>
                </div>
              </div>

              {/* Bento Skills Comparison */}
              <div className="grid gap-6 md:grid-cols-2 text-left">
                {/* Matching Skills */}
                <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                  <div className="flex items-center space-x-1.5 border-b border-slate-100 pb-3">
                    <CheckCircle2 className="h-4.5 w-4.5 text-green-500" />
                    <h4 className="text-sm font-bold text-slate-800">Matching Skills ({matchResult.matchingSkills.length})</h4>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-400">Technologies and traits on your resume that align with requirements</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {matchResult.matchingSkills.map((s, i) => (
                      <span key={i} className="rounded-md bg-green-50 border border-green-100 px-2.5 py-1 text-xs font-bold text-green-700">
                        ✓ {s}
                      </span>
                    ))}
                    {matchResult.matchingSkills.length === 0 && (
                      <p className="text-xs text-slate-400">No overlapping skills detected.</p>
                    )}
                  </div>
                </div>

                {/* Missing Skills */}
                <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                  <div className="flex items-center space-x-1.5 border-b border-slate-100 pb-3">
                    <AlertCircle className="h-4.5 w-4.5 text-red-500" />
                    <h4 className="text-sm font-bold text-slate-800">Missing Core Skills ({matchResult.missingSkills.length})</h4>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-400">Critical requirements requested in JD but not identified on your resume</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {matchResult.missingSkills.map((s, i) => (
                      <span key={i} className="rounded-md bg-red-50 border border-red-100 px-2.5 py-1 text-xs font-bold text-red-700">
                        + {s}
                      </span>
                    ))}
                    {matchResult.missingSkills.length === 0 && (
                      <p className="text-xs text-slate-400">Incredible! All core posting skills are matched.</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Tailoring Improvement recommendations */}
              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm text-left">
                <div className="flex items-center space-x-1.5 border-b border-slate-100 pb-3">
                  <Sparkles className="h-4.5 w-4.5 text-[#FFC107]" />
                  <h4 className="text-sm font-bold text-slate-800">Resume Tailoring & Optimization Suggestions</h4>
                </div>
                <p className="mt-1 text-[11px] text-slate-400">Actionable edits to modify and inject missing keywords to fit this exact posting</p>
                <div className="mt-4 space-y-3">
                  {matchResult.improvementSuggestions.map((s, i) => (
                    <div key={i} className="flex items-start space-x-3 text-xs text-slate-700 leading-relaxed">
                      <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-blue-50 font-bold text-[#1565C0] text-[10px]">
                        {i + 1}
                      </span>
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Strategic Career Guidance */}
              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm text-left">
                <div className="flex items-center space-x-1.5 border-b border-slate-100 pb-3">
                  <Compass className="h-4.5 w-4.5 text-[#1565C0]" />
                  <h4 className="text-sm font-bold text-slate-800">SaaS Interview Strategy & Guidance</h4>
                </div>
                <p className="mt-1 text-[11px] text-slate-400">Enterprise advice on framing experience and preparing core conversation talking points</p>
                <div className="mt-4 rounded-xl bg-slate-50 p-4 border border-slate-100">
                  <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">{matchResult.careerGuidance}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

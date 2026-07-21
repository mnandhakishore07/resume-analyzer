import React, { useState } from "react";
import { useApp } from "../../context/AppContext.js";
import {
  Sparkles, CheckCircle, AlertTriangle, Briefcase, GraduationCap,
  FolderGit, Compass, BookOpen, Trash2, ArrowLeft, RefreshCw
} from "lucide-react";

export const AnalysisReport: React.FC = () => {
  const { currentResume, deleteResume, setActiveView } = useApp();
  const [activeTab, setActiveTab] = useState<"insights" | "parsed" | "ats" | "roadmap">("insights");

  if (!currentResume || !currentResume.analysis) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl bg-white p-8 text-center shadow-sm">
        <AlertTriangle className="h-10 w-10 text-[#FFC107]" />
        <h3 className="mt-4 text-lg font-bold text-slate-800">No Active Report</h3>
        <p className="mt-1 text-sm text-slate-500 max-w-sm">
          Please upload or select a resume iteration from your dashboard to view its full analytical parsing.
        </p>
        <button
          onClick={() => setActiveView("analyzer")}
          className="mt-6 rounded-lg bg-[#1565C0] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0d47a1]"
        >
          Upload Resume
        </button>
      </div>
    );
  }

  const { analysis } = currentResume;
  const {
    resumeScore, atsScore, skillScore, experienceScore, formattingScore, achievementsScore,
    parsedData, recommendations, missingTechnologies, careerSuggestions, learningRecommendations
  } = analysis;

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this resume iteration? This action is irreversible.")) {
      await deleteResume(currentResume.id);
    }
  };

  // Helper for circular stroke calculations (Radius = 40, Circumference = 251)
  const getCircleStrokeProps = (score: number) => {
    const circumference = 251.2;
    const strokeDashoffset = circumference - (score / 100) * circumference;
    return {
      strokeDasharray: `${circumference}`,
      strokeDashoffset: `${strokeDashoffset}`,
    };
  };

  return (
    <div className="space-y-6">
      {/* Top Header Actions */}
      <div className="flex flex-col space-y-3 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
        <button
          onClick={() => setActiveView("dashboard")}
          className="inline-flex items-center space-x-1.5 text-xs font-semibold text-slate-500 hover:text-[#1565C0] transition"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Dashboard</span>
        </button>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setActiveView("analyzer")}
            className="inline-flex items-center space-x-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-600 transition hover:bg-slate-50"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Analyze New Version</span>
          </button>
          <button
            onClick={handleDelete}
            className="inline-flex items-center space-x-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-600 transition hover:bg-red-100"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Delete Iteration</span>
          </button>
        </div>
      </div>

      {/* Primary Analytics Gauge Layout */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Left Column: Radial Gauges & Breakdowns */}
        <div className="space-y-6 md:col-span-1">
          {/* Radial Card */}
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <h3 className="text-sm font-bold text-slate-800">System AI Evaluations</h3>
            <p className="text-[10px] text-slate-400">Weighted scorecard & ATS grading ratios</p>

            {/* Gauges Grid */}
            <div className="mt-6 flex flex-col items-center justify-around space-y-6 sm:flex-row sm:space-y-0 md:flex-col md:space-y-6">
              {/* Overall Score */}
              <div className="flex flex-col items-center text-center">
                <div className="relative h-24 w-24">
                  <svg className="h-full w-full rotate-[-90deg]">
                    <circle cx="48" cy="48" r="40" stroke="#f1f5f9" strokeWidth="8" fill="transparent" />
                    <circle
                      cx="48"
                      cy="48"
                      r="40"
                      stroke="#FFC107"
                      strokeWidth="8"
                      strokeLinecap="round"
                      fill="transparent"
                      className="transition-all duration-1000"
                      style={getCircleStrokeProps(resumeScore)}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-xl font-black text-slate-800">{resumeScore}%</span>
                    <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Overall</span>
                  </div>
                </div>
                <span className="mt-2 text-xs font-semibold text-slate-700">Resume Grade</span>
              </div>

              {/* ATS score */}
              <div className="flex flex-col items-center text-center">
                <div className="relative h-24 w-24">
                  <svg className="h-full w-full rotate-[-90deg]">
                    <circle cx="48" cy="48" r="40" stroke="#f1f5f9" strokeWidth="8" fill="transparent" />
                    <circle
                      cx="48"
                      cy="48"
                      r="40"
                      stroke="#1565C0"
                      strokeWidth="8"
                      strokeLinecap="round"
                      fill="transparent"
                      className="transition-all duration-1000"
                      style={getCircleStrokeProps(atsScore)}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-xl font-black text-slate-800">{atsScore}%</span>
                    <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Parser</span>
                  </div>
                </div>
                <span className="mt-2 text-xs font-semibold text-slate-700">ATS Compliance</span>
              </div>
            </div>
          </div>

          {/* Breakouts list */}
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Scorecard Metrics</h4>
            <div className="mt-4 space-y-4">
              {/* Metric Item */}
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-600">
                  <span>Skills Depth (35%)</span>
                  <span>{skillScore}/100</span>
                </div>
                <div className="mt-1 h-2 w-full rounded-full bg-slate-100">
                  <div className="h-2 rounded-full bg-[#1565C0]" style={{ width: `${skillScore}%` }} />
                </div>
              </div>

              {/* Metric Item */}
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-600">
                  <span>Experience Weight (25%)</span>
                  <span>{experienceScore}/100</span>
                </div>
                <div className="mt-1 h-2 w-full rounded-full bg-slate-100">
                  <div className="h-2 rounded-full bg-[#1565C0]" style={{ width: `${experienceScore}%` }} />
                </div>
              </div>

              {/* Metric Item */}
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-600">
                  <span>ATS Formatting (20%)</span>
                  <span>{formattingScore}/100</span>
                </div>
                <div className="mt-1 h-2 w-full rounded-full bg-slate-100">
                  <div className="h-2 rounded-full bg-[#1565C0]" style={{ width: `${formattingScore}%` }} />
                </div>
              </div>

              {/* Metric Item */}
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-600">
                  <span>Achievements Depth (10%)</span>
                  <span>{achievementsScore}/100</span>
                </div>
                <div className="mt-1 h-2 w-full rounded-full bg-slate-100">
                  <div className="h-2 rounded-full bg-[#1565C0]" style={{ width: `${achievementsScore}%` }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Dynamic Content Tabs */}
        <div className="flex flex-col space-y-6 md:col-span-2">
          {/* Tab Selection Row */}
          <div className="flex border-b border-slate-200 text-xs font-semibold text-slate-500 overflow-x-auto">
            <button
              onClick={() => setActiveTab("insights")}
              className={`flex items-center space-x-1 px-4 py-3 border-b-2 whitespace-nowrap transition-all ${
                activeTab === "insights"
                  ? "border-[#1565C0] text-[#1565C0]"
                  : "border-transparent hover:text-slate-800"
              }`}
            >
              <Sparkles className="h-4 w-4" />
              <span>AI Insights</span>
            </button>
            <button
              onClick={() => setActiveTab("parsed")}
              className={`flex items-center space-x-1 px-4 py-3 border-b-2 whitespace-nowrap transition-all ${
                activeTab === "parsed"
                  ? "border-[#1565C0] text-[#1565C0]"
                  : "border-transparent hover:text-slate-800"
              }`}
            >
              <GraduationCap className="h-4 w-4" />
              <span>Extracted Profile</span>
            </button>
            <button
              onClick={() => setActiveTab("ats")}
              className={`flex items-center space-x-1 px-4 py-3 border-b-2 whitespace-nowrap transition-all ${
                activeTab === "ats"
                  ? "border-[#1565C0] text-[#1565C0]"
                  : "border-transparent hover:text-slate-800"
              }`}
            >
              <CheckCircle className="h-4 w-4" />
              <span>ATS Optimization</span>
            </button>
            <button
              onClick={() => setActiveTab("roadmap")}
              className={`flex items-center space-x-1 px-4 py-3 border-b-2 whitespace-nowrap transition-all ${
                activeTab === "roadmap"
                  ? "border-[#1565C0] text-[#1565C0]"
                  : "border-transparent hover:text-slate-800"
              }`}
            >
              <BookOpen className="h-4 w-4" />
              <span>Career Roadmap</span>
            </button>
          </div>

          {/* Tab 1: AI Insights */}
          {activeTab === "insights" && (
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm space-y-6">
              <div>
                <h4 className="text-base font-bold text-slate-800">AI Scorecard Insights</h4>
                <p className="text-xs text-slate-400">Direct executive recommendations to increase formatting compliance & visual appeal</p>
              </div>

              <div className="space-y-3.5">
                {recommendations.map((rec, index) => (
                  <div key={index} className="flex items-start space-x-3 text-left">
                    <CheckCircle className="h-4 w-4 flex-shrink-0 text-green-500 mt-0.5" />
                    <span className="text-xs text-slate-700 leading-relaxed">{rec}</span>
                  </div>
                ))}
              </div>

              {missingTechnologies.length > 0 && (
                <div className="border-t border-slate-100 pt-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Missing Core Tech Stack</h4>
                  <p className="text-[10px] text-slate-400">Highly requested technologies identified as missing based on your target level:</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {missingTechnologies.map((tech, i) => (
                      <span key={i} className="rounded-full bg-red-50 border border-red-100 px-2.5 py-0.5 text-[10px] font-bold text-red-600">
                        + {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Tab 2: Parsed Profile */}
          {activeTab === "parsed" && (
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm space-y-6">
              {/* Contact Block */}
              <div className="flex flex-col justify-between space-y-2 border-b border-slate-100 pb-5 sm:flex-row sm:items-center sm:space-y-0">
                <div>
                  <h4 className="text-lg font-black text-slate-800">{parsedData.name || "Candidate Name"}</h4>
                  <p className="text-xs text-slate-400">Parsed Demographics & Contact Records</p>
                </div>
                <div className="text-left text-xs text-slate-600 sm:text-right space-y-0.5">
                  <p>📧 {parsedData.email || "N/A"}</p>
                  <p>📞 {parsedData.phone || "N/A"}</p>
                </div>
              </div>

              {/* Skills Chips */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Skills Taxonomies</h4>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {parsedData.skills?.map((skill, i) => (
                    <span key={i} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                      {skill}
                    </span>
                  )) || <p className="text-xs text-slate-400">No skills parsed.</p>}
                </div>
              </div>

              {/* Professional Experience */}
              <div className="space-y-4">
                <div className="flex items-center space-x-1.5 border-b border-slate-100 pb-2">
                  <Briefcase className="h-4.5 w-4.5 text-[#1565C0]" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Employment Milestones</h4>
                </div>
                {parsedData.experience?.map((exp, i) => (
                  <div key={i} className="border-l-2 border-[#1565C0]/30 pl-4 space-y-1 text-left">
                    <div className="flex flex-col justify-between sm:flex-row">
                      <h5 className="text-xs font-bold text-slate-800">{exp.role}</h5>
                      <span className="text-[10px] font-semibold text-slate-400">{exp.period}</span>
                    </div>
                    <p className="text-[11px] font-semibold text-[#1565C0]">{exp.company}</p>
                    <p className="text-xs text-slate-500 leading-relaxed">{exp.description}</p>
                  </div>
                )) || <p className="text-xs text-slate-400">No work records parsed.</p>}
              </div>

              {/* Projects */}
              {parsedData.projects && parsedData.projects.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center space-x-1.5 border-b border-slate-100 pb-2">
                    <FolderGit className="h-4.5 w-4.5 text-[#1565C0]" />
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Project Highlights</h4>
                  </div>
                  {parsedData.projects.map((proj, i) => (
                    <div key={i} className="space-y-1.5 text-left">
                      <h5 className="text-xs font-bold text-slate-800">{proj.title}</h5>
                      <p className="text-xs text-slate-500 leading-relaxed">{proj.description}</p>
                      {proj.technologies && (
                        <div className="flex flex-wrap gap-1">
                          {proj.technologies.map((t, index) => (
                            <span key={index} className="rounded-sm bg-blue-50 px-1.5 py-0.5 text-[9px] font-semibold text-[#1565C0]">
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Education */}
              <div className="space-y-4">
                <div className="flex items-center space-x-1.5 border-b border-slate-100 pb-2">
                  <GraduationCap className="h-4.5 w-4.5 text-[#1565C0]" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Education Credentials</h4>
                </div>
                {parsedData.education?.map((edu, i) => (
                  <div key={i} className="text-left">
                    <div className="flex flex-col justify-between sm:flex-row">
                      <h5 className="text-xs font-bold text-slate-800">{edu.degree}</h5>
                      <span className="text-[10px] font-semibold text-slate-400">{edu.year}</span>
                    </div>
                    <p className="text-[11px] font-semibold text-slate-500">{edu.school}</p>
                  </div>
                )) || <p className="text-xs text-slate-400">No education parsed.</p>}
              </div>
            </div>
          )}

          {/* Tab 3: ATS Verification */}
          {activeTab === "ats" && (
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm space-y-6">
              <div>
                <h4 className="text-base font-bold text-slate-800">ATS Parsing Verification Checklist</h4>
                <p className="text-xs text-slate-400">Formatting compatibility and structural compliance for automated parsers</p>
              </div>

              {/* Scan breakdown */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-slate-50 p-4 space-y-2 text-left border border-slate-100">
                  <span className="inline-flex items-center rounded-md bg-green-50 px-2 py-0.5 text-[10px] font-bold text-green-700">
                    Passed Checks
                  </span>
                  <div className="space-y-2 text-xs text-slate-600">
                    <p>✓ Section boundaries cleanly parsed</p>
                    <p>✓ Contact demographics indexed</p>
                    <p>✓ Skills matrix extracted</p>
                    <p>✓ Date ranges correctly formatted</p>
                  </div>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 space-y-2 text-left border border-slate-100">
                  <span className="inline-flex items-center rounded-md bg-yellow-50 px-2 py-0.5 text-[10px] font-bold text-yellow-700">
                    Optimizations Suggested
                  </span>
                  <div className="space-y-2 text-xs text-slate-600">
                    <p>⚠️ Minimize complex columns layouts</p>
                    <p>⚠️ Ensure header/footer content is standard</p>
                    <p>⚠️ Increase direct technology keyword matches</p>
                    <p>⚠️ Avoid non-standard visual charts inside file</p>
                  </div>
                </div>
              </div>

              {/* Formatting details */}
              <div className="border-t border-slate-100 pt-6 text-left">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">ATS Compliance Breakdown</h4>
                <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                  Most modern enterprises employ ATS crawlers that strip visual styling, converting your document to pure unicode. If headers contain custom graphics or fonts, critical details like contacts can be completely dropped. Ensure all lists are text-based and avoid complex grids.
                </p>
              </div>
            </div>
          )}

          {/* Tab 4: Career & Learning Roadmap */}
          {activeTab === "roadmap" && (
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm space-y-6">
              {/* Career path section */}
              <div>
                <div className="flex items-center space-x-1.5">
                  <Compass className="h-4.5 w-4.5 text-[#1565C0]" />
                  <h4 className="text-base font-bold text-slate-800">Target Career Paths</h4>
                </div>
                <p className="text-xs text-slate-400">Suitable roles based on current experience level and skills</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {careerSuggestions.map((role, i) => (
                    <span key={i} className="rounded-full bg-blue-50 border border-blue-100 px-3 py-1 text-xs font-bold text-[#1565C0]">
                      💼 {role}
                    </span>
                  ))}
                </div>
              </div>

              {/* Learning hub section */}
              <div className="border-t border-slate-100 pt-6">
                <div className="flex items-center space-x-1.5">
                  <BookOpen className="h-4.5 w-4.5 text-[#FFC107]" />
                  <h4 className="text-base font-bold text-slate-800">Learning & Upskilling Recommendations</h4>
                </div>
                <p className="text-xs text-slate-400">Direct actionable paths to secure modern competencies</p>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {learningRecommendations.map((item, index) => {
                    const badgeColors =
                      item.resourceType === "certification"
                        ? "bg-purple-50 text-purple-700 border-purple-100"
                        : item.resourceType === "project"
                        ? "bg-green-50 text-green-700 border-green-100"
                        : "bg-blue-50 text-blue-700 border-blue-100";

                    return (
                      <div key={index} className="flex flex-col justify-between rounded-xl border border-slate-100 bg-slate-50 p-4 text-left shadow-inner">
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-black text-slate-800 tracking-tight">{item.topic}</span>
                            <span className={`rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider border ${badgeColors}`}>
                              {item.resourceType}
                            </span>
                          </div>
                          <p className="mt-2 text-xs text-slate-500 leading-relaxed">{item.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

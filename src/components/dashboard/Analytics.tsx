import React from "react";
import { useApp } from "../../context/AppContext.js";
import { Award, Briefcase, FileText, Sparkles, TrendingUp, HelpCircle, AlertCircle, CheckCircle, ChevronRight, Play } from "lucide-react";

export const Analytics: React.FC = () => {
  const { stats, viewReport, deleteResume, setActiveView, resumes } = useApp();

  if (!stats) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl bg-white p-8 text-center shadow-sm border border-slate-200">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-50 text-slate-400">
          <HelpCircle className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-base font-bold text-slate-800">No Analytics Available</h3>
        <p className="mt-1.5 text-xs text-slate-500 max-w-sm">
          Please upload and analyze your first resume iteration to populate the High Density Career Intelligence dashboard.
        </p>
        <button
          onClick={() => setActiveView("analyzer")}
          className="mt-6 rounded-lg bg-[#1565C0] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#0d47a1] transition-all"
        >
          Begin AI Parsing Check
        </button>
      </div>
    );
  }

  const { totalResumes, averageScore, averageAtsScore, recentAnalyses, skillDistribution, improvementProgress } = stats;

  // Determine descriptive grades based on scores
  const getOverallGrade = (score: number) => {
    if (score >= 85) return "Excellent";
    if (score >= 70) return "Very Good";
    if (score >= 50) return "Needs Edge";
    return "Action Required";
  };

  const getAtsGrade = (score: number) => {
    if (score >= 85) return "High Pass";
    if (score >= 70) return "Medium Pass";
    return "Fix Formatting";
  };

  // Get dynamic sample recommendations or actual ones from current resume
  const hasHistory = recentAnalyses.length > 0;
  const topResume = hasHistory ? recentAnalyses[0] : null;
  const currentRecommendations = topResume?.analysis?.recommendations || [
    "Quantify your tenure. Instead of 'Led a team', use 'Scaled infrastructure serving 2M users, reducing latency by 45%.'",
    "Your resume uses a multi-column layout which might confuse legacy ATS. Consider the 'Standard Enterprise' structure for AWS roles.",
    "You possess React proficiency. Mentioning Next.js 15+ specifically would boost your matching for Fintech companies."
  ];

  const currentMissingTech = topResume?.analysis?.missingTechnologies || [
    "Kubernetes Orchestration",
    "Terraform IaC",
    "Docker Containerization"
  ];

  return (
    <div className="space-y-6">
      {/* SECTION 1: 4-COLUMN PREMIUM COMPACT KPI BANNER */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: Overall score */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4 text-left">
          <div className="h-12 w-12 rounded-full border-4 border-[#FFC107] flex items-center justify-center text-xs font-black text-slate-800 flex-shrink-0">
            {averageScore}%
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">
              Overall Score
            </div>
            <div className="text-base font-black text-[#1565C0]">
              {getOverallGrade(averageScore)}
            </div>
          </div>
        </div>

        {/* KPI 2: ATS Compliance */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4 text-left">
          <div className="h-12 w-12 rounded-full border-4 border-emerald-500 flex items-center justify-center text-xs font-black text-slate-800 flex-shrink-0">
            {averageAtsScore}%
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">
              ATS Optimization
            </div>
            <div className="text-base font-black text-emerald-600">
              {getAtsGrade(averageAtsScore)}
            </div>
          </div>
        </div>

        {/* KPI 3: Skill Density Index */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4 text-left">
          <div className="h-12 w-12 rounded-full border-4 border-[#1565C0] flex items-center justify-center text-xs font-black text-slate-800 flex-shrink-0">
            {Math.round(averageScore * 0.95)}%
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">
              Skill Density
            </div>
            <div className="text-base font-black text-[#1565C0]">
              Needs Edge
            </div>
          </div>
        </div>

        {/* KPI 4: Neural Active Status block */}
        <div className="bg-[#1565C0] p-4 rounded-xl shadow-md flex items-center justify-between text-white text-left col-span-2 lg:col-span-1">
          <div className="flex flex-col">
            <div className="text-[10px] font-bold text-blue-200 uppercase tracking-widest mb-1">
              AI Status
            </div>
            <div className="text-base font-black leading-tight">
              Neural Engine Active
            </div>
          </div>
          <div className="bg-blue-500/30 p-2 rounded-lg text-white font-bold text-lg leading-none">
            ⚡
          </div>
        </div>
      </section>

      {/* SECTION 2: 2-COLUMN DENSE BENTO GRID WORKSPACE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Section: Skill Gap & Recent Resume History (Spans 8 cols) */}
        <div className="lg:col-span-8 space-y-6 flex flex-col">
          
          {/* Bento Subcard 1: Skill Gap Analysis */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm text-left">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold flex items-center gap-2 text-sm text-slate-800">
                Skill Gap Analysis{" "}
                <span className="px-2 py-0.5 bg-slate-100 text-[9px] font-bold rounded text-slate-500 uppercase">
                  Target Level: Staff Architect
                </span>
              </h2>
              <button 
                onClick={() => setActiveView("analyzer")}
                className="text-[#1565C0] text-xs font-bold hover:underline"
              >
                Scan Skills Stack →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Strengths List */}
              <div className="flex flex-col gap-2">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Top Strengths
                </div>
                {skillDistribution.slice(0, 2).map((skill, index) => (
                  <div key={index} className="p-3 bg-emerald-50 rounded-lg border border-emerald-100 text-left">
                    <div className="text-xs font-bold text-emerald-700">{skill.name}</div>
                    <div className="text-[9px] text-emerald-600 mt-1 italic font-medium">
                      Indexed in {skill.count} doc(s)
                    </div>
                  </div>
                ))}
                {skillDistribution.length === 0 && (
                  <div className="p-3 text-xs text-slate-400 italic">No strengths indexed yet.</div>
                )}
              </div>

              {/* Missing Skills List */}
              <div className="flex flex-col gap-2">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Missing Skills
                </div>
                {currentMissingTech.slice(0, 2).map((tech, index) => (
                  <div key={index} className="p-3 bg-[#FFC107]/10 rounded-lg border border-[#FFC107]/20 text-left">
                    <div className="text-xs font-bold text-[#b48600]">{tech}</div>
                    <div className="text-[9px] text-amber-600 mt-1 font-medium">
                      Crucial for High-Scale Roles
                    </div>
                  </div>
                ))}
              </div>

              {/* Skill Trend Bar-Charts */}
              <div className="flex flex-col gap-2">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Indexing Density
                </div>
                <div className="flex-1 bg-slate-50/50 p-3 rounded-lg border border-slate-100 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    {skillDistribution.slice(0, 3).map((skill, index) => {
                      const maxVal = Math.max(...skillDistribution.map(s => s.count), 1);
                      const widthPct = (skill.count / maxVal) * 100;
                      return (
                        <div key={index} className="text-left space-y-0.5">
                          <div className="flex justify-between text-[9px] font-bold text-slate-600">
                            <span className="truncate max-w-[80px]">{skill.name}</span>
                            <span>{skill.count} docs</span>
                          </div>
                          <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                            <div className="h-full bg-[#1565C0]" style={{ width: `${widthPct}%` }}></div>
                          </div>
                        </div>
                      );
                    })}
                    {skillDistribution.length === 0 && (
                      <div className="text-[10px] text-slate-400 italic text-center py-2">No skills scanned.</div>
                    )}
                  </div>
                  <div className="text-[8px] text-slate-400 font-bold uppercase tracking-wider text-right border-t border-slate-100 pt-1.5 mt-1">
                    Taxonomy Volume
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bento Subcard 2: Recent Resume History */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm text-left flex-grow">
            <h2 className="font-bold text-sm text-slate-800 mb-3">Recent Resume History</h2>
            <div className="space-y-3">
              {recentAnalyses.slice(0, 3).map((resume) => (
                <div 
                  key={resume.id}
                  onClick={() => viewReport(resume)}
                  className="flex items-center justify-between p-2.5 hover:bg-slate-50 rounded-lg transition-colors border border-transparent hover:border-slate-100 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 bg-red-100 text-red-600 flex items-center justify-center rounded text-[10px] font-black">
                      PDF
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-800 truncate max-w-[180px] sm:max-w-xs" title={resume.fileName}>
                        {resume.fileName}
                      </div>
                      <div className="text-[9px] text-slate-400 font-medium">
                        Processed: {new Date(resume.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-4">
                    <div>
                      <div className="text-xs font-black text-[#1565C0]">
                        {resume.analysis?.atsScore || 0}%
                      </div>
                      <div className="text-[8px] text-slate-400 font-bold uppercase tracking-widest">
                        ATS
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-slate-300" />
                  </div>
                </div>
              ))}
              {recentAnalyses.length === 0 && (
                <p className="text-xs text-slate-400 italic py-4 text-center">No resume history recorded yet.</p>
              )}
            </div>
          </div>
        </div>

        {/* Right Section: AI Recommendations (Spans 4 cols) */}
        <div className="lg:col-span-4 bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col text-left">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold flex items-center gap-2 text-sm text-slate-800">
              <span className="w-2 h-4 bg-[#FFC107] rounded-sm inline-block"></span>{" "}
              AI Recommendations
            </h2>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto max-h-[360px] pr-1 scrollbar-thin">
            {/* Recommendation Card 1: Impact Strategy */}
            <div className="p-4 rounded-xl border-l-4 border-l-[#1565C0] bg-slate-50/50 space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#1565C0]">Impact Strategy</span>
                <span className="text-[9px] px-1.5 py-0.5 bg-blue-100 text-blue-700 rounded font-bold">
                  High Impact
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {currentRecommendations[0] || "Quantify your tenure details with absolute numbers and concrete user impacts."}
              </p>
            </div>

            {/* Recommendation Card 2: ATS Format */}
            <div className="p-4 rounded-xl border-l-4 border-l-[#FFC107] bg-amber-50/30 space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-amber-700">ATS Recovery</span>
                <span className="text-[9px] px-1.5 py-0.5 bg-amber-100 text-amber-700 rounded font-bold">
                  Critical
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {currentRecommendations[1] || "Simplify layouts. Multi-column spacing and non-standard symbols confuse automated parsers."}
              </p>
            </div>

            {/* Recommendation Card 3: Skill Optimization */}
            <div className="p-4 rounded-xl border-l-4 border-l-emerald-500 bg-emerald-50/30 space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-emerald-700">Skill Optimization</span>
                <span className="text-[9px] px-1.5 py-0.5 bg-emerald-100 text-emerald-700 rounded font-bold">
                  Suggested
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {currentRecommendations[2] || "Add exact target technology keywords inside your employment summaries."}
              </p>
            </div>
          </div>

          {/* Upload Resume CTA at bottom of right column */}
          <button
            onClick={() => setActiveView("analyzer")}
            className="w-full py-3 bg-[#FFC107] hover:bg-[#FFB300] text-[#0F172A] font-black rounded-lg mt-5 shadow-sm transition-all text-xs uppercase tracking-widest leading-none"
          >
            Upload New Resume Iteration
          </button>
        </div>

      </div>

      {/* SECTION 3: PROGRESS TIMELINE CHART AND HISTORIC LIST */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Progress Line Plot */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm text-left">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-800">Improvement Progress</h3>
              <p className="text-[10px] text-slate-400">Iterative improvement tracking across uploads</p>
            </div>
            <TrendingUp className="h-4.5 w-4.5 text-[#FFC107]" />
          </div>

          {improvementProgress.length < 2 ? (
            <div className="flex min-h-[160px] flex-col items-center justify-center text-center">
              <span className="text-xs text-slate-400 max-w-[240px] leading-relaxed">
                Upload at least two resume versions to view your performance timeline graph.
              </span>
            </div>
          ) : (
            <div className="mt-4 flex h-40 flex-col justify-between">
              {/* Line graph visualization */}
              <div className="relative flex-1">
                <svg className="h-full w-full overflow-visible" preserveAspectRatio="none">
                  {/* Graph Grid Lines */}
                  {[0, 25, 50, 75, 100].map((line, i) => {
                    const y = 100 - line;
                    return (
                      <line
                        key={i}
                        x1="0%"
                        y1={`${y}%`}
                        x2="100%"
                        y2={`${y}%`}
                        stroke="#f1f5f9"
                        strokeWidth="1"
                        strokeDasharray="4"
                      />
                    );
                  })}

                  {/* Draw the area and line path */}
                  {(() => {
                    const points = improvementProgress.map((item, index) => {
                      const x = (index / (improvementProgress.length - 1)) * 100;
                      const y = 100 - item.score;
                      return { x, y, label: item.date, val: item.score };
                    });

                    const linePath = points.map((p) => `${p.x}%,${p.y}%`).join(" L ");
                    const areaPath = `${points[0].x}%,100% L ${linePath} L ${points[points.length - 1].x}%,100% Z`;

                    return (
                      <>
                        <path
                          d={`M ${areaPath}`}
                          fill="url(#grad-blue)"
                          className="opacity-15"
                        />
                        <path
                          d={`M ${linePath}`}
                          fill="none"
                          stroke="#1565C0"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />

                        <defs>
                          <linearGradient id="grad-blue" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#1565C0" />
                            <stop offset="100%" stopColor="#fff" />
                          </linearGradient>
                        </defs>

                        {points.map((p, i) => (
                          <g key={i}>
                            <circle
                              cx={`${p.x}%`}
                              cy={`${p.y}%`}
                              r="4"
                              fill="#FFC107"
                              stroke="#1565C0"
                              strokeWidth="2"
                              className="cursor-pointer transition hover:scale-125"
                            />
                            <text
                              x={`${p.x}%`}
                              y={`${p.y - 7}%`}
                              textAnchor="middle"
                              className="font-sans text-[9px] font-bold fill-slate-700"
                            >
                              {p.val}%
                            </text>
                          </g>
                        ))}
                      </>
                    );
                  })()}
                </svg>
              </div>

              {/* X-Axis labels */}
              <div className="mt-2.5 flex justify-between px-1 text-[9px] font-bold text-slate-400">
                {improvementProgress.map((item, i) => (
                  <span key={i}>{item.date}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Skill Volume Distribution Breakdown */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm text-left">
          <h3 className="text-sm font-bold text-slate-800">Top Extracted Skills Taxonomy</h3>
          <p className="text-[10px] text-slate-400">Scan volume of verified technologies indexed across your history</p>

          {skillDistribution.length === 0 ? (
            <div className="flex min-h-[160px] items-center justify-center text-xs text-slate-400">
              No skills indexed yet. Please process a resume iteration.
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {skillDistribution.slice(0, 4).map((skill, index) => {
                const maxCount = skillDistribution[0]?.count || 1;
                const pct = (skill.count / maxCount) * 100;
                return (
                  <div key={index} className="space-y-1">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-700 font-semibold">{skill.name}</span>
                      <span className="text-slate-400 text-[10px] font-bold">{skill.count} file(s)</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100">
                      <div
                        className="h-2 rounded-full bg-[#1565C0] transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};


import React from "react";
import { useApp } from "../../context/AppContext.js";
import { FileText, Compass, Award, Shield, Sparkles, CheckCircle, Star } from "lucide-react";

export const Landing: React.FC = () => {
  const { user, setActiveView } = useApp();

  const handleStart = () => {
    if (user) {
      setActiveView("analyzer");
    } else {
      setActiveView("register");
    }
  };

  return (
    <div className="space-y-20 py-8">
      {/* 1. Hero Presentation Section */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left text */}
            <div className="text-left lg:col-span-7 space-y-6">
              <span className="inline-flex items-center space-x-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#1565C0]">
                <Sparkles className="h-3.5 w-3.5 text-[#FFC107]" />
                <span>Next-Gen Career Intelligence Platform</span>
              </span>
              <h1 className="font-sans text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl leading-[1.1]">
                Optimize Your Resume for <span className="text-[#1565C0]">Enterprise ATS</span> Systems
              </h1>
              <p className="text-sm text-slate-500 max-w-xl leading-relaxed">
                Grade your resume iterations, parse candidate skills, evaluate keyword densities, and compare compatible profiles with job descriptions using state-of-the-art Gemini intelligence.
              </p>
              <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3.5">
                <button
                  onClick={handleStart}
                  className="rounded-xl bg-[#1565C0] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#0d47a1] hover:shadow-xl hover:translate-y-[-1px]"
                >
                  Analyze Your Resume Free
                </button>
                <button
                  onClick={() => setActiveView(user ? "job-matcher" : "login")}
                  className="rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
                >
                  Match Job Description
                </button>
              </div>

              {/* Verified Badges */}
              <div className="flex flex-wrap items-center gap-6 pt-2 text-xs text-slate-400">
                <span className="flex items-center space-x-1">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>Real-Time Parsing</span>
                </span>
                <span className="flex items-center space-x-1">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>Gemini 3.5 AI Engine</span>
                </span>
                <span className="flex items-center space-x-1">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>SaaS Privacy Guard</span>
                </span>
              </div>
            </div>

            {/* Right Illustrative Mockup Card */}
            <div className="lg:col-span-5 relative">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#FFC107] to-[#1565C0] opacity-10 blur-xl" />
              <div className="relative rounded-2xl border border-slate-100 bg-white p-6 shadow-xl text-left space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Mock Analysis Report</span>
                    <h3 className="text-sm font-bold text-slate-800">Senior React Engineer</h3>
                  </div>
                  <span className="rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-black text-green-600 border border-green-100">
                    ATS Passed
                  </span>
                </div>

                {/* Score meters simulation */}
                <div className="grid grid-cols-2 gap-4 py-2">
                  <div className="rounded-xl bg-slate-50 p-3 text-center border border-slate-100">
                    <span className="text-xl font-black text-slate-800">92%</span>
                    <span className="block text-[9px] font-bold uppercase tracking-wide text-slate-400 mt-0.5">Overall Score</span>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3 text-center border border-slate-100">
                    <span className="text-xl font-black text-[#1565C0]">95%</span>
                    <span className="block text-[9px] font-bold uppercase tracking-wide text-slate-400 mt-0.5">ATS Score</span>
                  </div>
                </div>

                {/* Extracted traits summary list */}
                <div className="space-y-2 text-xs text-slate-600">
                  <p className="font-semibold text-slate-700 text-[11px] uppercase tracking-wider text-slate-400">Identified Gaps & suggestions:</p>
                  <p className="flex items-start space-x-1.5">
                    <span className="text-[#FFC107]">✦</span>
                    <span>Inject cloud deployment metrics in experience description</span>
                  </p>
                  <p className="flex items-start space-x-1.5">
                    <span className="text-[#FFC107]">✦</span>
                    <span>Consolidate multiple page spacing headers</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Scoring Architecture Info */}
      <section className="bg-white border-y border-slate-100 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1565C0]">Precision Algorithm</span>
          <h2 className="font-sans text-2xl font-extrabold text-slate-800 sm:text-3xl">
            Our Enterprise Resume Scoring Model
          </h2>
          <p className="text-xs text-slate-400 max-w-xl mx-auto">
            Our scorecard doesn't guess. We break down your experience into professional components using enterprise parsing ratios:
          </p>

          <div className="grid gap-6 mt-10 sm:grid-cols-2 lg:grid-cols-5 text-left">
            {/* Metric 1 */}
            <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-5 space-y-2">
              <span className="text-sm font-black text-[#1565C0] block">35%</span>
              <h4 className="text-xs font-bold text-slate-800">Skills Depth</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">Tech-stack taxonomy and matches to standard engineering profiles.</p>
            </div>
            {/* Metric 2 */}
            <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-5 space-y-2">
              <span className="text-sm font-black text-[#1565C0] block">25%</span>
              <h4 className="text-xs font-bold text-slate-800">Employment Depth</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">Duration, company branding prestige, and responsibility levels.</p>
            </div>
            {/* Metric 3 */}
            <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-5 space-y-2">
              <span className="text-sm font-black text-[#1565C0] block">20%</span>
              <h4 className="text-xs font-bold text-slate-800">ATS Optimization</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">Keyword density matching and crawlability verification checks.</p>
            </div>
            {/* Metric 4 */}
            <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-5 space-y-2">
              <span className="text-sm font-black text-[#1565C0] block">10%</span>
              <h4 className="text-xs font-bold text-slate-800">Formatting Layout</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">Clean layout hierarchies, standard headings, and fonts.</p>
            </div>
            {/* Metric 5 */}
            <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-5 space-y-2">
              <span className="text-sm font-black text-[#1565C0] block">10%</span>
              <h4 className="text-xs font-bold text-slate-800">Achievements</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">Quantified impact milestones (e.g. percentages, metrics managed).</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Detailed Features Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-2">
          <h2 className="font-sans text-2xl font-black text-slate-800 sm:text-3xl">Comprehensive Career Suite</h2>
          <p className="text-xs text-slate-400">Everything candidate and recruiter users need in a single dashboard</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Card 1 */}
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm text-left space-y-4 transition hover:shadow-md">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-50 text-[#FFC107]">
              <FileText className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold text-slate-800">ATS Formatting Auditing</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Scan parsing errors before you submit. Our engine acts like enterprise crawlers to verify your document’s readability, listing layout fixes.
            </p>
          </div>

          {/* Card 2 */}
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm text-left space-y-4 transition hover:shadow-md">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#1565C0]">
              <Compass className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold text-slate-800">AI Upskilling Roadmaps</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Identify missing technical stacks and modern high-demand tools. Get immediate certifications recommendations, courses, and project blueprints.
            </p>
          </div>

          {/* Card 3 */}
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm text-left space-y-4 transition hover:shadow-md">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-600">
              <Award className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold text-slate-800">Semantic Job Matching</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Compare any uploaded resume with target job descriptions side-by-side. Get detailed lists of missing keywords, tailored edits, and strategic interview tips.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Customer Testimonials Section */}
      <section className="bg-slate-50 border-t border-slate-100 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10 text-center">
          <div className="space-y-2">
            <h2 className="font-sans text-2xl font-black text-slate-800 sm:text-3xl">Success Stories</h2>
            <p className="text-xs text-slate-400">Hear from candidates who landed offers using our optimization workflow</p>
          </div>

          <div className="grid gap-6 md:grid-cols-3 text-left">
            {/* Testimonial 1 */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="h-3.5 w-3.5 fill-[#FFC107] stroke-[#FFC107]" />
                ))}
              </div>
              <p className="text-xs text-slate-500 leading-relaxed italic">
                "I was sending out 50+ applications without any calls. After optimizing using the ATS layout checklists and adding the recommended projects, I landed 3 interviews in a single week!"
              </p>
              <div className="flex items-center space-x-3 border-t border-slate-100 pt-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 font-bold text-[#1565C0] text-xs">
                  JS
                </div>
                <div>
                  <span className="block text-xs font-bold text-slate-800">Johnathan S.</span>
                  <span className="block text-[10px] text-slate-400">Software Architect</span>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="h-3.5 w-3.5 fill-[#FFC107] stroke-[#FFC107]" />
                ))}
              </div>
              <p className="text-xs text-slate-500 leading-relaxed italic">
                "The Job Matcher is brilliant. It told me exactly which keywords were missing. By simply framing my cloud deployments using the suggestions, my compatibility jumped from 55% to 90%."
              </p>
              <div className="flex items-center space-x-3 border-t border-slate-100 pt-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 font-bold text-[#1565C0] text-xs">
                  ME
                </div>
                <div>
                  <span className="block text-xs font-bold text-slate-800">Maria E.</span>
                  <span className="block text-[10px] text-slate-400">DevOps Specialist</span>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="h-3.5 w-3.5 fill-[#FFC107] stroke-[#FFC107]" />
                ))}
              </div>
              <p className="text-xs text-slate-500 leading-relaxed italic">
                "As a recruiter, this platform helps me instantly extract candidate summaries, tech-stack taxonomies, and certifications without spending hours reading long-form documents."
              </p>
              <div className="flex items-center space-x-3 border-t border-slate-100 pt-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 font-bold text-[#1565C0] text-xs">
                  TK
                </div>
                <div>
                  <span className="block text-xs font-bold text-slate-800">Tanya K.</span>
                  <span className="block text-[10px] text-slate-400">Lead Tech Recruiter</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

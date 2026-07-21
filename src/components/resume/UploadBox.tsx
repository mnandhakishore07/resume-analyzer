import React, { useState, useRef } from "react";
import { useApp } from "../../context/AppContext.js";
import { UploadCloud, FileText, AlertCircle, RefreshCw } from "lucide-react";

export const UploadBox: React.FC = () => {
  const { uploadResume, isLoading, error, clearError } = useApp();
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [processingStage, setProcessingStage] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Interval timer for the AI Processing Pipeline animation
  const startProcessingAnimation = () => {
    const stages = [
      "Securing file upload stream...",
      "Extracting text layouts & layout metadata...",
      "Scanning content keywords for standard matching...",
      "Consulting Gemini neural models for skill taxonomy...",
      "Structuring ATS formatting score components...",
      "Evaluating certifications and experience milestones...",
      "Generating personalized learning paths & recommended courses...",
      "Formatting final executive intelligence report...",
    ];

    let current = 0;
    setProcessingStage(stages[0]);

    const interval = setInterval(() => {
      current++;
      if (current < stages.length) {
        setProcessingStage(stages[current]);
      } else {
        clearInterval(interval);
      }
    }, 2800);

    return () => clearInterval(interval);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFile = async (file: File) => {
    clearError();

    // Check size limit (30MB)
    if (file.size > 30 * 1024 * 1024) {
      alert("File is too large. Maximum size is 30MB.");
      return;
    }

    // Check type (PDF or plain TXT)
    const isPDF = file.type === "application/pdf" || file.name.endsWith(".pdf");
    const isTXT = file.type === "text/plain" || file.name.endsWith(".txt");

    if (!isPDF && !isTXT) {
      alert("Unsupported file format. Please upload a PDF or plain Text (.txt) file.");
      return;
    }

    setSelectedFile(file);
    startProcessingAnimation();

    // Read file as Base64
    const reader = new FileReader();
    reader.onload = async (e) => {
      const base64 = e.target?.result as string;
      if (base64) {
        // Format size nicely
        const sizeStr = file.size > 1024 * 1024
          ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
          : `${(file.size / 1024).toFixed(0)} KB`;

        await uploadResume(file.name, sizeStr, base64, file.type);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      await processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      await processFile(e.target.files[0]);
    }
  };

  const onButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="mx-auto max-w-2xl">
      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-xl font-bold tracking-tight text-slate-800 sm:text-2xl">Analyze Your Resume</h2>
        <p className="mt-1 text-xs text-slate-400">
          Upload your resume in PDF or TXT format. Our enterprise AI engine extracts profile metrics, grades ATS format compatibility, and lists direct optimization strategies.
        </p>

        {/* Error Alert */}
        {error && (
          <div className="mt-5 flex items-start space-x-2.5 rounded-xl bg-red-50 p-4 text-xs font-medium text-red-700">
            <AlertCircle className="h-5 w-5 flex-shrink-0" />
            <div className="flex-1">
              <span className="font-bold">Parsing Error: </span>
              {error}
            </div>
            <button onClick={clearError} className="font-bold uppercase tracking-wider text-red-500 hover:text-red-700">
              Clear
            </button>
          </div>
        )}

        {/* Upload Container States */}
        {isLoading ? (
          <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 py-16 text-center">
            <div className="relative">
              <div className="h-14 w-14 animate-spin rounded-full border-4 border-slate-100 border-t-[#1565C0]" />
              <RefreshCw className="absolute inset-0 m-auto h-5 w-5 animate-spin text-[#FFC107] duration-1000" />
            </div>
            <h4 className="mt-6 text-base font-bold text-[#1565C0]">AI Parser Active</h4>
            <div className="mt-2 h-1.5 w-48 overflow-hidden rounded-full bg-slate-100">
              <div className="h-1.5 animate-infinite-loading rounded-full bg-[#FFC107]" />
            </div>
            <p className="mt-3 text-xs font-semibold text-slate-500 tracking-wide transition-all animate-pulse">
              {processingStage}
            </p>
            <p className="mt-1 text-[10px] text-slate-400 max-w-[280px]">
              {selectedFile?.name && `Analyzing: ${selectedFile.name}`}
            </p>
          </div>
        ) : (
          <div
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            className={`mt-6 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed py-14 px-4 text-center transition-all ${
              dragActive
                ? "border-[#1565C0] bg-blue-50/50"
                : "border-slate-200 hover:border-slate-300"
            }`}
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-[#1565C0] transition hover:scale-105">
              <UploadCloud className="h-7 w-7" />
            </div>
            <p className="mt-4 text-sm font-semibold text-slate-700">
              Drag & drop your resume here, or{" "}
              <button
                onClick={onButtonClick}
                className="text-[#1565C0] underline transition hover:text-[#0d47a1] font-bold"
              >
                browse local files
              </button>
            </p>
            <p className="mt-1 text-[11px] text-slate-400">PDF or Text formats up to 30MB</p>

            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.txt"
              onChange={handleChange}
              className="hidden"
            />
          </div>
        )}

        {/* Explanatory features section */}
        <div className="mt-8 grid gap-4 border-t border-slate-100 pt-8 sm:grid-cols-2">
          <div className="flex items-start space-x-3 text-left">
            <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-yellow-50 text-[#FFC107]">
              <FileText className="h-4 w-4" />
            </div>
            <div>
              <h5 className="text-xs font-bold text-slate-800">Direct PDF/TXT Analysis</h5>
              <p className="mt-0.5 text-[11px] text-slate-400 leading-relaxed">
                Send documents in high fidelity. Our pipeline preserves complex layout and parsing structures.
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3 text-left">
            <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#1565C0]">
              <UploadCloud className="h-4 w-4" />
            </div>
            <div>
              <h5 className="text-xs font-bold text-slate-800">GDPR Compliant & Secure</h5>
              <p className="mt-0.5 text-[11px] text-slate-400 leading-relaxed">
                Resumes are analyzed server-side with localized variables, leaving zero persistent public trace.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

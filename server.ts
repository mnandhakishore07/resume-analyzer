import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import { db } from "./src/db.js";
import { ResumeRecord, AnalysisReport, JobMatchResult, User } from "./src/types.js";

dotenv.config();

const app = express();
const PORT = 3000;

// High limit for handling resume base64 strings
app.use(express.json({ limit: "30mb" }));

// Lazy initializer for Google GenAI to prevent crashes if key is missing on start
let aiClient: any = null;
function getGeminiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined. Please add it via AI Studio Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Authentication Middleware (Token is simply the User's ID)
const authMiddleware = (req: any, res: any, next: any) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Access denied. No token provided." });
  }

  const token = authHeader.split(" ")[1];
  const user = db.getUserById(token);

  if (!user) {
    return res.status(401).json({ error: "Invalid session token." });
  }

  req.user = user;
  next();
};

// ==========================================
// AUTHENTICATION APIs
// ==========================================

app.post("/api/auth/register", (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: "Name, email, and password are required." });
  }

  const existingUser = db.getUserByEmail(email);
  if (existingUser) {
    return res.status(400).json({ error: "Email already registered." });
  }

  const newUser: User = {
    id: `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    name,
    email: email.toLowerCase(),
    role: role === "recruiter" ? "recruiter" : "candidate",
    createdAt: new Date().toISOString(),
  };

  // Plain text password as mock password hash for simplicity in this sandbox
  db.addUser(newUser, password);

  res.status(201).json({
    user: newUser,
    token: newUser.id,
  });
});

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required." });
  }

  const user = db.getUserByEmail(email);
  if (!user || !db.verifyPassword(email, password)) {
    return res.status(401).json({ error: "Invalid email or password." });
  }

  res.json({
    user,
    token: user.id,
  });
});

app.get("/api/auth/me", authMiddleware, (req: any, res) => {
  res.json({ user: req.user });
});

// ==========================================
// RESUME ANALYZER APIs
// ==========================================

app.post("/api/resume/upload", authMiddleware, async (req: any, res) => {
  try {
    const { fileName, fileSize, base64Data, mimeType } = req.body;

    if (!fileName || !base64Data) {
      return res.status(400).json({ error: "Filename and file data are required." });
    }

    // Prepare content for Gemini
    const cleanBase64 = base64Data.replace(/^data:application\/pdf;base64,/, "").replace(/^data:text\/plain;base64,/, "");
    const finalMimeType = mimeType || (fileName.endsWith(".pdf") ? "application/pdf" : "text/plain");

    const ai = getGeminiClient();

    const analysisPrompt = `
      Perform an expert Enterprise-level ATS (Applicant Tracking System) grading and detailed resume analysis on the attached document.
      You must:
      1. Extract all personal information, skills, education, experience, certifications, and projects cleanly.
      2. Grade the resume and calculate individual scores:
         - Overall Resume Score: Weighted sum (Skills 35%, Experience 25%, ATS Optimization 20%, Formatting 10%, Achievements 10%).
         - ATS score: How optimized it is for automated parsers (e.g., standard headings, contact details parsed cleanly, lack of parsing blockers like complex charts).
         - Skill score: Tech-stack strength, standard skill names.
         - Experience score: Professional description quality, formatting consistency.
         - Formatting score: Page layouts, sections cleanliness.
         - Achievements score: Presence of quantifiable metrics (e.g. "reduced latency by 40%", "managed 5 developers").
      3. Create clear, actionable improvement recommendations.
      4. Detect missing high-demand modern tech skills or tools based on the candidate's career level.
      5. Suggest target job roles, learning resources, and projects they can pursue.
    `;

    const modelResponse = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        {
          inlineData: {
            data: cleanBase64,
            mimeType: finalMimeType,
          },
        },
        {
          text: analysisPrompt,
        },
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            resumeScore: { type: Type.INTEGER },
            atsScore: { type: Type.INTEGER },
            skillScore: { type: Type.INTEGER },
            experienceScore: { type: Type.INTEGER },
            formattingScore: { type: Type.INTEGER },
            achievementsScore: { type: Type.INTEGER },
            parsedData: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                email: { type: Type.STRING },
                phone: { type: Type.STRING },
                skills: { type: Type.ARRAY, items: { type: Type.STRING } },
                education: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      degree: { type: Type.STRING },
                      school: { type: Type.STRING },
                      year: { type: Type.STRING },
                    },
                    required: ["degree", "school"],
                  },
                },
                experience: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      role: { type: Type.STRING },
                      company: { type: Type.STRING },
                      period: { type: Type.STRING },
                      description: { type: Type.STRING },
                    },
                    required: ["role", "company"],
                  },
                },
                projects: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      title: { type: Type.STRING },
                      description: { type: Type.STRING },
                      technologies: { type: Type.ARRAY, items: { type: Type.STRING } },
                    },
                    required: ["title"],
                  },
                },
                certifications: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ["name", "email", "skills"],
            },
            recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
            missingTechnologies: { type: Type.ARRAY, items: { type: Type.STRING } },
            careerSuggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
            learningRecommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  topic: { type: Type.STRING },
                  resourceType: { type: Type.STRING },
                  description: { type: Type.STRING },
                },
                required: ["topic", "resourceType", "description"],
              },
            },
          },
          required: [
            "resumeScore",
            "atsScore",
            "skillScore",
            "experienceScore",
            "formattingScore",
            "achievementsScore",
            "parsedData",
            "recommendations",
            "missingTechnologies",
            "careerSuggestions",
            "learningRecommendations",
          ],
        },
      },
    });

    const parsedJson = JSON.parse(modelResponse.text.trim());

    // Save Resume & Analysis records
    const resumeId = `resume-${Date.now()}`;
    const report: AnalysisReport = {
      id: `report-${Date.now()}`,
      resumeId,
      resumeScore: parsedJson.resumeScore,
      atsScore: parsedJson.atsScore,
      skillScore: parsedJson.skillScore,
      experienceScore: parsedJson.experienceScore,
      formattingScore: parsedJson.formattingScore,
      achievementsScore: parsedJson.achievementsScore,
      parsedData: parsedJson.parsedData,
      recommendations: parsedJson.recommendations,
      missingTechnologies: parsedJson.missingTechnologies,
      careerSuggestions: parsedJson.careerSuggestions,
      learningRecommendations: parsedJson.learningRecommendations,
      createdAt: new Date().toISOString(),
    };

    const newResume: ResumeRecord = {
      id: resumeId,
      userId: req.user.id,
      fileName,
      fileSize,
      createdAt: new Date().toISOString(),
      analysis: report,
    };

    db.addResume(newResume);

    res.status(201).json(newResume);
  } catch (error: any) {
    console.error("Error analyzing resume:", error);
    res.status(500).json({ error: error.message || "An error occurred during resume analysis." });
  }
});

app.get("/api/resume/history", authMiddleware, (req: any, res) => {
  const history = db.getResumes(req.user.id);
  res.json(history);
});

app.get("/api/resume/:id", authMiddleware, (req: any, res) => {
  const resume = db.getResumeById(req.params.id);

  if (!resume) {
    return res.status(404).json({ error: "Resume record not found." });
  }

  if (resume.userId !== req.user.id && req.user.role !== "recruiter") {
    return res.status(403).json({ error: "Access denied." });
  }

  res.json(resume);
});

app.delete("/api/resume/:id", authMiddleware, (req: any, res) => {
  const deleted = db.deleteResume(req.params.id, req.user.id);
  if (!deleted) {
    return res.status(404).json({ error: "Resume not found or unauthorized." });
  }
  res.json({ success: true, message: "Resume deleted successfully." });
});

// ==========================================
// JOB MATCHING APIs
// ==========================================

app.post("/api/job/match", authMiddleware, async (req: any, res) => {
  try {
    const { resumeId, jobTitle, companyName, jobDescription } = req.body;

    if (!resumeId || !jobTitle || !jobDescription) {
      return res.status(400).json({ error: "resumeId, jobTitle, and jobDescription are required." });
    }

    const resumeRecord = db.getResumeById(resumeId);
    if (!resumeRecord || !resumeRecord.analysis) {
      return res.status(404).json({ error: "Resume analysis report not found." });
    }

    const ai = getGeminiClient();

    const matchPrompt = `
      You are an expert career consultant and ATS parsing engine.
      Compare the candidate's resume data with the target job description.
      
      Resume Parsed Data:
      ${JSON.stringify(resumeRecord.analysis.parsedData, null, 2)}
      
      Target Job Info:
      Title: ${jobTitle}
      Company: ${companyName || "Unknown"}
      Job Description:
      ${jobDescription}
      
      Please evaluate:
      1. Overall compatibility match percentage (0-100%). Be realistic and strict based on the core technology requirements.
      2. Matching Skills: What the candidate already possesses that matches the job requirements.
      3. Missing Skills: Critical skills or technologies listed in the JD that are not evident in the candidate's resume.
      4. Improvement Suggestions: Highly specific modifications they should make to their resume to tailor it for this specific opening.
      5. Career Guidance: Strategic recommendations on how to prepare for interviews, what topics to study, or how to frame their experience.
    `;

    const modelResponse = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: matchPrompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            matchPercentage: { type: Type.INTEGER },
            matchingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
            missingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
            improvementSuggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
            careerGuidance: { type: Type.STRING },
          },
          required: ["matchPercentage", "matchingSkills", "missingSkills", "improvementSuggestions", "careerGuidance"],
        },
      },
    });

    const parsedJson = JSON.parse(modelResponse.text.trim());

    const matchResult: JobMatchResult = {
      id: `match-${Date.now()}`,
      resumeId,
      jobTitle,
      companyName: companyName || "",
      jobDescription,
      matchPercentage: parsedJson.matchPercentage,
      matchingSkills: parsedJson.matchingSkills,
      missingSkills: parsedJson.missingSkills,
      improvementSuggestions: parsedJson.improvementSuggestions,
      careerGuidance: parsedJson.careerGuidance,
      createdAt: new Date().toISOString(),
    };

    db.addJobMatch(matchResult);

    res.status(201).json(matchResult);
  } catch (error: any) {
    console.error("Error matching job:", error);
    res.status(500).json({ error: error.message || "An error occurred during job matching." });
  }
});

app.get("/api/job/matches/:resumeId", authMiddleware, (req: any, res) => {
  const matches = db.getJobMatches(req.params.resumeId);
  res.json(matches);
});

// ==========================================
// DASHBOARD STATS API
// ==========================================

app.get("/api/dashboard", authMiddleware, (req: any, res) => {
  const userResumes = db.getResumes(req.user.id);
  const totalResumes = userResumes.length;

  let averageScore = 0;
  let averageAtsScore = 0;

  if (totalResumes > 0) {
    const sumScore = userResumes.reduce((acc, r) => acc + (r.analysis?.resumeScore || 0), 0);
    const sumAts = userResumes.reduce((acc, r) => acc + (r.analysis?.atsScore || 0), 0);
    averageScore = Math.round(sumScore / totalResumes);
    averageAtsScore = Math.round(sumAts / totalResumes);
  }

  // Calculate skill distribution
  const allSkills: Record<string, number> = {};
  userResumes.forEach((r) => {
    r.analysis?.parsedData?.skills?.forEach((skill) => {
      const normalized = skill.trim();
      if (normalized) {
        allSkills[normalized] = (allSkills[normalized] || 0) + 1;
      }
    });
  });

  const skillDistribution = Object.entries(allSkills)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8); // Top 8 skills

  // Progress trend (ordered by date)
  const improvementProgress = userResumes
    .map((r) => ({
      date: new Date(r.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric" }),
      score: r.analysis?.resumeScore || 0,
    }))
    .reverse();

  res.json({
    totalResumes,
    averageScore,
    averageAtsScore,
    recentAnalyses: userResumes.slice(0, 5), // last 5 resumes
    skillDistribution,
    improvementProgress,
  });
});

// ==========================================
// VITE AND STATIC ASSET SERVING
// ==========================================

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});

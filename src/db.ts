import fs from "fs";
import path from "path";
import { User, ResumeRecord, JobMatchResult, UserRole } from "./types.js";

const DB_FILE = path.join(process.cwd(), "data-db.json");

interface DbSchema {
  users: User[];
  resumes: ResumeRecord[];
  jobMatches: JobMatchResult[];
  passwords: Record<string, string>; // Plain mock password store for simple authentication
}

const defaultDb: DbSchema = {
  users: [
    {
      id: "demo-user-id",
      name: "Demo Candidate",
      email: "demo@candidate.com",
      role: "candidate",
      createdAt: new Date().toISOString()
    }
  ],
  resumes: [],
  jobMatches: [],
  passwords: {
    "demo@candidate.com": "password123"
  }
};

class JsonDb {
  private data: DbSchema;

  constructor() {
    this.data = this.load();
  }

  private load(): DbSchema {
    try {
      if (fs.existsSync(DB_FILE)) {
        const fileContent = fs.readFileSync(DB_FILE, "utf-8");
        return JSON.parse(fileContent);
      }
    } catch (e) {
      console.error("Error reading db file, resetting to defaults:", e);
    }
    this.save(defaultDb);
    return defaultDb;
  }

  private save(data: DbSchema): void {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf-8");
    } catch (e) {
      console.error("Error writing to db file:", e);
    }
  }

  getUsers(): User[] {
    return this.data.users;
  }

  getUserByEmail(email: string): User | undefined {
    return this.data.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  }

  getUserById(id: string): User | undefined {
    return this.data.users.find(u => u.id === id);
  }

  addUser(user: User, passwordHash: string): void {
    this.data.users.push(user);
    this.data.passwords[user.email.toLowerCase()] = passwordHash;
    this.save(this.data);
  }

  verifyPassword(email: string, passwordHash: string): boolean {
    return this.data.passwords[email.toLowerCase()] === passwordHash;
  }

  getResumes(userId: string): ResumeRecord[] {
    return this.data.resumes.filter(r => r.userId === userId);
  }

  getResumeById(id: string): ResumeRecord | undefined {
    return this.data.resumes.find(r => r.id === id);
  }

  addResume(resume: ResumeRecord): void {
    this.data.resumes.push(resume);
    this.save(this.data);
  }

  deleteResume(id: string, userId: string): boolean {
    const initialLength = this.data.resumes.length;
    this.data.resumes = this.data.resumes.filter(r => !(r.id === id && r.userId === userId));
    this.save(this.data);
    return this.data.resumes.length < initialLength;
  }

  getJobMatches(resumeId: string): JobMatchResult[] {
    return this.data.jobMatches.filter(jm => jm.resumeId === resumeId);
  }

  addJobMatch(match: JobMatchResult): void {
    this.data.jobMatches.push(match);
    this.save(this.data);
  }
}

export const db = new JsonDb();

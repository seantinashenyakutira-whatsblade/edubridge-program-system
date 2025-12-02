// In-memory application storage (temporary - will be replaced with database)
export interface Application {
  id: string
  studentEmail: string
  firstName: string
  lastName: string
  programId: string
  programTitle: string
  intakeDate: string
  status: 'SUBMITTED' | 'UNDER_REVIEW' | 'ACCEPTED' | 'REJECTED' | 'WAITLISTED'
  personalInfo: {
    dateOfBirth: string
    gender: string
    nationality: string
    phoneNumber: string
    address: string
    city: string
  }
  academicInfo: {
    highestQualification: string
    institutionName: string
    graduationYear: string
    gpa: string
  }
  documents: { type: string; fileName: string }[]
  submittedAt: Date
  updatedAt: Date
}

export const applicationsDb: Map<string, Application> = new Map()

export function createApplication(email: string, data: Omit<Application, 'id' | 'status' | 'submittedAt' | 'updatedAt'>): Application {
  const app: Application = {
    ...data,
    id: `app-${Date.now()}`,
    status: 'SUBMITTED',
    submittedAt: new Date(),
    updatedAt: new Date()
  }
  
  applicationsDb.set(app.id, app)
  return app
}

export function getApplications(): Application[] {
  return Array.from(applicationsDb.values()).sort((a, b) => 
    b.submittedAt.getTime() - a.submittedAt.getTime()
  )
}

export function getApplicationsByStatus(status: Application['status']): Application[] {
  return getApplications().filter(app => app.status === status)
}

export function getApplicationsByProgram(programId: string): Application[] {
  return getApplications().filter(app => app.programId === programId)
}

export function getApplicationsByStudent(email: string): Application[] {
  return getApplications().filter(app => app.studentEmail === email)
}

export function updateApplicationStatus(appId: string, status: Application['status']): Application | null {
  const app = applicationsDb.get(appId)
  if (!app) return null
  
  app.status = status
  app.updatedAt = new Date()
  applicationsDb.set(appId, app)
  return app
}

export function getApplication(appId: string): Application | null {
  return applicationsDb.get(appId) || null
}

import { z } from 'zod'

export const personalInfoSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(6),
  address: z.string().optional(),
  dateOfBirth: z.string().optional(),
  nationality: z.string().optional(),
  passportNumber: z.string().optional()
})

export const educationItem = z.object({
  institution: z.string().min(1),
  degree: z.string().min(1),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  gpa: z.string().optional(),
  notes: z.string().optional()
})

export const academicInfoSchema = z.object({
  educations: z.array(educationItem).min(1)
})

export const programSelectionSchema = z.object({
  programId: z.string().min(1),
  intakeDate: z.string().min(1),
  documents: z.record(z.string()).optional()
})

export const applicationSchema = z.object({
  personalInfo: personalInfoSchema,
  academicInfo: academicInfoSchema,
  programSelection: programSelectionSchema,
  termsAgreed: z.boolean().refine(v => v === true, { message: 'You must agree to terms' })
})

export type ApplicationInput = z.infer<typeof applicationSchema>

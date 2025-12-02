import { prisma } from './prisma'
import bcrypt from 'bcryptjs'

export async function createUser(userData: {
  email: string
  firstName: string
  lastName: string
  password: string
  dateOfBirth?: string
  gender?: string
  countryCode?: string
  phoneNumber?: string
  nationality?: string
  address?: string
  city?: string
  department?: string
  eduBridgeId: string
  role?: string
}) {
  const hashedPassword = await bcrypt.hash(userData.password, 10)
  
  return await prisma.user.create({
    data: {
      email: userData.email,
      name: `${userData.firstName} ${userData.lastName}`,
      firstName: userData.firstName,
      lastName: userData.lastName,
      password: hashedPassword,
      dateOfBirth: userData.dateOfBirth ? new Date(userData.dateOfBirth) : null,
      gender: userData.gender,
      countryCode: userData.countryCode,
      phoneNumber: userData.phoneNumber,
      nationality: userData.nationality,
      address: userData.address,
      city: userData.city,
      department: userData.department,
      eduBridgeId: userData.eduBridgeId,
      role: (userData.role || 'STUDENT') as any,
    },
  })
}

export async function findUserByEmail(email: string) {
  return await prisma.user.findUnique({
    where: { email },
  })
}

export async function findUserById(id: string) {
  return await prisma.user.findUnique({
    where: { id },
  })
}

export async function findUserByEduBridgeId(eduBridgeId: string) {
  return await prisma.user.findUnique({
    where: { eduBridgeId },
  })
}

export async function userExists(email: string) {
  const user = await prisma.user.findUnique({
    where: { email },
  })
  return !!user
}

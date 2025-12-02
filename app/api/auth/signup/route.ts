import { NextRequest, NextResponse } from 'next/server'
import { generateEduBridgeId } from '@/lib/utils/eduBridgeId'
import { sendSignupEmail } from '@/lib/email/sendEmail'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/db/prisma'

// Generate a random password
function generateRandomPassword(): string {
  const length = 12
  const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*'
  let password = ''
  for (let i = 0; i < length; i++) {
    password += charset.charAt(Math.floor(Math.random() * charset.length))
  }
  return password
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const {
      firstName,
      lastName,
      email,
      password,
      role,
      dateOfBirth,
      gender,
      countryCode,
      phoneNumber,
      nationality,
      address,
      city,
      department,
      securityQuestion1,
      securityAnswer1,
      securityQuestion2,
      securityAnswer2,
      securityQuestion3,
      securityAnswer3,
    } = body

    // Validate required fields
    if (!email || !firstName || !lastName || !password) {
      return NextResponse.json(
        { message: 'Missing required fields: email, firstName, lastName, password' },
        { status: 400 }
      )
    }

    // Validate password strength
    if (password.length < 8) {
      return NextResponse.json(
        { message: 'Password must be at least 8 characters long' },
        { status: 400 }
      )
    }

    // Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      return NextResponse.json(
        { message: 'Email already registered' },
        { status: 400 }
      )
    }

    // Generate EduBridge ID
    const eduBridgeId = generateEduBridgeId()
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create user in database
    const user = await prisma.user.create({
      data: {
        email,
        firstName,
        lastName,
        name: `${firstName} ${lastName}`,
        role: role || 'STUDENT',
        dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
        gender,
        countryCode,
        phoneNumber,
        nationality,
        address,
        city,
        department,
        eduBridgeId,
        password: hashedPassword,
        securityQuestion1,
        securityAnswer1: securityAnswer1.toLowerCase().trim(),
        securityQuestion2,
        securityAnswer2: securityAnswer2.toLowerCase().trim(),
        securityQuestion3,
        securityAnswer3: securityAnswer3.toLowerCase().trim(),
      }
    })

    // Send welcome email with credentials
    const emailResult = await sendSignupEmail({
      email,
      firstName,
      lastName,
      eduBridgeId,
      password: password
    })

    if (!emailResult.success) {
      console.error('Failed to send signup email:', emailResult.error)
      // Still return success as user account was created
    }

    return NextResponse.json(
      { 
        message: 'Account created successfully! You can now sign in with your credentials.',
        userId: user.id,
        eduBridgeId,
        email
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Signup error:', error)
    return NextResponse.json(
      { message: 'An error occurred during signup: ' + (error as any).message },
      { status: 500 }
    )
  }
}

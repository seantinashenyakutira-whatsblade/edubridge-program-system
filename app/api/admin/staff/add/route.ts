import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db/prisma'
import { generateEduBridgeId } from '@/lib/utils/eduBridgeId'
import bcrypt from 'bcryptjs'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const {
      firstName,
      lastName,
      email,
      phoneNumber,
      department,
      role
    } = body

    // Validate required fields
    if (!firstName || !lastName || !email || !phoneNumber || !department || !role) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      return NextResponse.json(
        { error: 'Email already registered' },
        { status: 400 }
      )
    }

    // Generate EduBridge ID and password
    const eduBridgeId = generateEduBridgeId()
    const tempPassword = Math.random().toString(36).slice(-12)
    const hashedPassword = await bcrypt.hash(tempPassword, 10)

    // Create staff member
    const user = await prisma.user.create({
      data: {
        firstName,
        lastName,
        email,
        phoneNumber,
        department,
        name: `${firstName} ${lastName}`,
        role,
        eduBridgeId,
        password: hashedPassword
      }
    })

    return NextResponse.json(
      {
        message: 'Staff member added successfully',
        userId: user.id,
        eduBridgeId,
        tempPassword
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Add staff error:', error)
    return NextResponse.json(
      { error: 'Failed to add staff member' },
      { status: 500 }
    )
  }
}

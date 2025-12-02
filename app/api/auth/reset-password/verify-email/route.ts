import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db/prisma'

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json()

    if (!email) {
      return NextResponse.json(
        { message: 'Email is required' },
        { status: 400 }
      )
    }

    const user = await prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        securityQuestion1: true,
        securityQuestion2: true,
        securityQuestion3: true
      }
    })

    if (!user) {
      return NextResponse.json(
        { message: 'Email not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      securityQuestion1: user.securityQuestion1,
      securityQuestion2: user.securityQuestion2,
      securityQuestion3: user.securityQuestion3
    })
  } catch (error) {
    console.error('Verify email error:', error)
    return NextResponse.json(
      { message: 'An error occurred' },
      { status: 500 }
    )
  }
}

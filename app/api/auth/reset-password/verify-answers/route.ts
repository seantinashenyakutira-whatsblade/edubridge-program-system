import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db/prisma'

export async function POST(request: NextRequest) {
  try {
    const { email, answers } = await request.json()

    if (!email || !answers) {
      return NextResponse.json(
        { message: 'Email and answers are required' },
        { status: 400 }
      )
    }

    const user = await prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        securityAnswer1: true,
        securityAnswer2: true,
        securityAnswer3: true
      }
    })

    if (!user) {
      return NextResponse.json(
        { message: 'User not found' },
        { status: 404 }
      )
    }

    // Verify answers (case-insensitive, trimmed)
    const answer1Match = user.securityAnswer1?.toLowerCase().trim() === answers.answer1.toLowerCase().trim()
    const answer2Match = user.securityAnswer2?.toLowerCase().trim() === answers.answer2.toLowerCase().trim()
    const answer3Match = user.securityAnswer3?.toLowerCase().trim() === answers.answer3.toLowerCase().trim()

    if (!answer1Match || !answer2Match || !answer3Match) {
      return NextResponse.json(
        { message: 'One or more answers are incorrect' },
        { status: 401 }
      )
    }

    return NextResponse.json({
      message: 'Answers verified successfully'
    })
  } catch (error) {
    console.error('Verify answers error:', error)
    return NextResponse.json(
      { message: 'An error occurred' },
      { status: 500 }
    )
  }
}

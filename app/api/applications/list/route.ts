import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth/authOptions'
import { prisma } from '@/lib/db/prisma'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Find user by email
    const user = await prisma.user.findUnique({
      where: { email: session.user.email || '' }
    })

    if (!user) {
      return NextResponse.json(
        { message: 'User not found' },
        { status: 404 }
      )
    }

    // Get all applications for this user with program details
    const applications = await prisma.application.findMany({
      where: { applicantId: user.id },
      include: {
        program: {
          select: {
            id: true,
            title: true,
            category: true
          }
        }
      },
      orderBy: { submittedAt: 'desc' }
    })

    return NextResponse.json(
      {
        applications: applications.map(app => ({
          id: app.id,
          programId: app.programId,
          program: app.program,
          status: app.status,
          submittedAt: app.submittedAt.toISOString()
        }))
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error fetching applications:', error)
    return NextResponse.json(
      { message: 'An error occurred while fetching applications' },
      { status: 500 }
    )
  }
}

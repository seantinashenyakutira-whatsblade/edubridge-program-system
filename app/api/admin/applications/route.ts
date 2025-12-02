import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth/authOptions'
import { prisma } from '@/lib/db/prisma'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 403 }
      )
    }

    const searchParams = request.nextUrl.searchParams
    const status = searchParams.get('status')
    const programId = searchParams.get('programId')

    // Build filter conditions
    const where: any = {}
    if (status) where.status = status
    if (programId) where.programId = programId

    // Query applications from database
    const applications = await prisma.application.findMany({
      where,
      include: {
        applicant: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            name: true
          }
        },
        program: {
          select: {
            id: true,
            title: true
          }
        }
      },
      orderBy: {
        submittedAt: 'desc'
      }
    })

    // Format response
    const formattedApplications = applications.map(app => ({
      id: app.id,
      applicantId: app.applicantId,
      applicant: app.applicant,
      programId: app.programId,
      program: app.program,
      intakeDate: app.intakeDate,
      status: app.status,
      personalInfo: JSON.parse(app.personalInfo),
      academicInfo: JSON.parse(app.academicInfo),
      submittedAt: app.submittedAt,
      updatedAt: app.updatedAt
    }))

    return NextResponse.json({ applications: formattedApplications }, { status: 200 })
  } catch (error) {
    console.error('Get applications error:', error)
    return NextResponse.json(
      { message: 'An error occurred: ' + (error as any).message },
      { status: 500 }
    )
  }
}

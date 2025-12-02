import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth/authOptions'
import { prisma } from '@/lib/db/prisma'

export const dynamic = 'force-dynamic'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 403 }
      )
    }

    const application = await prisma.application.findUnique({
      where: { id: params.id },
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
        },
        documents: true
      }
    })

    if (!application) {
      return NextResponse.json(
        { message: 'Application not found' },
        { status: 404 }
      )
    }

    const formattedApplication = {
      ...application,
      personalInfo: JSON.parse(application.personalInfo),
      academicInfo: JSON.parse(application.academicInfo),
      documents: application.documents || []
    }

    return NextResponse.json({ application: formattedApplication }, { status: 200 })
  } catch (error) {
    console.error('Get application error:', error)
    return NextResponse.json(
      { message: 'An error occurred' },
      { status: 500 }
    )
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 403 }
      )
    }

    const body = await request.json()
    const { status } = body

    if (!['SUBMITTED', 'UNDER_REVIEW', 'ACCEPTED', 'REJECTED', 'WAITLISTED'].includes(status)) {
      return NextResponse.json(
        { message: 'Invalid status' },
        { status: 400 }
      )
    }

    const application = await prisma.application.update({
      where: { id: params.id },
      data: { status },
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
      }
    })

    const formattedApplication = {
      ...application,
      personalInfo: JSON.parse(application.personalInfo),
      academicInfo: JSON.parse(application.academicInfo)
    }

    return NextResponse.json(
      { message: 'Application updated', application: formattedApplication },
      { status: 200 }
    )
  } catch (error) {
    console.error('Update application error:', error)
    return NextResponse.json(
      { message: 'An error occurred' },
      { status: 500 }
    )
  }
}

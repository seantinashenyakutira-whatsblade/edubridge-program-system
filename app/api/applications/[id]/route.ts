import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db/prisma'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth/authOptions'

/**
 * Generate a random student ID in format: STU-XXXXXX-YYYY
 * where XXXXXX is random alphanumeric and YYYY is year
 */
function generateStudentId(): string {
  const year = new Date().getFullYear()
  const randomPart = Math.random().toString(36).substring(2, 8).toUpperCase()
  return `STU-${randomPart}-${year}`
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    const body = await request.json()

    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Fetch application
    const application = await prisma.application.findUnique({
      where: { id },
      include: { applicant: true }
    })

    if (!application) return NextResponse.json({ error: 'Application not found' }, { status: 404 })

    const userEmail = session.user.email

    // If admin wants to update status
    if (body.action === 'updateStatus') {
      if (session.user.role !== 'ADMIN') {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
      }
      const { status } = body
      if (!status) return NextResponse.json({ error: 'Status required' }, { status: 400 })

      const updateData: any = { status }
      if (status === 'ACCEPTED' && !application.applicant.studentId) {
        const studentId = generateStudentId()
        await prisma.user.update({ where: { id: application.applicantId }, data: { studentId } })
      }

      const updatedApplication = await prisma.application.update({
        where: { id },
        data: updateData,
        include: { applicant: true, program: true }
      })

      return NextResponse.json({ application: updatedApplication }, { status: 200 })
    }

    // Owner edits or cancellation/deletion
    const isOwner = application.applicant.email === userEmail || session.user.role === 'ADMIN'

    if (!isOwner) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

    // Delete action
    if (body.action === 'delete') {
      await prisma.application.delete({ where: { id } })
      return NextResponse.json({ message: 'Application deleted' }, { status: 200 })
    }

    // Cancel action: set status to CANCELLED
    if (body.action === 'cancel') {
      const cancelled = await prisma.application.update({ where: { id }, data: { status: 'CANCELLED' } })
      return NextResponse.json({ application: cancelled }, { status: 200 })
    }

    // Edit action: update personalInfo, academicInfo, intakeDate, programId
    if (body.action === 'edit') {
      const { personalInfo, academicInfo, intakeDate, programId } = body
      const updateData: any = {}
      if (personalInfo) updateData.personalInfo = typeof personalInfo === 'string' ? personalInfo : JSON.stringify(personalInfo)
      if (academicInfo) updateData.academicInfo = typeof academicInfo === 'string' ? academicInfo : JSON.stringify(academicInfo)
      if (intakeDate) updateData.intakeDate = new Date(intakeDate)
      if (programId) updateData.programId = programId

      const updated = await prisma.application.update({ where: { id }, data: updateData, include: { program: true } })
      return NextResponse.json({ application: updated }, { status: 200 })
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  } catch (error) {
    console.error('Error updating application:', error)
    return NextResponse.json(
      { error: 'Failed to update application' },
      { status: 500 }
    )
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    const application = await prisma.application.findUnique({
      where: { id },
      include: { applicant: true, program: true }
    })

    if (!application) {
      return NextResponse.json(
        { error: 'Application not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(application, { status: 200 })
  } catch (error) {
    console.error('Error fetching application:', error)
    return NextResponse.json(
      { error: 'Failed to fetch application' },
      { status: 500 }
    )
  }
}

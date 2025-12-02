import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth/authOptions'
import { prisma } from '@/lib/db/prisma'
import { courses } from '@/lib/data/courses'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const formData = await request.formData()

    // Extract form fields
    const firstName = formData.get('firstName') as string
    const lastName = formData.get('lastName') as string
    const dateOfBirth = formData.get('dateOfBirth') as string
    const gender = formData.get('gender') as string
    const nationality = formData.get('nationality') as string
    const phoneNumber = formData.get('phoneNumber') as string
    const address = formData.get('address') as string
    const city = formData.get('city') as string
    const highestQualification = formData.get('highestQualification') as string
    const institutionName = formData.get('institutionName') as string
    const graduationYear = formData.get('graduationYear') as string
    const gpa = formData.get('gpa') as string
    const programId = formData.get('programId') as string
    const intakeDate = formData.get('intakeDate') as string

    // Validate required fields
    if (!firstName || !lastName || !programId || !intakeDate) {
      return NextResponse.json(
        { message: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Verify program exists in database
    const program = await prisma.program.findUnique({
      where: { id: programId }
    })
    
    if (!program) {
      return NextResponse.json(
        { message: 'Program not found in database' },
        { status: 404 }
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

    // Extract documents
    const documents: { type: string; fileName: string }[] = []
    let index = 0
    while (true) {
      const file = formData.get(`document_${index}_file`) as File | null
      const type = formData.get(`document_${index}_type`) as string | null
      
      if (!file || !type) break
      
      documents.push({
        type,
        fileName: file.name
      })
      index++
    }

    // Create application in database
    const application = await prisma.application.create({
      data: {
        applicantId: user.id,
        programId,
        intakeDate: new Date(intakeDate),
        status: 'SUBMITTED',
        personalInfo: JSON.stringify({
          dateOfBirth,
          gender,
          nationality,
          phoneNumber,
          address,
          city
        }),
        academicInfo: JSON.stringify({
          highestQualification,
          institutionName,
          graduationYear,
          gpa
        }),
        documents: {
          create: documents.map(doc => ({
            type: doc.type,
            fileName: doc.fileName,
            fileUrl: `/documents/${doc.fileName}`,
            fileSize: 0
          }))
        }
      }
    })

    return NextResponse.json(
      {
        message: 'Application submitted successfully',
        applicationId: application.id
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Application submission error:', error)
    return NextResponse.json(
      { message: 'An error occurred during submission: ' + (error as any).message },
      { status: 500 }
    )
  }
}

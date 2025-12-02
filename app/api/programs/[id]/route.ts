import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db/prisma'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const program = await prisma.program.findUnique({ where: { id: params.id } })
    if (!program) return NextResponse.json({ message: 'Program not found' }, { status: 404 })

    return NextResponse.json({ program }, { status: 200 })
  } catch (error) {
    console.error('Error fetching program:', error)
    return NextResponse.json({ message: 'Error' }, { status: 500 })
  }
}

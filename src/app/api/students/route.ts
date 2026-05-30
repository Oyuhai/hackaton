import { NextResponse } from 'next/server'
import { STUDENTS, computeStats } from '@/lib/data'

// GET /api/students
export async function GET() {
  const stats = computeStats()
  return NextResponse.json({ students: STUDENTS, stats })
}

// POST /api/students  — шинэ оюутан нэмэх
export async function POST(request: Request) {
  const body = await request.json()

  const required = ['name', 'topic', 'y1', 'y2', 'pre', 'rev', 'def']
  for (const field of required) {
    if (body[field] === undefined) {
      return NextResponse.json(
        { error: `"${field}" талбар дутуу байна` },
        { status: 400 }
      )
    }
  }

  const newStudent = {
    id: STUDENTS.length + 1,
    ...body,
    total: body.y1 + body.y2 + body.pre + body.rev + body.def,
    teachers: body.teachers ?? [],
    strengths: body.strengths ?? [],
    weaknesses: body.weaknesses ?? [],
    rootCause: body.rootCause ?? '',
  }

  // Жинхэнэ DB-тэй болоход энд insert хийнэ
  STUDENTS.push(newStudent)

  return NextResponse.json(newStudent, { status: 201 })
}

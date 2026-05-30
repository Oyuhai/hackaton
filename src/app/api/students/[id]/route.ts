import { NextResponse } from 'next/server'
import { STUDENTS, computeStats } from '@/lib/data'

// GET /api/students/:id
export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const id = parseInt(params.id)
  const student = STUDENTS.find((s) => s.id === id)

  if (!student) {
    return NextResponse.json(
      { error: 'Оюутан олдсонгүй' },
      { status: 404 }
    )
  }

  const stats = computeStats()
  const classAvgPcts = {
    y1:  Math.round((stats.sectionAverages.y1  / 15) * 100),
    y2:  Math.round((stats.sectionAverages.y2  / 20) * 100),
    pre: Math.round((stats.sectionAverages.pre / 25) * 100),
    rev: Math.round((stats.sectionAverages.rev / 5)  * 100),
    def: Math.round((stats.sectionAverages.def / 35) * 100),
  }

  const studentPcts = {
    y1:  Math.round((student.y1  / 15) * 100),
    y2:  Math.round((student.y2  / 20) * 100),
    pre: Math.round((student.pre / 25) * 100),
    rev: Math.round((student.rev / 5)  * 100),
    def: Math.round((student.def / 35) * 100),
  }

  return NextResponse.json({
    student,
    analysis: {
      classAvg: stats.classAvg,
      diffFromAvg: student.total - stats.classAvg,
      studentPcts,
      classAvgPcts,
      bestSection:  Object.entries(studentPcts).reduce((a, b) => b[1] > a[1] ? b : a)[0],
      worstSection: Object.entries(studentPcts).reduce((a, b) => b[1] < a[1] ? b : a)[0],
    },
  })
}

// PUT /api/students/:id — оюутны мэдээлэл засах
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  const id = parseInt(params.id)
  const idx = STUDENTS.findIndex((s) => s.id === id)

  if (idx === -1) {
    return NextResponse.json({ error: 'Оюутан олдсонгүй' }, { status: 404 })
  }

  const body = await request.json()
  const updated = { ...STUDENTS[idx], ...body }
  updated.total = updated.y1 + updated.y2 + updated.pre + updated.rev + updated.def
  STUDENTS[idx] = updated

  return NextResponse.json(updated)
}

// DELETE /api/students/:id
export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const id = parseInt(params.id)
  const idx = STUDENTS.findIndex((s) => s.id === id)

  if (idx === -1) {
    return NextResponse.json({ error: 'Оюутан олдсонгүй' }, { status: 404 })
  }

  STUDENTS.splice(idx, 1)
  return NextResponse.json({ success: true })
}

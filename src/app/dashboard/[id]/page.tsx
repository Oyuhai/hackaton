'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Student } from '@/types'
import { Radar, Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  RadialLinearScale, PointElement, LineElement, Filler,
  CategoryScale, LinearScale, BarElement, Tooltip, Legend,
} from 'chart.js'

ChartJS.register(
  RadialLinearScale, PointElement, LineElement, Filler,
  CategoryScale, LinearScale, BarElement, Tooltip, Legend
)

interface Analysis {
  classAvg: number
  diffFromAvg: number
  studentPcts: Record<string, number>
  classAvgPcts: Record<string, number>
  bestSection: string
  worstSection: string
}

function gradeInfo(total: number) {
  if (total >= 90) return { label: 'Онц',        fg: '#085041', bg: '#E1F5EE' }
  if (total >= 75) return { label: 'Сайн',        fg: '#0C447C', bg: '#E6F1FB' }
  if (total >= 60) return { label: 'Дунд',        fg: '#633806', bg: '#FAEEDA' }
  return              { label: 'Хангалттай', fg: '#791F1F', bg: '#FCEBEB' }
}

function std(arr: number[]) {
  const m = arr.reduce((a, b) => a + b, 0) / arr.length
  return Math.sqrt(arr.reduce((a, b) => a + Math.pow(b - m, 2), 0) / arr.length)
}

function barColor(pct: number, avg: number) {
  if (pct >= avg + 8) return '#1D9E75'
  if (pct >= avg)     return '#378ADD'
  if (pct >= avg - 10) return '#EF9F27'
  return '#E24B4A'
}

const SECTION_NAMES: Record<string, string> = {
  y1: 'Явц 1', y2: 'Явц 2', pre: 'Урьдчилсан', rev: 'Шүүмж', def: 'Жинхэнэ',
}
const SECTION_MAX: Record<string, number> = {
  y1: 15, y2: 20, pre: 25, rev: 5, def: 35,
}
const CRITERIA = ['Илтгэл', 'Агуулга', 'Судалгаа', 'Хэрэгжүүлэлт', 'Асуулт']

export default function StudentDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [student, setStudent] = useState<Student | null>(null)
  const [analysis, setAnalysis] = useState<Analysis | null>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    fetch(`/api/students/${params.id}`)
      .then((r) => {
        if (r.status === 404) { setNotFound(true); return null }
        return r.json()
      })
      .then((data) => {
        if (!data) return
        setStudent(data.student)
        setAnalysis(data.analysis)
        setLoading(false)
      })
  }, [params.id])

  if (loading && !notFound) {
    return <div className="flex items-center justify-center h-64 text-gray-400 text-sm">Уншиж байна...</div>
  }
  if (notFound) {
    return (
      <div className="text-center py-20">
        <div className="text-gray-400 mb-3">Оюутан олдсонгүй</div>
        <button onClick={() => router.push('/')} className="text-sm text-blue-600 underline">
          Буцах
        </button>
      </div>
    )
  }
  if (!student || !analysis) return null

  const g = gradeInfo(student.total)
  const sectionKeys = ['y1', 'y2', 'pre', 'rev', 'def']
  const studentVals = sectionKeys.map((k) => (student as any)[k] as number)
  const studentPcts = sectionKeys.map((k) => analysis.studentPcts[k])
  const classAvgPcts = sectionKeys.map((k) => analysis.classAvgPcts[k])

  const initials = student.name.split(' ').map((w) => w[0]).join('').substring(0, 2)

  return (
    <div>
      {/* Back */}
      <button
        onClick={() => router.push('/')}
        className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-700 mb-4 transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Буцах
      </button>

      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center text-base font-medium flex-shrink-0"
          style={{ background: g.bg, color: g.fg }}
        >
          {initials}
        </div>
        <div className="flex-1">
          <div className="text-lg font-medium text-gray-900">{student.name}</div>
          <div className="text-sm text-gray-400">{student.topic}</div>
        </div>
        <span
          className="text-sm font-medium px-3 py-1 rounded-full"
          style={{ background: g.bg, color: g.fg }}
        >
          {student.total} оноо — {g.label}
        </span>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        {[
          { label: 'Нийт оноо',           value: student.total, sub: '/100', color: g.fg },
          {
            label: 'Ангийн дундажтай',
            value: (analysis.diffFromAvg >= 0 ? '+' : '') + analysis.diffFromAvg,
            sub: `Дундаж: ${analysis.classAvg}`,
            color: analysis.diffFromAvg >= 0 ? '#0F6E56' : '#A32D2D',
          },
          { label: 'Хамгийн сайн хэсэг',  value: SECTION_NAMES[analysis.bestSection],  sub: analysis.studentPcts[analysis.bestSection] + '%' },
          { label: 'Хамгийн сул хэсэг',   value: SECTION_NAMES[analysis.worstSection], sub: analysis.studentPcts[analysis.worstSection] + '%', color: '#A32D2D' },
        ].map((m) => (
          <div key={m.label} className="bg-gray-100 rounded-lg p-3">
            <div className="text-xs text-gray-500 mb-1">{m.label}</div>
            <div className="text-lg font-medium leading-tight" style={{ color: m.color ?? '#111' }}>
              {m.value}
            </div>
            <div className="text-xs text-gray-400 mt-0.5">{m.sub}</div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        {/* Section bars */}
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <div className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
            Хэсэг тус бүрийн оноо vs дундаж
          </div>
          <div className="flex flex-col gap-1">
            {sectionKeys.map((k, i) => {
              const pct = studentPcts[i]
              const avgPct = classAvgPcts[i]
              const bc = barColor(pct, avgPct)
              const diff = pct - avgPct
              return (
                <div key={k} className="flex items-center gap-2 py-1.5">
                  <div className="text-xs text-gray-500 w-24 flex-shrink-0">
                    {SECTION_NAMES[k]}{' '}
                    <span className="text-gray-300">/{SECTION_MAX[k]}</span>
                  </div>
                  <div className="flex-1 h-2 bg-gray-100 rounded overflow-hidden">
                    <div style={{ width: pct + '%', background: bc, height: '100%', borderRadius: 9 }} />
                  </div>
                  <div className="text-xs font-medium w-16 text-right" style={{ color: bc }}>
                    {studentVals[i]}{' '}
                    <span className="font-normal text-gray-400">({pct}%)</span>
                  </div>
                  <div className="text-xs w-10 text-right" style={{ color: diff >= 0 ? '#1D9E75' : '#A32D2D' }}>
                    {diff >= 0 ? '+' : ''}{diff}%
                  </div>
                </div>
              )
            })}
          </div>
          <div className="text-xs text-gray-400 mt-2">
            Ногоон = дундажаас өндөр &nbsp;|&nbsp; Улаан = дундажаас доогуур
          </div>
        </div>

        {/* Radar */}
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <div className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
            Радар харьцуулалт
          </div>
          <div className="flex gap-3 text-xs text-gray-500 mb-2">
            <span className="flex items-center gap-1">
              <span style={{ width: 10, height: 10, borderRadius: 2, background: '#1D9E75', display: 'inline-block' }} />
              {student.name}
            </span>
            <span className="flex items-center gap-1">
              <span style={{ width: 10, height: 10, borderRadius: 2, background: '#378ADD', display: 'inline-block' }} />
              Ангийн дундаж
            </span>
          </div>
          <div style={{ height: 200 }}>
            <Radar
              data={{
                labels: ['Явц 1', 'Явц 2', 'Урьдч.', 'Шүүмж', 'Жинхэнэ'],
                datasets: [
                  {
                    label: student.name,
                    data: studentPcts,
                    backgroundColor: 'rgba(29,158,117,0.15)',
                    borderColor: '#1D9E75',
                    pointBackgroundColor: '#1D9E75',
                    borderWidth: 2,
                    pointRadius: 3,
                  },
                  {
                    label: 'Ангийн дундаж',
                    data: classAvgPcts,
                    backgroundColor: 'rgba(55,138,221,0.07)',
                    borderColor: '#378ADD',
                    borderDash: [4, 3],
                    pointBackgroundColor: '#378ADD',
                    borderWidth: 1.5,
                    pointRadius: 2,
                  },
                ],
              }}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  r: {
                    min: 0, max: 100,
                    ticks: { stepSize: 25, font: { size: 10 }, backdropColor: 'transparent' },
                    pointLabels: { font: { size: 10 } },
                  },
                },
                plugins: { legend: { display: false } },
              }}
            />
          </div>
        </div>
      </div>

      {/* Teacher scores */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 mb-4">
        <div className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
          Багш нарын үнэлгээний задрал (жинхэнэ хамгаалалт)
        </div>
        <div className="flex flex-col gap-0">
          {student.teachers.map((t) => {
            const avg = (t.scores.reduce((a, b) => a + b, 0) / t.scores.length).toFixed(1)
            const sv = std(t.scores).toFixed(1)
            const isHigh = parseFloat(sv) > 1.2
            return (
              <div key={t.name} className="flex items-center gap-2 py-2 border-b border-gray-100 last:border-0">
                <div className="text-sm text-gray-700 w-28 flex-shrink-0">{t.name}</div>
                <div className="flex flex-wrap gap-1 flex-1">
                  {CRITERIA.map((c, i) => (
                    <span
                      key={c}
                      className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500"
                    >
                      {c.substring(0, 3)}: <b className="text-gray-800">{t.scores[i]}</b>
                    </span>
                  ))}
                </div>
                <div className="text-sm font-medium text-gray-800 w-8 text-right">{avg}</div>
                <span
                  className="text-xs px-2 py-0.5 rounded-full font-medium"
                  style={{
                    background: isHigh ? '#FCEBEB' : '#E1F5EE',
                    color:      isHigh ? '#791F1F' : '#085041',
                  }}
                >
                  σ {sv}
                </span>
              </div>
            )
          })}
        </div>
        <div className="text-xs text-gray-400 mt-2">
          σ &lt; 1.2 = нэгдмэл үнэлгээ &nbsp;|&nbsp; σ &gt; 1.2 = зөрөөтэй үнэлгээ
        </div>
      </div>

      {/* Analysis */}
      <div className="bg-white border border-gray-200 rounded-xl p-4">
        <div className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
          Яагаад тийм оноо авсан бэ?
        </div>

        <div className="mb-4">
          <div className="text-xs font-medium text-green-700 mb-2">Давуу тал</div>
          {student.strengths.map((s, i) => (
            <div key={i} className="flex items-start gap-2 py-1.5 border-b border-gray-100 last:border-0">
              <div className="w-5 h-5 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg className="w-3 h-3 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="text-sm text-gray-700">{s}</div>
            </div>
          ))}
        </div>

        <div className="mb-4">
          <div className="text-xs font-medium text-red-700 mb-2">Сул тал / оноо алдсан шалтгаан</div>
          {student.weaknesses.map((w, i) => (
            <div key={i} className="flex items-start gap-2 py-1.5 border-b border-gray-100 last:border-0">
              <div className="w-5 h-5 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg className="w-3 h-3 text-red-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
              <div className="text-sm text-gray-700">{w}</div>
            </div>
          ))}
        </div>

        <div className="bg-gray-50 rounded-lg p-3">
          <div className="text-xs font-medium text-gray-400 mb-1">Үндсэн дүгнэлт</div>
          <div className="text-sm text-gray-700 leading-relaxed">{student.rootCause}</div>
        </div>
      </div>
    </div>
  )
}

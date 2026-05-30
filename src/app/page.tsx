'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Student, Stats } from '@/types'
import { Doughnut, Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  ArcElement, Tooltip, Legend,
  CategoryScale, LinearScale, BarElement,
} from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement)

function gradeInfo(total: number) {
  if (total >= 90) return { label: 'Онц',         fg: '#085041', bg: '#E1F5EE' }
  if (total >= 75) return { label: 'Сайн',         fg: '#0C447C', bg: '#E6F1FB' }
  if (total >= 60) return { label: 'Дунд',         fg: '#633806', bg: '#FAEEDA' }
  return              { label: 'Хангалттай',  fg: '#791F1F', bg: '#FCEBEB' }
}

function avatarColors(i: number) {
  const cols = [
    ['#E1F5EE','#085041'], ['#E6F1FB','#0C447C'], ['#EEEDFE','#3C3489'],
    ['#FAEEDA','#633806'], ['#FAECE7','#712B13'], ['#FBEAF0','#72243E'],
    ['#FCEBEB','#791F1F'],
  ]
  return cols[i % cols.length]
}

function initials(name: string) {
  return name.split(' ').map((w) => w[0]).join('').substring(0, 2)
}

export default function HomePage() {
  const router = useRouter()
  const [students, setStudents] = useState<Student[]>([])
  const [stats, setStats] = useState<Stats | null>(null)
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/students')
      .then((r) => r.json())
      .then(({ students, stats }) => {
        setStudents(students)
        setStats(stats)
        setLoading(false)
      })
  }, [])

  const filtered = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.topic.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-400 text-sm">Уншиж байна...</div>
      </div>
    )
  }

  const maxes = [15, 20, 25, 5, 35]
  const sectionLabels = ['Явц 1', 'Явц 2', 'Урьдчилсан', 'Шүүмж', 'Жинхэнэ']
  const sectionData = stats
    ? [
        Math.round((stats.sectionAverages.y1  / maxes[0]) * 100),
        Math.round((stats.sectionAverages.y2  / maxes[1]) * 100),
        Math.round((stats.sectionAverages.pre / maxes[2]) * 100),
        Math.round((stats.sectionAverages.rev / maxes[3]) * 100),
        Math.round((stats.sectionAverages.def / maxes[4]) * 100),
      ]
    : []

  return (
    <div>
      {/* ── Metric cards ── */}
      {stats && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
          {[
            { label: 'Нийт оюутан',     value: stats.total,        sub: '2023–2024' },
            { label: 'Дундаж оноо',     value: stats.classAvg,     sub: '/100' },
            { label: 'Хамгийн өндөр',   value: stats.highest.score, sub: stats.highest.name, color: '#0F6E56' },
            { label: 'Хамгийн бага',    value: stats.lowest.score,  sub: stats.lowest.name,  color: '#A32D2D' },
          ].map((m) => (
            <div key={m.label} className="bg-gray-100 rounded-lg p-3">
              <div className="text-xs text-gray-500 mb-1">{m.label}</div>
              <div className="text-2xl font-medium" style={{ color: m.color ?? '#111' }}>
                {m.value}
              </div>
              <div className="text-xs text-gray-400 mt-0.5">{m.sub}</div>
            </div>
          ))}
        </div>
      )}

      {/* ── Charts ── */}
      {stats && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <div className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
              Онооны тархалт
            </div>
            <div className="flex items-center gap-4">
              <div style={{ height: 160, width: 160, flexShrink: 0 }}>
                <Doughnut
                  data={{
                    labels: ['Онц 90+', 'Сайн 75–89', 'Дунд 60–74', 'Хангалттай'],
                    datasets: [{
                      data: [
                        stats.gradeDistribution.excellent,
                        stats.gradeDistribution.good,
                        stats.gradeDistribution.average,
                        stats.gradeDistribution.pass,
                      ],
                      backgroundColor: ['#1D9E75','#378ADD','#EF9F27','#E24B4A'],
                      borderWidth: 0,
                    }],
                  }}
                  options={{ responsive: false, cutout: '60%', plugins: { legend: { display: false } } }}
                />
              </div>
              <div className="flex flex-col gap-1.5 text-xs">
                {[
                  { label: 'Онц 90+',      n: stats.gradeDistribution.excellent, c: '#1D9E75' },
                  { label: 'Сайн 75–89',   n: stats.gradeDistribution.good,      c: '#378ADD' },
                  { label: 'Дунд 60–74',   n: stats.gradeDistribution.average,   c: '#EF9F27' },
                  { label: 'Хангалттай',   n: stats.gradeDistribution.pass,      c: '#E24B4A' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-1.5">
                    <span style={{ width: 10, height: 10, borderRadius: 2, background: item.c, display: 'inline-block' }} />
                    <span className="text-gray-600">{item.label}</span>
                    <span className="font-medium text-gray-900 ml-1">{item.n}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <div className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
              Хэсэг бүрийн дундаж (%)
            </div>
            <div style={{ height: 160 }}>
              <Bar
                data={{
                  labels: sectionLabels,
                  datasets: [{
                    data: sectionData,
                    backgroundColor: ['#B5D4F4','#85B7EB','#378ADD','#185FA5','#0C447C'],
                    borderRadius: 4,
                    borderWidth: 0,
                  }],
                }}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    y: { min: 0, max: 100, ticks: { callback: (v) => v + '%', font: { size: 10 } } },
                    x: { ticks: { font: { size: 10 } } },
                  },
                  plugins: { legend: { display: false } },
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* ── Student list ── */}
      <div className="bg-white border border-gray-200 rounded-xl p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="text-xs font-medium text-gray-400 uppercase tracking-wider">
            Оюутны жагсаалт
          </div>
          <input
            type="text"
            placeholder="Хайх..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200 w-40"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          {filtered.map((s, i) => {
            const g = gradeInfo(s.total)
            const ac = avatarColors(i)
            const maxes2 = [15, 20, 25, 5, 35]
            const vals = [s.y1, s.y2, s.pre, s.rev, s.def]
            const pcts = vals.map((v, j) => Math.round((v / maxes2[j]) * 100))

            return (
              <div
                key={s.id}
                onClick={() => router.push(`/dashboard/${s.id}`)}
                className="flex items-center gap-3 p-2.5 rounded-lg border border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors"
              >
                {/* Avatar */}
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0"
                  style={{ background: ac[0], color: ac[1] }}
                >
                  {initials(s.name)}
                </div>

                {/* Name & topic */}
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-900 truncate">{s.name}</div>
                  <div className="text-xs text-gray-400 truncate">{s.topic}</div>
                </div>

                {/* Mini bar chart */}
                <div className="flex items-end gap-0.5 h-5 mr-1">
                  {pcts.map((p, j) => {
                    const avgP = [80, 75, 72, 85, 71][j]
                    const clr = p >= avgP ? '#378ADD' : '#EF9F27'
                    return (
                      <div
                        key={j}
                        style={{
                          width: 6,
                          height: Math.round((p / 100) * 20) + 2,
                          background: clr,
                          borderRadius: 2,
                        }}
                      />
                    )
                  })}
                </div>

                {/* Total */}
                <div className="text-base font-medium w-8 text-right" style={{ color: g.fg }}>
                  {s.total}
                </div>

                {/* Grade badge */}
                <span
                  className="text-xs font-medium px-2 py-0.5 rounded-full w-20 text-center"
                  style={{ background: g.bg, color: g.fg }}
                >
                  {g.label}
                </span>

                <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            )
          })}

          {filtered.length === 0 && (
            <div className="text-center text-sm text-gray-400 py-8">
              Оюутан олдсонгүй
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

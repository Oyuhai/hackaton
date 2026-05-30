import { Student, Stats } from '@/types'

// Энд өгөгдлөө өөрчилж болно — дараа нь database-тай холбоно
export const STUDENTS: Student[] = [
  {
    id: 1,
    name: 'Д. Батбаяр',
    topic: 'Веб аппликейшн хөгжүүлэлт',
    y1: 14, y2: 19, pre: 23, rev: 5, def: 33,
    total: 94,
    teachers: [
      { name: 'Проф. Дорж',  scores: [9, 8, 9, 8, 9] },
      { name: 'Доц. Наран',  scores: [8, 8, 8, 8, 8] },
      { name: 'Б.Ш. Сүрэн', scores: [8, 8, 8, 7, 8] },
    ],
    strengths: [
      'Бүх хэсэгт ангийн дундажаас мэдэгдэхүйц өндөр',
      'Шүүмж бүрэн (5/5)',
      '3 багшийн үнэлгээ нэгдмэл — ялгаа бага',
    ],
    weaknesses: ['Явц 1-д 1 оноо алдсан — бага зэрэг анхааралгүй байдал'],
    rootCause:
      'Судалгааны ажлын чанар, илтгэх чадвар, асуултад хариулах бэлтгэл бүгд өндөр түвшинд байсан. Явц даяар тогтмол оролдлого нь гол хүчин зүйл.',
  },
  {
    id: 2,
    name: 'Б. Мөнхзул',
    topic: 'Мэдээллийн аюулгүй байдал',
    y1: 13, y2: 17, pre: 20, rev: 5, def: 32,
    total: 87,
    teachers: [
      { name: 'Проф. Дорж',  scores: [8, 7, 7, 7, 8] },
      { name: 'Доц. Наран',  scores: [7, 7, 6, 7, 7] },
      { name: 'Б.Ш. Сүрэн', scores: [7, 6, 7, 6, 7] },
    ],
    strengths: [
      'Шүүмж бүрэн (5/5)',
      'Жинхэнэ хамгаалалт маш сайн (32/35)',
    ],
    weaknesses: [
      'Урьдчилсан хамгаалалт жинхэнэ хамгаалалтаас 12 оноогоор доогуур',
    ],
    rootCause:
      'Явц тогтмол сайн байсан. Урьдчилсан хамгаалалтын бэлтгэл жинхэнэ хамгаалалттай харьцуулахад дутуу байсан.',
  },
  {
    id: 3,
    name: 'О. Энхжаргал',
    topic: 'Мобайл апп хөгжүүлэлт',
    y1: 12, y2: 16, pre: 18, rev: 4, def: 31,
    total: 81,
    teachers: [
      { name: 'Проф. Дорж',  scores: [7, 6, 7, 6, 7] },
      { name: 'Доц. Наран',  scores: [6, 7, 6, 6, 6] },
      { name: 'Б.Ш. Сүрэн', scores: [6, 6, 6, 6, 6] },
    ],
    strengths: ['Жинхэнэ хамгаалалт сайн', 'Явц 2 дундажаас өндөр'],
    weaknesses: ['Явц 1 харьцангуй дунд', 'Шүүмж 1 оноо алдсан'],
    rootCause:
      'Ажлын агуулга хангалттай байсан. Явц 1-ийн системтэй байдлыг сайжруулсан бол нийт оноо өсөх боломжтой байсан.',
  },
  {
    id: 4,
    name: 'С. Оюунаа',
    topic: 'Өгөгдлийн сан',
    y1: 12, y2: 16, pre: 19, rev: 4, def: 27,
    total: 78,
    teachers: [
      { name: 'Проф. Дорж',  scores: [6, 5, 6, 5, 6] },
      { name: 'Доц. Наран',  scores: [5, 5, 5, 5, 5] },
      { name: 'Б.Ш. Сүрэн', scores: [5, 5, 5, 4, 5] },
    ],
    strengths: ['Урьдчилсан хамгаалалт харьцангуй сайн', 'Явц тогтмол'],
    weaknesses: [
      'Жинхэнэ хамгаалалт дундажаас доогуур (27/35)',
      'Асуултад хариулах чадвар дутсан',
    ],
    rootCause:
      'Ажлын явцын хэсгүүд дундаж боловч жинхэнэ хамгаалалтад бэлтгэл хангалтгүй байснаас оноо унасан.',
  },
  {
    id: 5,
    name: 'Т. Номин',
    topic: 'Хиймэл оюун ухаан',
    y1: 11, y2: 15, pre: 17, rev: 4, def: 28,
    total: 75,
    teachers: [
      { name: 'Проф. Дорж',  scores: [6, 5, 6, 6, 6] },
      { name: 'Доц. Наран',  scores: [5, 6, 5, 6, 5] },
      { name: 'Б.Ш. Сүрэн', scores: [5, 5, 6, 5, 5] },
    ],
    strengths: ['Жинхэнэ хамгаалалт сайн (28/35)', 'Шүүмжийн оноо дунд'],
    weaknesses: [
      'Урьдчилсан хамгаалалт харьцангуй сул (68%)',
      'Явц 1 ангийн дундажаас доогуур',
    ],
    rootCause:
      'Явц дундаа тогтмол ажиллаагүй боловч жинхэнэ хамгаалалтад сайн бэлтгэсэн. Урьдчилсан хамгаалалтын бэлтгэл дутуу байсан.',
  },
  {
    id: 6,
    name: 'Г. Анхзул',
    topic: 'Сүлжээний технологи',
    y1: 11, y2: 14, pre: 16, rev: 4, def: 26,
    total: 71,
    teachers: [
      { name: 'Проф. Дорж',  scores: [5, 5, 5, 5, 6] },
      { name: 'Доц. Наран',  scores: [5, 4, 5, 5, 5] },
      { name: 'Б.Ш. Сүрэн', scores: [4, 5, 5, 4, 5] },
    ],
    strengths: ['Урьдчилсан хамгаалалт тогтвортой'],
    weaknesses: [
      'Жинхэнэ хамгаалалт сул (26/35)',
      'Явц 2 ба урьдчилсан хамгаалалт дундажаас доогуур',
    ],
    rootCause:
      'Явц даяар тогтмол байдал дутсан. Хэрэгжүүлэлт болон илтгэх чадвар хоёрт нэмэлт ажил хийх шаардлагатай байсан.',
  },
  {
    id: 7,
    name: 'Н. Ганбат',
    topic: 'Системийн шинжилгээ',
    y1: 9, y2: 12, pre: 14, rev: 3, def: 20,
    total: 58,
    teachers: [
      { name: 'Проф. Дорж',  scores: [4, 4, 4, 4, 5] },
      { name: 'Доц. Наран',  scores: [3, 4, 4, 3, 4] },
      { name: 'Б.Ш. Сүрэн', scores: [3, 3, 4, 3, 3] },
    ],
    strengths: ['Судалгааны арга зүй хангалттай'],
    weaknesses: [
      'Илтгэх чадвар маш сул — 3 багшийн хамгийн бага оноо',
      'Асуултад хариулж чадаагүй',
      'Явц 1, 2-т системтэй ажиллаагүй',
      'Хэрэгжүүлэлт дутуу',
    ],
    rootCause:
      'Ажлын агуулга хийгдсэн ч хамгаалалтад бэлтгэл хийгээгүй байна. Илтгэх, тайлбарлах чадвар дутсан нь хамгийн их нөлөөлсөн.',
  },
]

// ── Тооцоолол ──────────────────────────────────────────────
function avg(arr: number[]) {
  return Math.round((arr.reduce((a, b) => a + b, 0) / arr.length) * 10) / 10
}

export function computeStats(): Stats {
  const totals = STUDENTS.map((s) => s.total)
  const sorted = [...STUDENTS].sort((a, b) => b.total - a.total)

  return {
    total: STUDENTS.length,
    classAvg: avg(totals),
    highest: { name: sorted[0].name, score: sorted[0].total },
    lowest:  { name: sorted[sorted.length - 1].name, score: sorted[sorted.length - 1].total },
    gradeDistribution: {
      excellent: STUDENTS.filter((s) => s.total >= 90).length,
      good:      STUDENTS.filter((s) => s.total >= 75 && s.total < 90).length,
      average:   STUDENTS.filter((s) => s.total >= 60 && s.total < 75).length,
      pass:      STUDENTS.filter((s) => s.total < 60).length,
    },
    sectionAverages: {
      y1:  avg(STUDENTS.map((s) => s.y1)),
      y2:  avg(STUDENTS.map((s) => s.y2)),
      pre: avg(STUDENTS.map((s) => s.pre)),
      rev: avg(STUDENTS.map((s) => s.rev)),
      def: avg(STUDENTS.map((s) => s.def)),
    },
  }
}

export function stdDev(arr: number[]) {
  const m = arr.reduce((a, b) => a + b, 0) / arr.length
  return Math.sqrt(arr.reduce((a, b) => a + Math.pow(b - m, 2), 0) / arr.length)
}

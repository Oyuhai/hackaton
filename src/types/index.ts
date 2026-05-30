export interface Teacher {
  name: string
  scores: number[]  // [илтгэл, агуулга, судалгаа, хэрэгжүүлэлт, асуулт] /10 тус бүр
}

export interface Student {
  id: number
  name: string
  topic: string
  y1: number   // явц 1 /15
  y2: number   // явц 2 /20
  pre: number  // урьдчилсан /25
  rev: number  // шүүмж /5
  def: number  // жинхэнэ хамгаалалт /35
  total: number
  teachers: Teacher[]
  strengths: string[]
  weaknesses: string[]
  rootCause: string
}

export interface Stats {
  total: number
  classAvg: number
  highest: { name: string; score: number }
  lowest: { name: string; score: number }
  gradeDistribution: {
    excellent: number  // 90+
    good: number       // 75-89
    average: number    // 60-74
    pass: number       // <60
  }
  sectionAverages: {
    y1: number
    y2: number
    pre: number
    rev: number
    def: number
  }
}

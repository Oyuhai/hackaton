# Дипломын хамгаалалтын аналитик систем

Next.js 14 + TypeScript + Tailwind + Chart.js

## Ажиллуулах заавар

### 1. Node.js суулгах
https://nodejs.org/ — LTS хувилбарыг суулгана

### 2. Хавтасыг VS Code-д нээх
```
File → Open Folder → diploma-system хавтасыг сонгоно
```

### 3. Terminal нээж dependencies суулгах
VS Code-д `Ctrl+`` (backtick) товч → terminal нээгдэнэ
```bash
npm install
```

### 4. Dev server ажиллуулах
```bash
npm run dev
```

### 5. Browser-т нээх
```
http://localhost:3000
```

---

## API Endpoints

| Method | URL | Тайлбар |
|--------|-----|---------|
| GET | `/api/students` | Бүх оюутан + статистик |
| POST | `/api/students` | Шинэ оюутан нэмэх |
| GET | `/api/students/:id` | Нэг оюутны дэлгэрэнгүй + шинжилгээ |
| PUT | `/api/students/:id` | Оюутны мэдээлэл засах |
| DELETE | `/api/students/:id` | Оюутан устгах |

### GET /api/students — жишээ хариу
```json
{
  "students": [...],
  "stats": {
    "total": 7,
    "classAvg": 77.7,
    "highest": { "name": "Д. Батбаяр", "score": 94 },
    "lowest":  { "name": "Н. Ганбат",  "score": 58 },
    "gradeDistribution": { "excellent": 1, "good": 3, "average": 2, "pass": 1 },
    "sectionAverages": { "y1": 11.7, "y2": 15.6, "pre": 18.1, "rev": 4.1, "def": 28.1 }
  }
}
```

### POST /api/students — шинэ оюутан нэмэх
```json
{
  "name": "Б. Болд",
  "topic": "Веб хөгжүүлэлт",
  "y1": 13,
  "y2": 17,
  "pre": 20,
  "rev": 4,
  "def": 28,
  "teachers": [
    { "name": "Проф. Дорж", "scores": [7,7,7,7,7] }
  ],
  "strengths": ["Явц тогтмол"],
  "weaknesses": ["Илтгэл сул"],
  "rootCause": "..."
}
```

---

## Файлын бүтэц

```
src/
├── app/
│   ├── api/
│   │   └── students/
│   │       ├── route.ts          ← GET all, POST
│   │       └── [id]/route.ts     ← GET one, PUT, DELETE
│   ├── dashboard/
│   │   └── [id]/page.tsx         ← Оюутны дэлгэрэнгүй хуудас
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                  ← Нүүр хуудас
├── lib/
│   └── data.ts                   ← Өгөгдөл + тооцоолол
└── types/
    └── index.ts                  ← TypeScript types
```

## Өгөгдөл өөрчлөх

`src/lib/data.ts` файлд байгаа `STUDENTS` array-д оюутнуудаа нэмж/засаж болно.

Жинхэнэ database (PostgreSQL, MySQL г.м.) холбохдоо `data.ts`-ийн функцуудыг
database query-р солиход л хангалттай — API routes хэвээрээ ажиллана.

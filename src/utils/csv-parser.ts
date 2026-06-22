import type { Word } from '../models/types'

export function wordsToCsv(words: Word[]): string {
  const headers = ['id', 'term', 'phonetic', 'definition', 'translation', 'pos', 'category', 'tags', 'example', 'exampleTranslation']
  const rows = words.map((w) => [
    w.id,
    w.term,
    w.phonetic ?? '',
    w.definition,
    w.translation,
    w.pos,
    w.category,
    w.tags.join(';'),
    w.example ?? '',
    w.exampleTranslation ?? '',
  ])
  return [headers, ...rows].map((row) => row.map(escapeCsv).join(',')).join('\n')
}

export function csvToWords(csv: string): Omit<Word, 'id'>[] {
  const lines = csv.trim().split('\n')
  if (lines.length < 2) return []
  const headers = parseCsvLine(lines[0])
  const getIndex = (name: string) => headers.indexOf(name)

  return lines.slice(1).map((line) => {
    const cells = parseCsvLine(line)
    return {
      term: cells[getIndex('term')] || '',
      phonetic: cells[getIndex('phonetic')] || undefined,
      definition: cells[getIndex('definition')] || '',
      translation: cells[getIndex('translation')] || '',
      pos: cells[getIndex('pos')] || 'noun',
      category: (cells[getIndex('category')] as Word['category']) || 'ielts',
      tags: cells[getIndex('tags')]?.split(';').filter(Boolean) || [],
      example: cells[getIndex('example')] || undefined,
      exampleTranslation: cells[getIndex('exampleTranslation')] || undefined,
    }
  })
}

function escapeCsv(value: string): string {
  if (/[",\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`
  }
  return value
}

function parseCsvLine(line: string): string[] {
  const result: string[] = []
  let current = ''
  let inQuotes = false
  for (let i = 0; i < line.length; i++) {
    const char = line[i]
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"'
        i++
      } else {
        inQuotes = !inQuotes
      }
    } else if (char === ',' && !inQuotes) {
      result.push(current)
      current = ''
    } else {
      current += char
    }
  }
  result.push(current)
  return result
}

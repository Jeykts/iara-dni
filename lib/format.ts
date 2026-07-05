const MONTHS_ES = [
  'ENE',
  'FEB',
  'MAR',
  'ABR',
  'MAY',
  'JUN',
  'JUL',
  'AGO',
  'SEP',
  'OCT',
  'NOV',
  'DIC',
]

const MONTHS_EN = [
  'JAN',
  'FEB',
  'MAR',
  'APR',
  'MAY',
  'JUN',
  'JUL',
  'AUG',
  'SEP',
  'OCT',
  'NOV',
  'DEC',
]

/** Formats an ISO date (yyyy-mm-dd) as e.g. "23 OCT/ OCT 2007" like a MERCOSUR ID. */
export function formatDniDate(iso: string): string {
  if (!iso) return '—'
  const [y, m, d] = iso.split('-').map(Number)
  if (!y || !m || !d) return '—'
  const day = d.toString().padStart(2, '0')
  return `${day} ${MONTHS_ES[m - 1]}/ ${MONTHS_EN[m - 1]} ${y}`
}

/** Formats an ISO datetime as "dd/mm/yyyy hh:mm hs". */
export function formatUpdated(iso: string): string {
  const dt = new Date(iso)
  if (Number.isNaN(dt.getTime())) return '—'
  const p = (n: number) => n.toString().padStart(2, '0')
  return `${p(dt.getDate())}/${p(dt.getMonth() + 1)}/${dt.getFullYear()} ${p(dt.getHours())}:${p(dt.getMinutes())} hs`
}

export function sexLabel(sex: string): string {
  return sex
}

/** Two-letter nationality code shown on the card face (e.g. Argentina -> AR). */
export function nationalityCode(nationality: string): string {
  const map: Record<string, string> = {
    argentina: 'AR',
    'república dominicana': 'DO',
    'republica dominicana': 'DO',
    brasil: 'BR',
    chile: 'CL',
    uruguay: 'UY',
    paraguay: 'PY',
    bolivia: 'BO',
    perú: 'PE',
    peru: 'PE',
    colombia: 'CO',
    venezuela: 'VE',
    españa: 'ES',
    espana: 'ES',
  }
  const key = nationality.trim().toLowerCase()
  return map[key] ?? nationality.slice(0, 2).toUpperCase()
}

export function createOrderId() {
  const stamp = Date.now().toString(36).toUpperCase()
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `MY${stamp}${rand}`
}

export function createTrackingNo() {
  return `SF${Math.floor(1e11 + Math.random() * 9e11)}`
}

export function padTime(n: number) {
  return String(n).padStart(2, '0')
}

export function formatClock(date: Date) {
  return `${padTime(date.getHours())}:${padTime(date.getMinutes())}`
}

export function formatDateTime(ts: number) {
  const d = new Date(ts)
  return `${d.getMonth() + 1}月${d.getDate()}日 ${formatClock(d)}`
}

export function shiftHours(base: number, hours: number) {
  return base + hours * 60 * 60 * 1000
}

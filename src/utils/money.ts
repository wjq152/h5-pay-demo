export function formatYuan(value: number) {
  return `¥${value.toFixed(2)}`
}

export function formatYuanShort(value: number) {
  return Number.isInteger(value) ? `¥${value}` : formatYuan(value)
}

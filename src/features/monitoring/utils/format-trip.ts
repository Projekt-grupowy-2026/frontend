const dateTimeFormatter = new Intl.DateTimeFormat('pl-PL', {
  day: '2-digit',
  month: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
})

const clockFormatter = new Intl.DateTimeFormat('pl-PL', {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
})

export function formatTripDateTime(value: string) {
  return dateTimeFormatter.format(new Date(value))
}

export function formatClockTime(timestamp: number) {
  return clockFormatter.format(new Date(timestamp))
}

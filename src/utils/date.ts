export function formatToday() {
  const today = new Date()
  const weekday = new Intl.DateTimeFormat('en-GB', { weekday: 'long' }).format(
    today,
  )
  const restOfDate = new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(today)

  return { weekday, restOfDate }
}

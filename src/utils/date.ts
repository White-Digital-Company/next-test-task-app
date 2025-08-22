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

export function formatDate(dateString: string): string {
  const date = new Date(dateString)

  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
  })
}

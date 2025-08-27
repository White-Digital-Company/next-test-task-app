export function formatToday(): {
  dayOfWeek: string;
  formattedDate: string;
  formattedTaskDate: string;
} {
  const now = new Date();
  const dayOfWeek = now.toLocaleDateString('en-US', { weekday: 'long' });
  const month = now.toLocaleDateString('en-US', { month: 'long' });
  const day = now.getDate();
  const year = now.getFullYear();

  const formattedDate = `${day} ${month} ${year}`;
  const formattedTaskDate = `${day} ${month}`;

  return { dayOfWeek, formattedDate, formattedTaskDate };
}

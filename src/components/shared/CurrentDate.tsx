'use client';

export function CurrentDate() {
  const now = new Date();
  const dayOfWeek = now.toLocaleDateString('en-US', { weekday: 'long' });
  const formattedDate = now.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <p className="text-sm">
      <span className="text-primary">{dayOfWeek.charAt(0).toUpperCase() + dayOfWeek.slice(1)}</span>
      , {formattedDate}
    </p>
  );
}

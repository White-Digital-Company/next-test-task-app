"use client";

type DateTextProps = {
  date?: string;
  showWeekday?: boolean;
  className?: string;
};

export function DateText({
  date,
  showWeekday = false,
  className,
}: DateTextProps) {
  const targetDate = date ? new Date(date) : new Date();

  const weekday = showWeekday
    ? targetDate.toLocaleDateString("en-GB", { weekday: "long" })
    : null;

  const formattedDate = targetDate.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
  });

  return (
    <p className={className}>
      {weekday && <span className="text-primary">{weekday}</span>}
      {weekday && ", "}
      {formattedDate}
    </p>
  );
}

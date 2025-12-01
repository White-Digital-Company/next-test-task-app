import { useEffect, useState } from "react";

interface FormattedDate {
  weekday: string;
  dateStr: string;
}

export function useFormattedDate(): FormattedDate | null {
  const [dateData, setDateData] = useState<FormattedDate | null>(null);

  useEffect(() => {
    const date = new Date();
    const weekday = date.toLocaleDateString("en-US", { weekday: "long" });
    const day = date.toLocaleDateString("en-US", { day: "2-digit" });
    const month = date.toLocaleDateString("en-US", { month: "long" });
    const year = date.toLocaleDateString("en-US", { year: "numeric" });

    setDateData({
      weekday,
      dateStr: `${day} ${month} ${year}`,
    });
  }, []);

  return dateData;
}

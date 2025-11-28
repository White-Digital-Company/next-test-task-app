export function DotsIcon({ className }: { className?: string }) {
  return (
    <svg
      width="18"
      height="4"
      viewBox="0 0 18 4"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <circle cx="1.75" cy="1.75" r="1.75" fill="#AAAAAA" />
      <circle cx="8.75" cy="1.75" r="1.75" fill="#AAAAAA" />
      <circle cx="15.75" cy="1.75" r="1.75" fill="#AAAAAA" />
    </svg>
  );
}

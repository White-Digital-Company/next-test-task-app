interface PageHeaderProps {
  title: string;
}

export function PageHeader({ title }: PageHeaderProps) {
  return (
    <div className="mb-[27px]">
      <h1 className="text-[20px] font-medium text-[var(--color-cod-gray)] mb-1">
        {title}
      </h1>

      <p className="text-xs text-[var(--color-silver-chalice-400)]">
        <span className="text-[var(--color-emerald-400)]">Thursday</span>, 29
        May 2025
      </p>
    </div>
  );
}

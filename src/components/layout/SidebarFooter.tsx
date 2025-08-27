'use client';

export function SidebarFooter() {
  return (
    <div className="absolute bottom-4 left-4 right-4">
      <div className="flex items-center gap-3 px-3 py-2">
        <div className="w-8 h-8 bg-[#C4C4C4] rounded-full" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium">User R.</p>
          <p className="text-[10px] text-main-gray">user@example.com</p>
        </div>
      </div>
    </div>
  );
}

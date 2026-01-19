import { ReactNode } from "react";
import { ProfilePanel } from "@/components/settings/ProfilePanel";

export default function SettingsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8 h-full">
      <div className="">{children}</div>
      <ProfilePanel />
    </div>
  );
}

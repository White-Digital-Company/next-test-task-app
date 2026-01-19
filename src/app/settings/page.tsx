import { DateText } from "@/components/common/today-date";
import { SettingsForm } from "@/components/settings/SettingsForm";

export default function SettingsPage() {
  return (
    <div className="space-y-6 py-10 px-8">
      <div className="mb-7">
        <p className="text-xl font-medium">Settings</p>
        <DateText showWeekday className="text-sm text-muted-foreground" />
      </div>
      <SettingsForm />
    </div>
  );
}

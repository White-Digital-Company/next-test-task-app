'use client';

import { SettingsForm } from '@/components/settings/SettingsForm';
import { SettingsProfile } from '@/components/settings/SettingsProfile';
import { formatToday } from '@/lib/format';

export default function Settings() {
  const { dayOfWeek, formattedDate } = formatToday();

  return (
    <div className="min-h-screen flex flex-col p-7 pt-10 gap-4">
      <header className="flex flex-col gap-1">
        <h1 className="text-xl font-medium text-main-black leading-7">Settings</h1>
        <p className="text-sm">
          <span className="text-main-green">{dayOfWeek},</span>{' '}
          <span className="text-main-gray">{formattedDate}</span>
        </p>
      </header>

      <div className="flex flex-col lg:flex-row gap-8 lg:pr-[340px]">
        <div className="flex-1">
          <SettingsForm />
        </div>

        <SettingsProfile />
      </div>
    </div>
  );
}

import { SettingsForm } from "@/components/settings-form"
import { ProfileCard } from "@/components/profile-card"

export default function SettingsPage() {
  return (
    <div className="flex flex-col lg:flex-row flex-1 ">
      <div className="flex-1 p-4 pt-16 md:p-8 md:pt-8 bg-primary-foreground">
        <div className="mb-2">
          <h1 className="text-xl font-bold mb-1">Settings</h1>
          <p className="text-sm"><span className="text-primary">Thursday, </span><span className="text-secondary">29 May 2025</span></p>
        </div>
        <SettingsForm />
      </div>
      <div className="hidden md:block w-78 bg-white h-auto">
        <ProfileCard />
      </div>
    </div>
  )
}

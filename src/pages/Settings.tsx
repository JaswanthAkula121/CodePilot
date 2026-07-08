import PageHeader from "../components/ui/PageHeader";
import SettingCard from "../components/ui/SettingCard";
import { settings } from "../lib/settings";

export default function Settings() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Settings"
        subtitle="Manage your CodePilot preferences."
      />

      <div className="space-y-5">
        {settings.map((setting) => (
          <SettingCard
            key={setting.id}
            title={setting.title}
            description={setting.description}
            enabled={setting.enabled}
          />
        ))}
      </div>
    </div>
  );
}
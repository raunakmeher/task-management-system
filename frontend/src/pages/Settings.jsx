import { Bell, Globe, Moon, Shield } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import PageHeader from "../components/PageHeader";

const settingsSections = [
  {
    icon: Bell,
    title: "Notifications",
    description: "Configure email and in-app alerts for task updates and assignments.",
  },
  {
    icon: Shield,
    title: "Security",
    description: "Manage password policies, session timeouts, and access controls.",
  },
  {
    icon: Globe,
    title: "Workspace",
    description: "Set workspace name, default views, and regional preferences.",
  },
  {
    icon: Moon,
    title: "Appearance",
    description: "Customize theme density and accent preferences for your team.",
  },
];

function Settings() {
  return (
    <MainLayout>
      <div className="mx-auto max-w-6xl space-y-6">
        <PageHeader
          label="Preferences"
          title="Settings"
          description="Manage workspace preferences, notifications, and team defaults."
        />

        <div className="grid gap-4 md:grid-cols-2">
          {settingsSections.map((section) => {
            const Icon = section.icon;
            return (
              <div key={section.title} className="tf-card p-5">
                <div className="flex items-start gap-4">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
                    style={{
                      backgroundColor: "#E1D4C2",
                      color: "#6E473B",
                      border: "1px solid #BEB5A9",
                    }}
                  >
                    <Icon size={18} />
                  </div>
                  <div>
                    <h3 className="font-medium" style={{ color: "#291C0E" }}>
                      {section.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed" style={{ color: "#6E473B" }}>
                      {section.description}
                    </p>
                    <button
                      type="button"
                      className="mt-4 tf-btn-secondary text-xs"
                    >
                      Configure
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </MainLayout>
  );
}

export default Settings;

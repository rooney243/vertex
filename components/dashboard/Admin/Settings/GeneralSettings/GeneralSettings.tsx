"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Save } from "lucide-react";

import PlatformName from "./PlatformName";
import PlatformDescription from "./PlatformDescription";
import ContactEmail from "./ContactEmail";
import DefaultLanguage from "./DefaultLanguage";
import DefaultCurrency from "./DefaultCurrency";
import { editPlatform } from "@/actions/admin/settings/platform/edit-platform";
import PlatformLogo from "./PlatformLogo";
import Timezone from "./TimeZone";

type PlatformSettings = {
  id:string
  name: string;
  description: string;
  contactEmail: string;
  defaultLanguage: string;
  timezone: string;
  defaultCurrency: string;
  logoURL:string
};
type PlatformUpdateSettings = {
  id:string
  name: string;
  description: string;
  contactEmail: string;
  defaultLanguage: string;
  timezone: string;
  defaultCurrency: string;
  logoImg:File | string
};


type GeneralSettingsProps = {
  platform: PlatformSettings;
};

const GeneralSettings = ({ platform }: GeneralSettingsProps) => {
  const [settings, setSettings] = useState<PlatformSettings>(platform);

  const [saving, setSaving] = useState(false);
const [logoImg, setLogoImg] = useState<File | string>(platform.logoURL);
  const updateSetting = <K extends keyof PlatformUpdateSettings>(
    key: K,
    value: PlatformUpdateSettings[K]
  ) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSave = async () => {
    try {
      setSaving(true);


      await editPlatform({...settings,logoImg});
    } catch (error) {
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="w-full max-w-5xl space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          General Settings
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Manage the general information and default settings of your
          platform.
        </p>
      </div>

      <div>
        <PlatformName
          value={settings.name}
          onChange={(value) => updateSetting("name", value)}
        />

        <PlatformDescription
          value={settings.description}
          onChange={(value) => updateSetting("description", value)}
        />

        <ContactEmail
          value={settings.contactEmail}
          onChange={(value) => updateSetting("contactEmail", value)}
        />

        <PlatformLogo
          value={settings.logoURL}
          onChange={(value) => setLogoImg(value)}
        />

        <DefaultLanguage
          value={settings.defaultLanguage}
          onChange={(value) => updateSetting("defaultLanguage", value)}
        />

<Timezone
  value={settings.timezone}
  onChange={(value) => updateSetting("timezone", value)}
/>

        <DefaultCurrency
          value={settings.defaultCurrency}
          onChange={(value) => updateSetting("defaultCurrency", value)}
        />
      </div>

      <div className="flex justify-end">
        <Button
          type="button"
          onClick={handleSave}
          disabled={saving}
        >
          <Save className="mr-2 h-4 w-4" />

          {saving ? "Saving..." : "Save Changes"}
        </Button>
      </div>
    </div>
  );
};

export default GeneralSettings;
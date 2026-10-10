import { getPlatform } from "@/actions/admin/settings/platform/get-platform";
import GeneralSettings from "@/components/dashboard/Admin/Settings/GeneralSettings/GeneralSettings";


const GeneralSettingsPage = async () => {
  const platform = await getPlatform();


  return (
    <main className="w-full p-6 md:p-8">
      
      <GeneralSettings
        platform={{
            id:platform?.id ?? '',
          name: platform?.name ?? '',
          description: platform?.description ?? "",
          contactEmail: platform?.contactEmail ?? '',
          defaultLanguage: platform?.defaultLanguage ?? '',
          defaultCurrency: platform?.defaultCurrency ?? '',
            logoURL: platform?.logoURL ?? "",
            timezone: platform?.timezone ?? "",
        }}
      />
    </main>
  );
};

export default GeneralSettingsPage;
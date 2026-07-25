import {
  useGetSettingQuery,
  useSaveSettingMutation,
} from "@/features/settings/settingsApi";

import { useState, useEffect } from "react";

export default function SocialSettings() {
  const { data: social = {} } = useGetSettingQuery("social_links");

  const [saveSetting] = useSaveSettingMutation();

  const [form, setForm] = useState({
    facebook: "",
    instagram: "",
    youtube: "",
    whatsapp: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    if (social) {
      setForm({
        facebook: social.facebook || "",

        instagram: social.instagram || "",

        youtube: social.youtube || "",

        whatsapp: social.whatsapp || "",

        email: social.email || "",

        phone: social.phone || "",
      });
    }
  }, [social]);

  const handleSave = async () => {
    await saveSetting({
      key: "social_links",

      value: form,
    });

    alert("Saved");
  };

  return (
    <div className="bg-white p-8 rounded">
      <h1 className="text-2xl mb-6">Social Settings</h1>

      <input
        placeholder="Facebook"
        value={form.facebook}
        onChange={(e) =>
          setForm({
            ...form,

            facebook: e.target.value,
          })
        }
        className="border p-2 w-full mb-4"
      />

      <input
        placeholder="Instagram"
        value={form.instagram}
        onChange={(e) =>
          setForm({
            ...form,

            instagram: e.target.value,
          })
        }
        className="border p-2 w-full mb-4"
      />

      <input
        placeholder="YouTube"
        value={form.youtube}
        onChange={(e) =>
          setForm({
            ...form,

            youtube: e.target.value,
          })
        }
        className="border p-2 w-full mb-4"
      />

      <input
        placeholder="WhatsApp"
        value={form.whatsapp}
        onChange={(e) =>
          setForm({
            ...form,

            whatsapp: e.target.value,
          })
        }
        className="border p-2 w-full mb-4"
      />

      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) =>
          setForm({
            ...form,

            email: e.target.value,
          })
        }
        className="border p-2 w-full mb-4"
      />

      <input
        placeholder="Phone"
        value={form.phone}
        onChange={(e) =>
          setForm({
            ...form,

            phone: e.target.value,
          })
        }
        className="border p-2 w-full mb-4"
      />

      <button
        onClick={handleSave}
        className="
bg-teal-700
text-white
px-6
py-2
rounded
"
      >
        Save
      </button>
    </div>
  );
}

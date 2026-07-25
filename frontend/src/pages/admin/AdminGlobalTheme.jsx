import { useState, useEffect } from "react";

import {
  useGetSettingQuery,
  useSaveSettingMutation,
} from "@/features/settings/settingsApi";

export default function AdminGlobalTheme() {
  const { data } = useGetSettingQuery("global_theme");

  const [saveTheme] = useSaveSettingMutation();

  const [theme, setTheme] = useState({
    primary: "#0F766E",

    secondary: "#FDA31B",

    heading: "#111827",

    text: "#374151",

    cardBg: "#ffffff",

    button: "#F97316",

    sectionBg: "#f8fafc",
  });

  useEffect(() => {
    if (data) {
      setTheme({
        ...theme,

        ...data,
      });
    }
  }, [data]);

  const save = async () => {
    await saveTheme({
      key: "global_theme",

      value: theme,
    }).unwrap();

    alert("Saved");
  };

  const Field = (
    label,

    key,
  ) => (
    <div className="mb-6">
      <label>{label}</label>

      <input
        type="color"
        value={theme[key]}
        onChange={(e) =>
          setTheme({
            ...theme,

            [key]: e.target.value,
          })
        }
      />
    </div>
  );

  return (
    <div className="bg-white p-8">
      <h1>Global Theme</h1>

      {Field(
        "Primary",

        "primary",
      )}

      {Field(
        "Secondary",

        "secondary",
      )}

      {Field(
        "Heading",

        "heading",
      )}

      {Field(
        "Text",

        "text",
      )}

      {Field(
        "Card BG",

        "cardBg",
      )}

      {Field(
        "Button",

        "button",
      )}

      <button onClick={save}>Save</button>
    </div>
  );
}

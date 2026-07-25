import { useState, useEffect } from "react";

import {
  useGetSettingQuery,
  useSaveSettingMutation,
} from "@/features/settings/settingsApi";

export default function AdminTheme() {
  const { data } = useGetSettingQuery("navbar_theme");

  const [saveTheme] = useSaveSettingMutation();

  const [theme, setTheme] = useState({
    topLeftBg: "#FDA31B",

    topRightBg: "#115E59",

    topText: "#ffffff",

    navbarBg: "#ffffff",

    logoColor: "#0F766E",

    menuColor: "#374151",

    menuHover: "#0F766E",

    dropdownBg: "#ffffff",

    dropdownText: "#374151",

    dropdownHoverBg: "#FDA31B",

    dropdownHoverText: "#ffffff",

    buttonBg: "#F97316",

    buttonText: "#ffffff",

    mobileBg: "#ffffff",
  });

  useEffect(() => {
    if (data) {
      setTheme((prev) => ({
        ...prev,

        ...data,
      }));
    }
  }, [data]);

  const handleSave = async () => {
    try {
      await saveTheme({
        key: "navbar_theme",

        value: theme,
      }).unwrap();

      alert("Theme Saved");
    } catch (error) {
      console.error(error);

      alert("Save Failed");
    }
  };

  const ColorField = (
    label,

    key,
  ) => (
    <div
      className="
mb-6
"
    >
      <label
        className="
block
font-semibold
mb-2
"
      >
        {label}
      </label>

      <div
        className="
flex
items-center
gap-4
"
      >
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

        <input
          value={theme[key]}
          onChange={(e) =>
            setTheme({
              ...theme,

              [key]: e.target.value,
            })
          }
          className="
border
px-3
py-2
rounded
w-full
"
        />
      </div>
    </div>
  );

  return (
    <div
      className="
max-w-4xl
bg-white
p-8
rounded-xl
shadow
"
    >
      <h1
        className="
text-3xl
font-bold
mb-10
"
      >
        Navbar Theme Settings
      </h1>

      {/* TOP STRIP */}

      <h2
        className="
text-xl
font-semibold
mb-6
"
      >
        Top Strip
      </h2>

      {ColorField(
        "Top Left Background",

        "topLeftBg",
      )}

      {ColorField(
        "Top Right Background",

        "topRightBg",
      )}

      {ColorField(
        "Top Text Color",

        "topText",
      )}

      {/* MAIN NAVBAR */}

      <h2
        className="
text-xl
font-semibold
mt-8
mb-6
"
      >
        Main Navbar
      </h2>

      {ColorField(
        "Navbar Background",

        "navbarBg",
      )}

      {ColorField(
        "Logo Color",

        "logoColor",
      )}

      {ColorField(
        "Menu Color",

        "menuColor",
      )}

      {ColorField(
        "Menu Hover Color",

        "menuHover",
      )}

      {/* DROPDOWN */}

      <h2
        className="
text-xl
font-semibold
mt-8
mb-6
"
      >
        Dropdown
      </h2>

      {ColorField(
        "Dropdown Background",

        "dropdownBg",
      )}

      {ColorField(
        "Dropdown Text",

        "dropdownText",
      )}

      {ColorField(
        "Dropdown Hover Background",

        "dropdownHoverBg",
      )}

      {ColorField(
        "Dropdown Hover Text",

        "dropdownHoverText",
      )}
      {/* BUTTON */}

      <h2
        className="
text-xl
font-semibold
mt-8
mb-6
"
      >
        Contact Button
      </h2>

      {ColorField(
        "Button Background",

        "buttonBg",
      )}

      {ColorField(
        "Button Text",

        "buttonText",
      )}

      {/* MOBILE */}

      <h2
        className="
text-xl
font-semibold
mt-8
mb-6
"
      >
        Mobile Menu
      </h2>

      {ColorField(
        "Mobile Background",

        "mobileBg",
      )}

      <button
        onClick={handleSave}
        className="
bg-teal-700
text-white
px-8
py-3
rounded
mt-8
"
      >
        Save Theme
      </button>
    </div>
  );
}

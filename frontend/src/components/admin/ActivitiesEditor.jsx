import { useState } from "react";
import { useGetAllPagesQuery } from "@/features/page/pageApi";
import MediaUpload from "./MediaUpload";

export default function ActivitiesEditor({ section, onClose, onSave }) {
  const { data: pages = [] } = useGetAllPagesQuery();

  const [heading, setHeading] = useState(
    section.content?.heading || "Activities",
  );
  const [layoutStyle, setLayoutStyle] = useState(
    section.content?.layoutStyle || "card",
  );

  const [cardBackground, setCardBackground] = useState(
    section.content?.cardBackground ?? true,
  );

  const [cardBgColor, setCardBgColor] = useState(
    section.content?.cardBgColor || "#ffffff",
  );

  // const [items, setItems] = useState(section.content?.items || []);

  const [items, setItems] = useState(
    JSON.parse(JSON.stringify(section.content?.items || [])),
  );
  /* ================= ADD ITEM ================= */
  const handleAddItem = () => {
    setItems((prev) => [
      ...prev,
      {
        title: "",
        slug: "",
        image: null,
      },
    ]);
  };

  /* ================= FIELD CHANGE ================= */
  // const handleChange = (index, field, value) => {
  //   setItems((prev) => {
  //     const updated = [...prev];
  //     updated[index][field] = value;
  //     return updated;
  //   });
  // };
  const handleChange = (index, field, value) => {
    setItems((prev) =>
      prev.map((item, i) =>
        i === index
          ? {
              ...item,
              [field]: value,
            }
          : item,
      ),
    );
  };

  /* ================= IMAGE CHANGE ================= */
  // const handleImageChange = (index, media) => {
  //   setItems((prev) => {
  //     const updated = [...prev];
  //     updated[index].image = media; // { url, publicId }
  //     return updated;
  //   });
  // };
  const handleImageChange = (index, media) => {
    setItems((prev) =>
      prev.map((item, i) =>
        i === index
          ? {
              ...item,
              image: media,
            }
          : item,
      ),
    );
  };

  /* ================= REMOVE ================= */
  const handleRemove = (index) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  /* ================= SAVE ================= */
  const handleSave = async () => {
    await onSave({
      id: section.id,
      content: {
        heading,
        items,
        layoutStyle,
        cardBackground,
        cardBgColor,
      },
    });

    if (onClose) onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-end z-50">
      <div className="w-[520px] bg-white h-full p-6 overflow-y-auto shadow-xl">
        <h2 className="text-xl font-bold mb-6">Edit Activities Section</h2>

        {/* Heading */}
        <input
          placeholder="Section Heading"
          value={heading}
          onChange={(e) => setHeading(e.target.value)}
          className="border w-full px-3 py-2 mb-6 rounded"
        />
        <h3 className="font-bold mb-3">Layout Style</h3>

        <select
          value={layoutStyle}
          onChange={(e) => setLayoutStyle(e.target.value)}
          className="border w-full px-3 py-2 rounded mb-4"
        >
          <option value="card">Modern Cards</option>

          <option value="circle">Circle Activities</option>
        </select>

        <label className="flex items-center gap-2 mb-4">
          <input
            type="checkbox"
            checked={cardBackground}
            onChange={(e) => setCardBackground(e.target.checked)}
          />
          Show Card Background
        </label>

        <input
          type="color"
          value={cardBgColor}
          onChange={(e) => setCardBgColor(e.target.value)}
        />

        {items.map((item, index) => {
          const imageUrl =
            typeof item.image === "string" ? item.image : item.image?.url;

          return (
            <div key={index} className="mb-6 border p-4 rounded">
              {/* Title */}
              <input
                placeholder="Activity Title"
                value={item.title}
                onChange={(e) => handleChange(index, "title", e.target.value)}
                className="border w-full px-3 py-2 mb-3 rounded"
              />

              {/* Page Dropdown */}
              <select
                value={item.slug}
                onChange={(e) => handleChange(index, "slug", e.target.value)}
                className="border w-full px-3 py-2 mb-3 rounded"
              >
                <option value="">Select Page</option>
                {pages.map((page) => (
                  <option key={page.id} value={page.slug}>
                    {page.title}
                  </option>
                ))}
              </select>

              {/* Upload Component (Preview inside MediaUpload) */}
              <MediaUpload
                value={item.image}
                onChange={(media) => handleImageChange(index, media)}
                label="Upload Activity Image"
              />

              {/* Remove */}
              <button
                onClick={() => handleRemove(index)}
                className="text-red-600 text-sm"
              >
                Remove
              </button>
            </div>
          );
        })}

        <button
          onClick={handleAddItem}
          className="bg-blue-600 text-white px-4 py-2 rounded mb-6"
        >
          + Add Activity
        </button>

        <div className="flex justify-between">
          <button onClick={onClose} className="border px-4 py-2 rounded">
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="bg-teal-600 text-white px-4 py-2 rounded"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

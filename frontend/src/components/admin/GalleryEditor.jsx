import { useState } from "react";
import MediaUpload from "./MediaUpload";

export default function GalleryEditor({ section, onClose, onSave }) {
  const [heading, setHeading] = useState(section.content?.heading || "");
  const [images, setImages] = useState(section.content?.images || []);

  /* ================= ADD NEW IMAGES ================= */
  const handleImagesChange = (newUploads) => {
    setImages((prev) => [...prev, ...newUploads]);
  };

  /* ================= ALT CHANGE ================= */
  const handleAltChange = (index, value) => {
    setImages((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], alt: value };
      return updated;
    });
  };

  /* ================= REMOVE IMAGE ================= */
  const handleRemove = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  /* ================= SAVE ================= */
  const handleSave = async () => {
    await onSave({
      id: section.id,
      content: {
        heading,
        images,
      },
    });

    if (onClose) onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-end z-50">
      <div className="w-[520px] bg-white h-full p-6 overflow-y-auto shadow-xl">
        <h2 className="text-xl font-bold mb-6">Edit Gallery Section</h2>

        {/* ===== Heading ===== */}
        <div className="mb-6">
          <label className="text-sm font-medium block mb-2">
            Gallery Title
          </label>
          <input
            value={heading}
            onChange={(e) => setHeading(e.target.value)}
            className="border w-full px-3 py-2 rounded"
            placeholder="Winter Carnival 2023"
          />
        </div>

        {/* ===== Upload ===== */}
        <MediaUpload
          onChange={handleImagesChange}
          label="Upload Gallery Images"
          multiple={true}
        />

        {/* ===== Image List ===== */}
        {images.map((img, index) => (
          <div key={img.publicId || index} className="mb-4 border p-3 rounded">
            <img
              src={img.url}
              className="w-full h-32 object-cover mb-2 rounded"
              alt=""
            />

            <input
              placeholder="Alt text (optional)"
              value={img.alt || ""}
              onChange={(e) => handleAltChange(index, e.target.value)}
              className="border w-full px-3 py-2 mb-2 rounded"
            />

            <button
              onClick={() => handleRemove(index)}
              className="text-red-600 text-sm"
            >
              Remove
            </button>
          </div>
        ))}

        {/* ===== Buttons ===== */}
        <div className="flex justify-between mt-8">
          <button onClick={onClose} className="border px-4 py-2 rounded">
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="bg-teal-600 text-white px-4 py-2 rounded"
          >
            Save Gallery
          </button>
        </div>
      </div>
    </div>
  );
}

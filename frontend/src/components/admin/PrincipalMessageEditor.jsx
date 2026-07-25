import { useState } from "react";
import MediaUpload from "./MediaUpload";

export default function PrincipalMessageEditor({ section, onClose, onSave }) {
  const [formData, setFormData] = useState({
    title: section.content?.title || "",
    message: section.content?.message || "",
    principalName: section.content?.principalName || "",
    designation: section.content?.designation || "",
    image: section.content?.image || null,
    name: section.name || "",
    isActive: section.isActive ?? true,
  });

  /* ================= SAVE ================= */
  const handleSave = async () => {
    await onSave({
      id: section.id,
      content: {
        title: formData.title,
        message: formData.message,
        principalName: formData.principalName,
        designation: formData.designation,
        image: formData.image,
      },
      name: formData.name,
      isActive: formData.isActive,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-end z-50">
      <div className="w-[500px] bg-white h-full p-6 overflow-y-auto shadow-xl">
        <h2 className="text-xl font-bold mb-6">
          Edit Principal Message Section
        </h2>

        {/* SECTION NAME */}
        <input
          placeholder="Section Name (Admin Label)"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="border w-full px-3 py-2 mb-4 rounded"
        />

        {/* ACTIVE TOGGLE */}
        <label className="flex items-center gap-2 mb-4 text-sm">
          <input
            type="checkbox"
            checked={formData.isActive}
            onChange={(e) =>
              setFormData({
                ...formData,
                isActive: e.target.checked,
              })
            }
          />
          Active Section
        </label>

        {/* TITLE */}
        <input
          placeholder="Section Title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="border w-full px-3 py-2 mb-4 rounded"
        />

        {/* MESSAGE */}
        <textarea
          placeholder="Principal Message"
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
          rows={6}
          className="border w-full px-3 py-2 mb-4 rounded"
        />

        {/* PRINCIPAL NAME */}
        <input
          placeholder="Principal Name"
          value={formData.principalName}
          onChange={(e) =>
            setFormData({ ...formData, principalName: e.target.value })
          }
          className="border w-full px-3 py-2 mb-4 rounded"
        />

        {/* DESIGNATION */}
        <input
          placeholder="Designation (e.g. Principal)"
          value={formData.designation}
          onChange={(e) =>
            setFormData({ ...formData, designation: e.target.value })
          }
          className="border w-full px-3 py-2 mb-4 rounded"
        />

        {/* IMAGE UPLOAD */}
        <MediaUpload
          label="Principal Image"
          value={formData.image}
          onChange={(media) =>
            setFormData((prev) => ({
              ...prev,
              image: media,
            }))
          }
        />

        {/* ACTION BUTTONS */}
        <div className="flex justify-between mt-6">
          <button onClick={onClose} className="px-4 py-2 border rounded">
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="px-4 py-2 bg-teal-600 text-white rounded"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

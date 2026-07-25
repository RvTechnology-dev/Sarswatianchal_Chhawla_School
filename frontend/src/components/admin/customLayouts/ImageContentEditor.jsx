import React from "react";
import MediaUpload from "@/components/admin/MediaUpload";
export default function ImageContentEditor({ formData, setFormData }) {
  return (
    <>
      <h3 className="font-bold mt-6 mb-4">Image Content Layout</h3>

      <MediaUpload
        label="Section Image"
        value={formData.image}
        onChange={(media) =>
          setFormData({
            ...formData,
            image: media,
          })
        }
      />

      <label className="block mb-2 mt-4">Description</label>

      <textarea
        rows={8}
        value={formData.description}
        onChange={(e) =>
          setFormData({
            ...formData,
            description: e.target.value,
          })
        }
        className="
      border
      w-full
      p-3
      rounded
      mb-4
      "
      />

      <label className="block mb-2">Image Position</label>

      <select
        value={formData.imagePosition}
        onChange={(e) =>
          setFormData({
            ...formData,
            imagePosition: e.target.value,
          })
        }
        className="
      border
      w-full
      p-3
      rounded
      mb-4
      "
      >
        <option value="left">Image Left</option>

        <option value="right">Image Right</option>
      </select>

      <label className="block mb-2">Section Background</label>

      <input
        type="color"
        value={formData.sectionBg}
        onChange={(e) =>
          setFormData({
            ...formData,
            sectionBg: e.target.value,
          })
        }
      />

      <label className="block mb-2 mt-4">Content Card Background</label>

      <input
        type="color"
        value={formData.cardBg}
        onChange={(e) =>
          setFormData({
            ...formData,
            cardBg: e.target.value,
          })
        }
      />
    </>
  );
}

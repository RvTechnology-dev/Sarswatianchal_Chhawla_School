import { useState, useMemo } from "react";
import MediaUpload from "./MediaUpload";

export default function VideoEditor({ section, onClose, onSave }) {
  const [formData, setFormData] = useState({
    heading: section.content?.heading || "",

    content: section.content?.content || "",

    content2: section.content?.content2 || "",

    youtubeUrl: section.content?.youtubeUrl || "",

    sectionBg: section.content?.sectionBg || "#cfe0ff",

    backgroundImage: section.content?.backgroundImage || null,

    headingColor: section.content?.headingColor || "#dc2626",

    headingSize: section.content?.headingSize || "3xl",

    headingAlign: section.content?.headingAlign || "left",

    contentColor: section.content?.contentColor || "#0b3b6f",

    contentSize: section.content?.contentSize || "lg",

    contentPosition: section.content?.contentPosition || "left",

    videoStyle: section.content?.videoStyle || "shadow",

    name: section.name || "",

    isActive: section.isActive ?? true,
  });

  /* ================= EXTRACT YOUTUBE ID ================= */
  const embedUrl = useMemo(() => {
    if (!formData.youtubeUrl) return null;

    const url = formData.youtubeUrl;

    const regExp =
      /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([^&?/]+)/;
    const match = url.match(regExp);

    return match ? `https://www.youtube.com/embed/${match[1]}` : null;
  }, [formData.youtubeUrl]);

  /* ================= SAVE ================= */
  const handleSave = async () => {
    await onSave({
      id: section.id,

      content: {
        heading: formData.heading,

        content: formData.content,

        content2: formData.content2,

        youtubeUrl: formData.youtubeUrl,

        sectionBg: formData.sectionBg,

        backgroundImage: formData.backgroundImage,

        headingColor: formData.headingColor,

        headingSize: formData.headingSize,

        headingAlign: formData.headingAlign,

        contentColor: formData.contentColor,

        contentSize: formData.contentSize,

        contentPosition: formData.contentPosition,

        videoStyle: formData.videoStyle,
      },

      name: formData.name,

      isActive: formData.isActive,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-end z-50">
      <div className="w-[520px] bg-white h-full p-6 overflow-y-auto shadow-xl">
        <h2 className="text-xl font-bold mb-6">Edit Video Section</h2>

        {/* ===== Section Name ===== */}
        <input
          placeholder="Section Name (Admin Label)"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="border w-full px-3 py-2 mb-4 rounded"
        />

        {/* ===== Active Toggle ===== */}
        <label className="flex items-center gap-2 mb-6 text-sm">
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

        {/* ===== Heading ===== */}
        <input
          placeholder="Heading"
          value={formData.heading}
          onChange={(e) =>
            setFormData({ ...formData, heading: e.target.value })
          }
          className="border w-full px-3 py-2 mb-4 rounded"
        />
        <select
          value={formData.headingSize}
          onChange={(e) =>
            setFormData({
              ...formData,
              headingSize: e.target.value,
            })
          }
        >
          <option value="2xl">2XL</option>
          <option value="3xl">3XL</option>
          <option value="4xl">4XL</option>
          <option value="5xl">5XL</option>
          <option value="6xl">6XL</option>
        </select>

        <select
          value={formData.headingAlign}
          onChange={(e) =>
            setFormData({
              ...formData,
              headingAlign: e.target.value,
            })
          }
        >
          <option value="left">Left</option>
          <option value="center">Center</option>
          <option value="right">Right</option>
        </select>
        {/* ===== Paragraph 1 ===== */}
        <textarea
          placeholder="Paragraph 1"
          value={formData.content}
          onChange={(e) =>
            setFormData({ ...formData, content: e.target.value })
          }
          className="border w-full px-3 py-2 mb-4 rounded"
          rows={4}
        />

        {/* ===== Paragraph 2 ===== */}
        <textarea
          placeholder="Paragraph 2"
          value={formData.content2}
          onChange={(e) =>
            setFormData({ ...formData, content2: e.target.value })
          }
          className="border w-full px-3 py-2 mb-4 rounded"
          rows={4}
        />

        <h3 className="font-bold mb-4">Colors</h3>

        <div className="space-y-4 mb-6">
          <div>
            <label>Section BG</label>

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
          </div>

          <div>
            <label>Heading Color</label>

            <input
              type="color"
              value={formData.headingColor}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  headingColor: e.target.value,
                })
              }
            />
          </div>

          <div>
            <label>Content Color</label>

            <input
              type="color"
              value={formData.contentColor}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  contentColor: e.target.value,
                })
              }
            />
          </div>
        </div>
        <select
          value={formData.contentPosition}
          onChange={(e) =>
            setFormData({
              ...formData,
              contentPosition: e.target.value,
            })
          }
        >
          <option value="left">Text Left / Video Right</option>

          <option value="right">Video Left / Text Right</option>
        </select>
        {/* ===== YouTube URL ===== */}
        <input
          placeholder="YouTube URL"
          value={formData.youtubeUrl}
          onChange={(e) =>
            setFormData({
              ...formData,
              youtubeUrl: e.target.value,
            })
          }
          className="border w-full px-3 py-2 mb-4 rounded"
        />
        <MediaUpload
          label="Background Image"
          value={formData.backgroundImage}
          onChange={(media) =>
            setFormData({
              ...formData,
              backgroundImage: media,
            })
          }
        />
        {/* ===== Preview ===== */}
        {embedUrl && (
          <div className="mb-6 rounded overflow-hidden">
            <iframe
              src={embedUrl}
              title="YouTube Preview"
              className="w-full aspect-video rounded"
              allowFullScreen
            />
          </div>
        )}

        {/* ===== Buttons ===== */}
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

import { useState } from "react";

export default function VideoGalleryEditor({ section, onClose, onSave }) {
  const [formData, setFormData] = useState({
    heading: section.content?.heading || "",
    videos: section.content?.videos || [],
    name: section.name || "",
    isActive: section.isActive ?? true,
  });

  /* =================
      ADD VIDEO
  ================= */

  const addVideo = () => {
    setFormData((prev) => ({
      ...prev,
      videos: [
        ...prev.videos,
        {
          title: "",
          url: "",
        },
      ],
    }));
  };

  /* =================
      REMOVE VIDEO
  ================= */

  const removeVideo = (index) => {
    setFormData((prev) => ({
      ...prev,
      videos: prev.videos.filter((_, i) => i !== index),
    }));
  };

  /* =================
      SAVE
  ================= */

  const handleSave = async () => {
    await onSave({
      id: section.id,

      content: {
        heading: formData.heading,
        videos: formData.videos,
      },

      name: formData.name,
      isActive: formData.isActive,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-end z-50">
      <div className="w-[600px] bg-white h-full overflow-y-auto p-6 shadow-xl">
        <h2 className="text-2xl font-bold mb-6">Edit Video Gallery</h2>

        {/* =================
            Section Name
        ================= */}

        <input
          placeholder="Section Name"
          value={formData.name}
          onChange={(e) =>
            setFormData({
              ...formData,
              name: e.target.value,
            })
          }
          className="border w-full px-3 py-2 mb-4 rounded"
        />

        {/* =================
            Active Toggle
        ================= */}

        <label className="flex items-center gap-2 mb-6">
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

        {/* =================
            Heading
        ================= */}

        <input
          placeholder="Gallery Heading"
          value={formData.heading}
          onChange={(e) =>
            setFormData({
              ...formData,
              heading: e.target.value,
            })
          }
          className="border w-full px-3 py-2 mb-6 rounded"
        />

        {/* =================
            Videos
        ================= */}

        {formData.videos.map((video, index) => (
          <div key={index} className="border rounded p-4 mb-5">
            {/* Video Title */}

            <input
              placeholder="Video Title"
              value={video.title}
              onChange={(e) => {
                const videos = structuredClone(formData.videos);

                videos[index].title = e.target.value;

                setFormData({
                  ...formData,
                  videos,
                });
              }}
              className="border w-full px-3 py-2 mb-3 rounded"
            />

            {/* Youtube URL */}

            <input
              placeholder="Youtube URL"
              value={video.url}
              onChange={(e) => {
                const videos = structuredClone(formData.videos);

                videos[index].url = e.target.value;

                setFormData({
                  ...formData,
                  videos,
                });
              }}
              className="border w-full px-3 py-2 mb-3 rounded"
            />

            {/* Preview */}

            {video.url && (
              <iframe
                src={video.url.replace("watch?v=", "embed/")}
                className="w-full aspect-video rounded mb-3"
                allowFullScreen
                title={`video-${index}`}
              />
            )}

            <button
              onClick={() => removeVideo(index)}
              className="text-red-600 text-sm"
            >
              Remove Video
            </button>
          </div>
        ))}

        {/* Add Video */}

        <button
          onClick={addVideo}
          className="
            bg-blue-600
            text-white
            px-4
            py-2
            rounded
            mb-8
          "
        >
          + Add Video
        </button>

        {/* =================
            Actions
        ================= */}

        <div className="flex justify-between">
          <button
            onClick={onClose}
            className="
              border
              px-4
              py-2
              rounded
            "
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="
              bg-teal-600
              text-white
              px-4
              py-2
              rounded
            "
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

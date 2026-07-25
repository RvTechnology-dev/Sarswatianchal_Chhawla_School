import { useState } from "react";
import MediaUpload from "./MediaUpload";
// import MediaUpload from "@/components/admin/MediaUpload";

export default function CarouselEditor({ section, onClose, onSave }) {
  const [slides, setSlides] = useState(
    section.content?.slides?.map((slide) => ({
      ...slide,
      image:
        typeof slide.image === "string"
          ? { url: slide.image, publicId: null } // support old data
          : slide.image || null,
    })) || [],
  );

  /* ================= ADD SLIDE ================= */
  const handleAddSlide = () => {
    setSlides([
      ...slides,
      {
        image: null,
        title: "",
        subtitle: "",
      },
    ]);
  };

  /* ================= REMOVE SLIDE ================= */
  const handleRemoveSlide = (index) => {
    setSlides(slides.filter((_, i) => i !== index));
  };

  /* ================= UPDATE FIELD ================= */
  const handleChange = (index, field, value) => {
    const updated = [...slides];
    updated[index][field] = value;
    setSlides(updated);
  };

  /* ================= SAVE ================= */
  const handleSave = async () => {
    await onSave({
      id: section.id,
      content: { slides },
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-end z-50">
      <div className="w-[500px] bg-white h-full p-6 overflow-y-auto shadow-xl">
        <h2 className="text-xl font-bold mb-6">Edit Carousel Section</h2>

        {slides.map((slide, index) => (
          <div key={index} className="border p-4 rounded mb-6">
            {/* MEDIA UPLOAD */}
            <MediaUpload
              label="Slide Image"
              value={slide.image}
              onChange={(media) => {
                const updated = [...slides];
                updated[index].image = media;
                setSlides(updated);
              }}
            />

            {/* TITLE */}
            <input
              placeholder="Slide Title"
              value={slide.title}
              onChange={(e) => handleChange(index, "title", e.target.value)}
              className="border w-full px-3 py-2 mb-3 rounded"
            />

            {/* SUBTITLE */}
            <input
              placeholder="Slide Subtitle"
              value={slide.subtitle}
              onChange={(e) => handleChange(index, "subtitle", e.target.value)}
              className="border w-full px-3 py-2 mb-3 rounded"
            />

            {/* REMOVE BUTTON */}
            <button
              onClick={() => handleRemoveSlide(index)}
              className="text-red-600 text-sm"
            >
              Remove Slide
            </button>
          </div>
        ))}

        {/* ADD SLIDE BUTTON */}
        <button
          onClick={handleAddSlide}
          className="bg-blue-600 text-white px-4 py-2 rounded mb-6"
        >
          + Add Slide
        </button>

        {/* ACTION BUTTONS */}
        <div className="flex justify-between">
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

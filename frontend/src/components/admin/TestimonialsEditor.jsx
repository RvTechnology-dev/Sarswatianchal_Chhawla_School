import { useState } from "react";
import MediaUpload from "./MediaUpload";

export default function TestimonialsEditor({ section, onClose, onSave }) {
  const [heading, setHeading] = useState(
    section.content?.heading || "Parents Testimonials",
  );

  // 🔥 Deep clone to remove RTK freeze
  const [testimonials, setTestimonials] = useState(() =>
    JSON.parse(JSON.stringify(section.content?.items || [])),
  );

  /* ================= ADD TESTIMONIAL ================= */
  const handleAdd = () => {
    setTestimonials((prev) => [
      ...prev,
      {
        name: "",
        relation: "",
        image: null,
        testimonial: [""],
      },
    ]);
  };

  /* ================= IMAGE CHANGE ================= */
  const handleImageChange = (index, media) => {
    setTestimonials((prev) =>
      prev.map((item, i) => (i === index ? { ...item, image: media } : item)),
    );
  };

  /* ================= FIELD CHANGE ================= */
  const handleChange = (index, field, value) => {
    setTestimonials((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    );
  };

  /* ================= PARAGRAPH CHANGE ================= */
  const handleParagraphChange = (tIndex, pIndex, value) => {
    setTestimonials((prev) =>
      prev.map((item, i) => {
        if (i !== tIndex) return item;

        const updatedParagraphs = item.testimonial.map((para, idx) =>
          idx === pIndex ? value : para,
        );

        return {
          ...item,
          testimonial: updatedParagraphs,
        };
      }),
    );
  };

  const handleAddParagraph = (index) => {
    setTestimonials((prev) =>
      prev.map((item, i) =>
        i === index
          ? { ...item, testimonial: [...item.testimonial, ""] }
          : item,
      ),
    );
  };

  /* ================= REMOVE ================= */
  const handleRemove = (index) => {
    setTestimonials((prev) => prev.filter((_, i) => i !== index));
  };

  /* ================= SAVE ================= */
  const handleSave = async () => {
    await onSave({
      id: section.id,
      content: {
        heading,
        items: testimonials,
      },
    });

    if (onClose) onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-end z-50">
      <div className="w-[550px] bg-white h-full p-6 overflow-y-auto shadow-xl">
        <h2 className="text-xl font-bold mb-6">Edit Testimonials Section</h2>

        <input
          placeholder="Section Heading"
          value={heading}
          onChange={(e) => setHeading(e.target.value)}
          className="border w-full px-3 py-2 mb-6 rounded"
        />

        {testimonials.map((item, index) => {
          const imageUrl =
            typeof item.image === "string" ? item.image : item.image?.url;

          return (
            <div key={index} className="border p-4 mb-6 rounded">
              <input
                placeholder="Parent Name"
                value={item.name}
                onChange={(e) => handleChange(index, "name", e.target.value)}
                className="border w-full px-3 py-2 mb-3 rounded"
              />

              <input
                placeholder="Relation"
                value={item.relation}
                onChange={(e) =>
                  handleChange(index, "relation", e.target.value)
                }
                className="border w-full px-3 py-2 mb-3 rounded"
              />

              {imageUrl && (
                <img
                  src={imageUrl}
                  className="w-24 h-24 object-cover rounded-full mb-3"
                />
              )}

              <MediaUpload
                value={item.image}
                onChange={(media) => handleImageChange(index, media)}
                label="Upload Parent Image"
              />

              {item.testimonial.map((para, pIndex) => (
                <textarea
                  key={pIndex}
                  placeholder="Testimonial paragraph"
                  value={para}
                  onChange={(e) =>
                    handleParagraphChange(index, pIndex, e.target.value)
                  }
                  className="border w-full px-3 py-2 mb-3 rounded"
                />
              ))}

              <button
                onClick={() => handleAddParagraph(index)}
                className="text-blue-600 text-sm mb-3"
              >
                + Add Paragraph
              </button>

              <button
                onClick={() => handleRemove(index)}
                className="text-red-600 text-sm block"
              >
                Remove Testimonial
              </button>
            </div>
          );
        })}

        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded mb-6"
        >
          + Add Testimonial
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

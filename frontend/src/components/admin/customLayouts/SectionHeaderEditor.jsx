export default function SectionHeaderEditor({ formData, setFormData }) {
  return (
    <>
      <h3 className="font-bold mb-4">Section Header</h3>

      <label className="block mb-2">Heading</label>

      <input
        type="text"
        value={formData.headerTitle || ""}
        onChange={(e) =>
          setFormData({
            ...formData,
            headerTitle: e.target.value,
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

      <label className="block mb-2">Subtitle</label>

      <input
        type="text"
        value={formData.headerSubtitle || ""}
        onChange={(e) =>
          setFormData({
            ...formData,
            headerSubtitle: e.target.value,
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

      <label className="block mb-2">Background Color</label>

      <input
        type="color"
        value={formData.headerBgColor || "#dcb8df"}
        onChange={(e) =>
          setFormData({
            ...formData,
            headerBgColor: e.target.value,
          })
        }
      />

      <label className="block mt-4 mb-2">Title Color</label>

      <input
        type="color"
        value={formData.headerTitleColor || "#5b7bd5"}
        onChange={(e) =>
          setFormData({
            ...formData,
            headerTitleColor: e.target.value,
          })
        }
      />

      <label className="block mt-4 mb-2">Subtitle Color</label>

      <input
        type="color"
        value={formData.headerSubtitleColor || "#5b7bd5"}
        onChange={(e) =>
          setFormData({
            ...formData,
            headerSubtitleColor: e.target.value,
          })
        }
      />

      <label className="block mt-4">Top Padding</label>

      <input
        type="range"
        min="20"
        max="200"
        value={formData.headerPaddingTop || 60}
        onChange={(e) =>
          setFormData({
            ...formData,
            headerPaddingTop: Number(e.target.value),
          })
        }
      />

      <label className="block mt-4">Bottom Padding</label>

      <input
        type="range"
        min="20"
        max="200"
        value={formData.headerPaddingBottom || 60}
        onChange={(e) =>
          setFormData({
            ...formData,
            headerPaddingBottom: Number(e.target.value),
          })
        }
      />
    </>
  );
}

import { useState } from "react";

export default function TextEditor({ section, onClose, onSave }) {
  const [formData, setFormData] = useState({
    title: section.content?.title || "",
    description: section.content?.description || "",
    backgroundColor: section.content?.backgroundColor || "#ffffff",

    titleColor: section.content?.titleColor || "#e53935",

    textColor: section.content?.textColor || "#1f2937",

    titleAlign: section.content?.titleAlign || "left",

    contentAlign: section.content?.contentAlign || "left",

    titleSize: section.content?.titleSize || "5xl",

    contentSize: section.content?.contentSize || "xl",

    containerWidth: section.content?.containerWidth || "6xl",

    sectionPadding: section.content?.sectionPadding || "20",
    name: section.name || "",
    isActive: section.isActive ?? true,
  });

  const handleSave = async () => {
    await onSave({
      id: section.id,
      // content: {
      //   title: formData.title,
      //   description: formData.description,
      //   backgroundColor: formData.backgroundColor,
      //   textColor: formData.textColor,
      // },
      content: {
        title: formData.title,

        description: formData.description,

        backgroundColor: formData.backgroundColor,

        titleColor: formData.titleColor,

        textColor: formData.textColor,

        titleAlign: formData.titleAlign,

        contentAlign: formData.contentAlign,

        titleSize: formData.titleSize,

        contentSize: formData.contentSize,

        containerWidth: formData.containerWidth,

        sectionPadding: formData.sectionPadding,
      },
      name: formData.name,
      isActive: formData.isActive,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-end z-50">
      <div className="w-[500px] bg-white h-full p-6 overflow-y-auto shadow-xl">
        <h2 className="text-xl font-bold mb-6">Edit Text Section</h2>

        <input
          placeholder="Section Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="border w-full px-3 py-2 mb-4 rounded"
        />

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

        <input
          placeholder="Title (e.g. About Us)"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="border w-full px-3 py-2 mb-4 rounded"
        />

        <textarea
          placeholder="Description"
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
          rows={8}
          className="border w-full px-3 py-2 mb-4 rounded"
        />

        <div className="flex gap-4 mb-4">
          {/* <input
            type="color"
            value={formData.backgroundColor}
            onChange={(e) =>
              setFormData({
                ...formData,
                backgroundColor: e.target.value,
              })
            }
          />

          <input
            type="color"
            value={formData.textColor}
            onChange={(e) =>
              setFormData({
                ...formData,
                textColor: e.target.value,
              })
            }
          /> */}
          <div className="space-y-4 mb-6">
            <div>
              <label>Background Color</label>

              <input
                type="color"
                value={formData.backgroundColor}
                onChange={(e) =>
                  setFormData({
                    ...formData,

                    backgroundColor: e.target.value,
                  })
                }
              />
            </div>

            <div>
              <label>Title Color</label>

              <input
                type="color"
                value={formData.titleColor}
                onChange={(e) =>
                  setFormData({
                    ...formData,

                    titleColor: e.target.value,
                  })
                }
              />
            </div>

            <div>
              <label>Content Color</label>

              <input
                type="color"
                value={formData.textColor}
                onChange={(e) =>
                  setFormData({
                    ...formData,

                    textColor: e.target.value,
                  })
                }
              />
            </div>
          </div>
        </div>

        <select
          value={formData.titleAlign}
          onChange={(e) =>
            setFormData({
              ...formData,

              titleAlign: e.target.value,
            })
          }
        >
          <option value="left">Title Left</option>

          <option value="center">Title Center</option>

          <option value="right">Title Right</option>
        </select>

        <select
          value={formData.contentAlign}
          onChange={(e) =>
            setFormData({
              ...formData,

              contentAlign: e.target.value,
            })
          }
        >
          <option value="left">Content Left</option>

          <option value="center">Content Center</option>

          <option value="right">Content Right</option>
        </select>
        <select
          value={formData.titleSize}
          onChange={(e) =>
            setFormData({
              ...formData,

              titleSize: e.target.value,
            })
          }
        >
          <option value="3xl">Small Title</option>

          <option value="5xl">Medium Title</option>

          <option value="7xl">Large Title</option>
        </select>
        <select
          value={formData.contentSize}
          onChange={(e) =>
            setFormData({
              ...formData,

              contentSize: e.target.value,
            })
          }
        >
          <option value="base">Small Text</option>

          <option value="xl">Medium Text</option>

          <option value="2xl">Large Text</option>
        </select>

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

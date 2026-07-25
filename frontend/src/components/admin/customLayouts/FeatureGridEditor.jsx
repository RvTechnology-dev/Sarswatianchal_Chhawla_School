import React, { useState } from "react";
import MediaUpload from "@/components/admin/MediaUpload";
import FeatureItemEditor from "./FeatureItemEditor";

export default function FeatureGridEditor({
  formData,
  setFormData,
  addFeatureItem,
  removeFeatureItem,
  handleFeaturePdfUpload,
}) {
  const [uploadingPdfIndex, setUploadingPdfIndex] = useState(null);
  return (
    <>
      <h3 className="font-bold mb-4">Feature Grid</h3>
      <div className="border p-4 rounded mb-4">
        <h4 className="font-semibold mb-3">Section Settings</h4>

        <input
          type="text"
          placeholder="Section Title"
          value={formData.featureSectionTitle || ""}
          onChange={(e) =>
            setFormData({
              ...formData,
              featureSectionTitle: e.target.value,
            })
          }
          className="border w-full p-2 mb-3"
        />

        <textarea
          rows={3}
          placeholder="Section Subtitle"
          value={formData.featureSectionSubtitle || ""}
          onChange={(e) =>
            setFormData({
              ...formData,
              featureSectionSubtitle: e.target.value,
            })
          }
          className="border w-full p-2"
        />
      </div>

      <MediaUpload
        label="Background Image"
        value={formData.featureBackgroundImage}
        onChange={(media) =>
          setFormData({
            ...formData,
            featureBackgroundImage: media,
          })
        }
      />
      <label className="block mt-4">Background Color</label>

      <input
        type="color"
        value={formData.featureBackgroundColor || "#ffffff"}
        onChange={(e) =>
          setFormData({
            ...formData,
            featureBackgroundColor: e.target.value,
          })
        }
      />
      <label className="block mt-4">Section Title Color</label>

      <input
        type="color"
        value={formData.featureSectionTitleColor || "#111827"}
        onChange={(e) =>
          setFormData({
            ...formData,
            featureSectionTitleColor: e.target.value,
          })
        }
      />
      <label className="block mt-4">Section Subtitle Color</label>

      <input
        type="color"
        value={formData.featureSectionSubtitleColor || "#6b7280"}
        onChange={(e) =>
          setFormData({
            ...formData,
            featureSectionSubtitleColor: e.target.value,
          })
        }
      />
      <label className="block mt-4">Card Background</label>

      <input
        type="color"
        value={formData.featureCardBg}
        onChange={(e) =>
          setFormData({
            ...formData,
            featureCardBg: e.target.value,
          })
        }
      />
      <label className="block mt-4">Card Radius</label>

      <input
        type="range"
        min="0"
        max="40"
        value={formData.featureCardRadius || 16}
        onChange={(e) =>
          setFormData({
            ...formData,
            featureCardRadius: Number(e.target.value),
          })
        }
      />

      <div className="text-sm text-gray-500">
        {formData.featureCardRadius || 16}px
      </div>
      <label className="flex items-center gap-2 mt-4">
        <input
          type="checkbox"
          checked={formData.featureCardHover ?? true}
          onChange={(e) =>
            setFormData({
              ...formData,
              featureCardHover: e.target.checked,
            })
          }
        />
        Enable Hover Effect
      </label>
      <label className="block mt-4">Grid Columns</label>

      <select
        value={formData.featureColumns || 4}
        onChange={(e) =>
          setFormData({
            ...formData,
            featureColumns: Number(e.target.value),
          })
        }
        className="
    border
    w-full
    p-2
    rounded
  "
      >
        <option value={1}>1 Column</option>
        <option value={2}>2 Columns</option>
        <option value={3}>3 Columns</option>
        <option value={4}>4 Columns</option>
      </select>
      <label className="block mt-4">Card Width</label>

      <select
        value={formData.featureCardWidth || "normal"}
        onChange={(e) =>
          setFormData({
            ...formData,
            featureCardWidth: e.target.value,
          })
        }
        className="
    border
    w-full
    p-2
    rounded
  "
      >
        <option value="small">Small</option>

        <option value="normal">Normal</option>

        <option value="large">Large</option>
      </select>
      <label className="block mt-4">Layout Type</label>

      <select
        value={formData.featureLayout || "IMAGE_TOP"}
        onChange={(e) =>
          setFormData({
            ...formData,
            featureLayout: e.target.value,
          })
        }
        className="
    border
    w-full
    p-2
    rounded
  "
      >
        <option value="ICON_CARD">Icon Card</option>

        <option value="IMAGE_TOP">Image Top</option>

        <option value="TEXT_BLOCK">Text Block</option>
      </select>
      <label className="block mt-4">Title Color</label>

      <input
        type="color"
        value={formData.featureTitleColor}
        onChange={(e) =>
          setFormData({
            ...formData,
            featureTitleColor: e.target.value,
          })
        }
      />

      <label className="block mt-4">Text Color</label>

      <input
        type="color"
        value={formData.featureTextColor}
        onChange={(e) =>
          setFormData({
            ...formData,
            featureTextColor: e.target.value,
          })
        }
      />

      {formData.featureItems.map((item, index) => (
        <div
          key={index}
          className="
border
p-4
rounded
mb-4
"
        >
          <MediaUpload
            label="Card Image"
            value={item.image}
            onChange={(media) => {
              const updated = [...formData.featureItems];

              updated[index] = {
                ...updated[index],
                image: media,
              };

              setFormData({
                ...formData,
                featureItems: updated,
              });
            }}
          />
          <input
            placeholder="Title"
            value={item.title}
            onChange={(e) => {
              const updated = formData.featureItems.map((feature, i) =>
                i === index
                  ? {
                      ...feature,
                      title: e.target.value,
                    }
                  : feature,
              );

              setFormData({
                ...formData,
                featureItems: updated,
              });
            }}
            className="
border
w-full
p-2
mb-3
"
          />
          <MediaUpload
            label="PDF File"
            mediaType="PDF"
            value={
              item.url
                ? {
                    url: item.url,
                    publicId: item.publicId,
                  }
                : null
            }
            onChange={(media) => {
              const updated = formData.featureItems.map((feature, i) =>
                i === index
                  ? {
                      ...feature,
                      url: media.url,
                      publicId: media.publicId,
                    }
                  : feature,
              );

              setFormData({
                ...formData,
                featureItems: updated,
              });
            }}
          />

          <FeatureItemEditor
            value={item.description}
            onChange={(html) => {
              const updated = formData.featureItems.map((feature, i) =>
                i === index
                  ? {
                      ...feature,
                      description: html,
                    }
                  : feature,
              );

              setFormData({
                ...formData,
                featureItems: updated,
              });
            }}
          />

          <button
            onClick={() => removeFeatureItem(index)}
            className="
text-red-500
"
          >
            Remove
          </button>
        </div>
      ))}

      <button
        onClick={addFeatureItem}
        className="
bg-blue-600
text-white
px-4
py-2
rounded
"
      >
        + Add Feature
      </button>
    </>
  );
}

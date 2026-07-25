import MediaUpload from "@/components/admin/MediaUpload";

export default function ImageDownloadEditor({
  formData,
  setFormData,
  handleImageDownloadFileUpload,
}) {
  return (
    <>
      <h3 className="font-bold mb-4">Image Download Section</h3>

      {/* Image */}

      <MediaUpload
        label="Section Image"
        value={formData.downloadImage}
        onChange={(media) =>
          setFormData({
            ...formData,
            downloadImage: media,
          })
        }
      />

      {/* Position */}

      <label className="block mt-4 mb-2">Image Position</label>

      <select
        value={formData.imagePosition || "left"}
        onChange={(e) =>
          setFormData({
            ...formData,
            imagePosition: e.target.value,
          })
        }
        className="
          border
          w-full
          p-2
          rounded
        "
      >
        <option value="left">Left</option>

        <option value="right">Right</option>
      </select>

      {/* Background */}

      <label className="block mt-4 mb-2">Background Color</label>

      <input
        type="color"
        value={formData.downloadBgColor || "#f5f5f5"}
        onChange={(e) =>
          setFormData({
            ...formData,
            downloadBgColor: e.target.value,
          })
        }
      />

      {/* Links */}

      <div className="mt-6">
        <h4 className="font-semibold mb-3">Download Links</h4>

        {formData.downloadLinks?.map((item, index) => (
          <div
            key={index}
            className="
                border
                p-3
                rounded
                mb-3
              "
          >
            <input
              placeholder="Label"
              value={item.label}
              onChange={(e) => {
                const updated = formData.downloadLinks.map((link, i) =>
                  i === index
                    ? {
                        ...link,
                        label: e.target.value,
                      }
                    : link,
                );

                setFormData({
                  ...formData,
                  downloadLinks: updated,
                });
              }}
              className="
                  border
                  w-full
                  p-2
                  mb-2
                "
            />

            <label className="block mb-2 text-sm">Upload File</label>

            <input
              type="file"
              onChange={(e) =>
                handleImageDownloadFileUpload(e.target.files?.[0], index)
              }
              className="mb-3"
            />

            <input
              placeholder="Or External URL"
              value={item.url || ""}
              onChange={(e) => {
                const updated = formData.downloadLinks.map((link, i) =>
                  i === index
                    ? {
                        ...link,
                        url: e.target.value,
                        type: "LINK",
                      }
                    : link,
                );

                setFormData({
                  ...formData,
                  downloadLinks: updated,
                });
              }}
              className="
    border
    w-full
    p-2
  "
            />
            {item.url && (
              <div className="mt-2">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
        text-blue-600
        underline
        text-sm
      "
                >
                  View Uploaded File
                </a>
              </div>
            )}
            <button
              type="button"
              onClick={() => {
                const updated = formData.downloadLinks.filter(
                  (_, i) => i !== index,
                );

                setFormData({
                  ...formData,
                  downloadLinks: updated,
                });
              }}
              className="
                  text-red-500
                  mt-2
                "
            >
              Remove
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={() =>
            setFormData({
              ...formData,
              downloadLinks: [
                ...(formData.downloadLinks || []),
                {
                  label: "",
                  url: "",
                  publicId: "",
                  type: "FILE",
                },
              ],
            })
          }
          className="
            bg-blue-600
            text-white
            px-4
            py-2
            rounded
          "
        >
          + Add Link
        </button>
      </div>
    </>
  );
}

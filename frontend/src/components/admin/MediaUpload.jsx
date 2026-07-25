import { useState, useRef } from "react";

import { useUploadMediaMutation } from "@/features/media/mediaApi";
import MediaLibraryModal from "./MediaLibraryModal";
export default function MediaUpload({
  value,
  onChange,
  label = "Upload Image",
  multiple = false,
  mediaType = "ALL",
}) {
  const [uploadMedia] = useUploadMediaMutation();
  const [uploading, setUploading] = useState(false);
  const [showLibrary, setShowLibrary] = useState(false);
  const inputRef = useRef(null);

  const handleUpload = async (files) => {
    if (!files) return;

    setUploading(true);

    const fileArray = multiple ? Array.from(files) : [files];
    const uploadedMedia = [];

    for (let file of fileArray) {
      const form = new FormData();
      form.append("file", file);

      const res = await uploadMedia(form).unwrap();

      uploadedMedia.push({
        id: res.media.id,
        url: res.media.url,
        publicId: res.media.publicId,
        alt: "",
      });
    }

    // ✅ Correct behavior
    if (multiple) {
      onChange([...(value || []), ...uploadedMedia]);
    } else {
      onChange(uploadedMedia[0]);
    }

    // reset input
    if (inputRef.current) inputRef.current.value = "";

    setUploading(false);
  };

  return (
    <>
      <div className="mb-4">
        <label className="text-sm font-medium block mb-2">{label}</label>

        {/* Single preview */}
        {!multiple &&
          value?.url &&
          (value.url.includes(".pdf") ? (
            <div
              className="
        border
        rounded
        p-4
        mb-3
        bg-gray-50
      "
            >
              PDF Selected
            </div>
          ) : (
            <img
              src={value.url}
              alt=""
              className="
        w-full
        h-32
        object-cover
        rounded
        mb-3
      "
            />
          ))}

        {/* Multiple preview */}
        {multiple &&
          value?.map((img, index) => (
            <img
              key={index}
              src={img.url}
              alt=""
              className="w-full h-32 object-cover rounded mb-2"
            />
          ))}

        <input
          ref={inputRef}
          type="file"
          multiple={multiple}
          accept="image/*,application/pdf"
          onChange={(e) =>
            handleUpload(multiple ? e.target.files : e.target.files?.[0])
          }
        />
        <button
          type="button"
          onClick={() => setShowLibrary(true)}
          className="
    mt-3
    px-4
    py-2
    bg-teal-600
    text-white
    rounded
  "
        >
          Choose Existing Media
        </button>

        {uploading && (
          <p className="text-sm text-gray-500 mt-2">Uploading...</p>
        )}
      </div>
      <MediaLibraryModal
        open={showLibrary}
        mediaType={mediaType}
        onClose={() => setShowLibrary(false)}
        onSelect={(media) => {
          if (multiple) {
            onChange([...(value || []), media]);
          } else {
            onChange(media);
          }
        }}
      />
    </>
  );
}

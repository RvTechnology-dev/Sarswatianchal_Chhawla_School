// import { useState } from "react";
// import { useUploadMediaMutation } from "@/features/page/pageApi";

// export default function HeroEditor({ section, onClose, onSave }) {
//   const [uploadMedia] = useUploadMediaMutation();
//   const [uploading, setUploading] = useState(false);

//   const [formData, setFormData] = useState({
//     title: section.content?.title || "",
//     subtitle: section.content?.subtitle || "",
//     buttonText: section.content?.buttonText || "",
//     buttonLink: section.content?.buttonLink || "",
//     backgroundImage: section.content?.backgroundImage || "",
//     name: section.name || "",
//     isActive: section.isActive ?? true,
//   });

//   /* ================= IMAGE UPLOAD ================= */
//   const handleImageUpload = async (file) => {
//     if (!file) return;

//     try {
//       setUploading(true);

//       const form = new FormData();
//       form.append("file", file);

//       const res = await uploadMedia(form).unwrap();

//       setFormData((prev) => ({
//         ...prev,
//         backgroundImage: res.url,
//       }));

//       setUploading(false);
//     } catch (error) {
//       console.error("Image upload failed:", error);
//       setUploading(false);
//     }
//   };

//   /* ================= SAVE ================= */
//   const handleSave = async () => {
//     await onSave({
//       id: section.id,
//       content: {
//         title: formData.title,
//         subtitle: formData.subtitle,
//         buttonText: formData.buttonText,
//         buttonLink: formData.buttonLink,
//         backgroundImage: formData.backgroundImage,
//       },
//       name: formData.name,
//       isActive: formData.isActive,
//     });

//     onClose();
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-end z-50">
//       <div className="w-[420px] bg-white h-full p-6 overflow-y-auto shadow-xl">
//         <h2 className="text-xl font-bold mb-6">Edit Hero Section</h2>

//         {/* SECTION NAME */}
//         <input
//           placeholder="Section Name (Admin Label)"
//           value={formData.name}
//           onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//           className="border w-full px-3 py-2 mb-4 rounded"
//         />

//         {/* ACTIVE TOGGLE */}
//         <label className="flex items-center gap-2 mb-4 text-sm">
//           <input
//             type="checkbox"
//             checked={formData.isActive}
//             onChange={(e) =>
//               setFormData({
//                 ...formData,
//                 isActive: e.target.checked,
//               })
//             }
//           />
//           Active Section
//         </label>

//         {/* TITLE */}
//         <input
//           placeholder="Title"
//           value={formData.title}
//           onChange={(e) => setFormData({ ...formData, title: e.target.value })}
//           className="border w-full px-3 py-2 mb-4 rounded"
//         />

//         {/* SUBTITLE */}
//         <input
//           placeholder="Subtitle"
//           value={formData.subtitle}
//           onChange={(e) =>
//             setFormData({
//               ...formData,
//               subtitle: e.target.value,
//             })
//           }
//           className="border w-full px-3 py-2 mb-4 rounded"
//         />

//         {/* BUTTON TEXT */}
//         <input
//           placeholder="Button Text"
//           value={formData.buttonText}
//           onChange={(e) =>
//             setFormData({
//               ...formData,
//               buttonText: e.target.value,
//             })
//           }
//           className="border w-full px-3 py-2 mb-4 rounded"
//         />

//         {/* BUTTON LINK */}
//         <input
//           placeholder="Button Link"
//           value={formData.buttonLink}
//           onChange={(e) =>
//             setFormData({
//               ...formData,
//               buttonLink: e.target.value,
//             })
//           }
//           className="border w-full px-3 py-2 mb-4 rounded"
//         />

//         {/* IMAGE PREVIEW */}
//         {formData.backgroundImage && (
//           <img
//             src={formData.backgroundImage}
//             alt="Preview"
//             className="w-full h-40 object-cover rounded mb-4"
//           />
//         )}

//         {/* IMAGE UPLOAD */}
//         <input
//           type="file"
//           accept="image/*"
//           onChange={(e) => handleImageUpload(e.target.files?.[0])}
//           className="mb-4"
//         />

//         {uploading && (
//           <p className="text-sm text-gray-500 mb-4">Uploading...</p>
//         )}

//         {/* ACTION BUTTONS */}
//         <div className="flex justify-between mt-6">
//           <button onClick={onClose} className="px-4 py-2 border rounded">
//             Cancel
//           </button>

//           <button
//             onClick={handleSave}
//             className="px-4 py-2 bg-teal-600 text-white rounded"
//           >
//             Save
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useState } from "react";
import MediaUpload from "./MediaUpload";

export default function HeroEditor({ section, onClose, onSave }) {
  // const [formData, setFormData] = useState({
  //   title: section.content?.title || "",
  //   subtitle: section.content?.subtitle || "",
  //   buttonText: section.content?.buttonText || "",
  //   buttonLink: section.content?.buttonLink || "",
  //   backgroundImage: section.content?.backgroundImage || null,
  //   name: section.name || "",
  //   isActive: section.isActive ?? true,
  // });
  const [formData, setFormData] = useState({
    title: section.content?.title || "",

    subtitle: section.content?.subtitle || "",

    buttonText: section.content?.buttonText || "",

    buttonLink: section.content?.buttonLink || "",

    backgroundImage: section.content?.backgroundImage || null,

    layout: section.content?.layout || "full",

    name: section.name || "",

    isActive: section.isActive ?? true,
  });

  /* ================= SAVE ================= */
  const handleSave = async () => {
    await onSave({
      id: section.id,
      content: {
        title: formData.title,
        subtitle: formData.subtitle,
        buttonText: formData.buttonText,
        buttonLink: formData.buttonLink,
        backgroundImage: formData.backgroundImage,
        layout: formData.layout,
      },
      name: formData.name,
      isActive: formData.isActive,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-end z-50">
      <div className="w-[420px] bg-white h-full p-6 overflow-y-auto shadow-xl">
        <h2 className="text-xl font-bold mb-6">Edit Hero Section</h2>

        {/* SECTION NAME */}
        <input
          placeholder="Section Name (Admin Label)"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="border w-full px-3 py-2 mb-4 rounded"
        />

        {/* ACTIVE TOGGLE */}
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

        {/* TITLE */}
        <input
          placeholder="Title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="border w-full px-3 py-2 mb-4 rounded"
        />

        {/* SUBTITLE */}
        <input
          placeholder="Subtitle"
          value={formData.subtitle}
          onChange={(e) =>
            setFormData({
              ...formData,
              subtitle: e.target.value,
            })
          }
          className="border w-full px-3 py-2 mb-4 rounded"
        />

        {/* BUTTON TEXT */}
        <input
          placeholder="Button Text"
          value={formData.buttonText}
          onChange={(e) =>
            setFormData({
              ...formData,
              buttonText: e.target.value,
            })
          }
          className="border w-full px-3 py-2 mb-4 rounded"
        />

        {/* BUTTON LINK */}
        <input
          placeholder="Button Link"
          value={formData.buttonLink}
          onChange={(e) =>
            setFormData({
              ...formData,
              buttonLink: e.target.value,
            })
          }
          className="border w-full px-3 py-2 mb-4 rounded"
        />
        <label
          className="
block
mb-2
font-medium
"
        >
          Hero Layout
        </label>

        <select
          value={formData.layout}
          onChange={(e) =>
            setFormData({
              ...formData,

              layout: e.target.value,
            })
          }
          className="
border
w-full
px-3
py-2
mb-4
rounded
"
        >
          <option value="full">Full Width Banner</option>

          <option value="center">Centered Poster</option>

          <option value="boxed">Boxed Hero</option>
        </select>
        {/* MEDIA UPLOAD (Reusable Component) */}
        <MediaUpload
          label="Background Image"
          value={formData.backgroundImage}
          onChange={(media) =>
            setFormData((prev) => ({
              ...prev,
              backgroundImage: media,
            }))
          }
        />

        {/* ACTION BUTTONS */}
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

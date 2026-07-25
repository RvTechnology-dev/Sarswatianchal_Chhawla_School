import { useState, useEffect } from "react";
// import { useQuill } from "react-quilljs";
import { useUploadMediaMutation } from "@/features/media/mediaApi";
// import "quill/dist/quill.snow.css";
import MediaUpload from "@/components/admin/MediaUpload";
import DefaultEditor from "@/components/admin/customLayouts/DefaultEditor";
import ImageContentEditor from "@/components/admin/customLayouts/ImageContentEditor";
import FeatureGridEditor from "@/components/admin/customLayouts/FeatureGridEditor";
import DownloadCenterEditor from "@/components/admin/customLayouts/DownloadCenterEditor";
import SectionHeaderEditor from "@/components/admin/customLayouts/SectionHeaderEditor";
import ImageDownloadEditor from "@/components/admin/customLayouts/ImageDownloadEditor";

export default function CustomEditor({ section, onClose, onSave }) {
  const initialLayout = section.content?.layout || "DEFAULT";

  const [uploadMedia] = useUploadMediaMutation();

  // const { quill, quillRef } = useQuill({
  //   modules: {
  //     toolbar: [
  //       [{ header: [1, 2, 3, 4, 5, 6, false] }],
  //       [{ font: [] }],
  //       [{ size: ["small", false, "large", "huge"] }],
  //       ["bold", "italic", "underline", "strike"],
  //       [{ color: [] }, { background: [] }],
  //       [{ script: "sub" }, { script: "super" }],
  //       [{ list: "ordered" }, { list: "bullet" }],
  //       [{ indent: "-1" }, { indent: "+1" }],
  //       [{ align: [] }],
  //       ["link", "image", "video"],
  //       ["blockquote", "code-block"],
  //       ["clean"],
  //     ],
  //   },
  // });

  const [formData, setFormData] = useState({
    name: section.name || "",
    layout: initialLayout,
    title: section.content?.title || "",
    html: section.content?.html || "",
    backgroundColor: section.content?.backgroundColor || "#f3e3a2",
    textColor: section.content?.textColor || "#000000",
    groups: section.content?.groups || [],
    isActive: section.isActive ?? true,
    titleAlign: section.content?.titleAlign || "left",
    contentAlign: section.content?.contentAlign || "left",
    contentWidth: section.content?.contentWidth || "6xl",
    contentSize: section.content?.contentSize || "base",
    titleColor: section.content?.titleColor || "#111827",
    titleSize: section.content?.titleSize || "5xl",
    image: section.content?.image || null,
    imagePosition: section.content?.imagePosition || "left",
    sectionBg: section.content?.sectionBg || "#dbeafe",
    cardBg: section.content?.cardBg || "#f8b4b4",
    description: section.content?.description || "",
    featureItems: section.content?.featureItems || [],

    featureCardBg: section.content?.featureCardBg || "#e8efad",

    featureTitleColor: section.content?.featureTitleColor || "#e53935",

    featureTextColor: section.content?.featureTextColor || "#0b3b6f",

    featureBackgroundImage: section.content?.featureBackgroundImage || null,
    featureColumns: section.content?.featureColumns || 4,

    featureCardWidth: section.content?.featureCardWidth || "normal",
    featureLayout: section.content?.featureLayout || "IMAGE_TOP",
    headerTitle: section.content?.headerTitle || "",

    headerSubtitle: section.content?.headerSubtitle || "",

    headerBgColor: section.content?.headerBgColor || "#dcb8df",

    headerTitleColor: section.content?.headerTitleColor || "#5b7bd5",

    headerSubtitleColor: section.content?.headerSubtitleColor || "#5b7bd5",

    headerPaddingTop: section.content?.headerPaddingTop || 60,

    headerPaddingBottom: section.content?.headerPaddingBottom || 60,

    downloadImage: section.content?.downloadImage || null,

    // imagePosition: section.content?.imagePosition || "LEFT",

    downloadBgColor: section.content?.downloadBgColor || "#f5f5f5",

    downloadLinks: section.content?.downloadLinks || [],
  });

  /* Load Quill content */
  // useEffect(() => {
  //   if (quill && formData.html && formData.layout === "DEFAULT") {
  //     quill.clipboard.dangerouslyPasteHTML(formData.html);
  //   }
  // }, [quill]);

  /* ================= DOWNLOAD CENTER LOGIC ================= */

  const addGroup = () => {
    setFormData((prev) => ({
      ...prev,
      groups: [...prev.groups, { heading: "", items: [] }],
    }));
  };
  const addFeatureItem = () => {
    setFormData((prev) => ({
      ...prev,

      featureItems: [
        ...prev.featureItems,

        {
          title: "",
          description: "",
          image: null,
          url: "",
          publicId: "",
        },
      ],
    }));
  };

  const removeFeatureItem = (index) => {
    setFormData((prev) => ({
      ...prev,

      featureItems: prev.featureItems.filter((_, i) => i !== index),
    }));
  };
  const removeGroup = (index) => {
    setFormData((prev) => {
      const groups = structuredClone(prev.groups);

      groups.splice(index, 1);

      return {
        ...prev,
        groups,
      };
    });
  };
  const addItem = (groupIndex) => {
    setFormData((prev) => {
      const groups = structuredClone(prev.groups);

      groups[groupIndex].items.push({
        label: "",
        url: "",
        publicId: "",
        displayType: "LINK",
      });

      return {
        ...prev,
        groups,
      };
    });
  };

  const removeItem = (groupIndex, itemIndex) => {
    setFormData((prev) => {
      const groups = structuredClone(prev.groups);

      groups[groupIndex].items.splice(itemIndex, 1);

      return {
        ...prev,
        groups,
      };
    });
  };

  // const handleFileUpload = async (file, gIndex, iIndex) => {
  //   if (!file) return;

  //   try {
  //     const form = new FormData();

  //     form.append("file", file);

  //     const res = await uploadMedia(form).unwrap();

  //     setFormData((prev) => {
  //       const groups = structuredClone(prev.groups);

  //       groups[gIndex].items[iIndex].url = res.url;

  //       groups[gIndex].items[iIndex].publicId = res.publicId;

  //       return {
  //         ...prev,
  //         groups,
  //       };
  //     });
  //   } catch (err) {
  //     console.error("Upload failed:", err);
  //   }
  // };
  const handleFileUpload = async (file, gIndex, iIndex) => {
    if (!file) return;

    try {
      const form = new FormData();
      form.append("file", file);

      const res = await uploadMedia(form).unwrap();

      console.log("UPLOAD RESPONSE", res);

      setFormData((prev) => {
        const groups = structuredClone(prev.groups);

        groups[gIndex].items[iIndex].url = res.media.url;
        groups[gIndex].items[iIndex].publicId = res.media.publicId;

        return {
          ...prev,
          groups,
        };
      });
    } catch (err) {
      console.error("Upload failed:", err);
    }
  };
  const handleImageDownloadFileUpload = async (file, index) => {
    if (!file) return;

    try {
      const form = new FormData();

      form.append("file", file);

      const res = await uploadMedia(form).unwrap();

      setFormData((prev) => ({
        ...prev,

        downloadLinks: prev.downloadLinks.map((item, i) =>
          i === index
            ? {
                ...item,

                url: res.media.url,

                publicId: res.media.publicId,

                type: "FILE",
              }
            : item,
        ),
      }));
    } catch (err) {
      console.error(err);
    }
  };

  const handleFeaturePdfUpload = async (file, index) => {
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      alert("PDF must be smaller than 10 MB");

      return;
    }

    try {
      const form = new FormData();

      form.append("file", file);

      const res = await uploadMedia(form).unwrap();

      setFormData((prev) => ({
        ...prev,

        featureItems: prev.featureItems.map((item, i) =>
          i === index
            ? {
                ...item,
                url: res.media.url,
                publicId: res.media.publicId,
              }
            : item,
        ),
      }));
    } catch (err) {
      console.error(err);

      const message = err?.data?.message || err?.message || "Upload failed";

      alert(message);
    }
  };
  /* ================= SAVE ================= */

  const handleSave = async () => {
    let contentToSave = {};
    if (formData.layout === "SECTION_HEADER") {
      contentToSave = {
        layout: "SECTION_HEADER",

        headerTitle: formData.headerTitle,

        headerSubtitle: formData.headerSubtitle,

        headerBgColor: formData.headerBgColor,

        headerTitleColor: formData.headerTitleColor,

        headerSubtitleColor: formData.headerSubtitleColor,

        headerPaddingTop: formData.headerPaddingTop,

        headerPaddingBottom: formData.headerPaddingBottom,
      };
    } else if (formData.layout === "IMAGE_DOWNLOAD") {
      contentToSave = {
        layout: "IMAGE_DOWNLOAD",

        downloadImage: formData.downloadImage,

        imagePosition: formData.imagePosition,

        downloadBgColor: formData.downloadBgColor,

        downloadLinks: formData.downloadLinks,
      };
    } else if (formData.layout === "FEATURE_GRID") {
      contentToSave = {
        layout: "FEATURE_GRID",
        featureLayout: formData.featureLayout,
        title: formData.title,
        titleSize: formData.titleSize,
        contentSize: formData.contentSize,
        featureItems: formData.featureItems,
        featureCardBg: formData.featureCardBg,
        featureTitleColor: formData.featureTitleColor,
        featureTextColor: formData.featureTextColor,
        featureBackgroundImage: formData.featureBackgroundImage,
        featureBackgroundColor: formData.featureBackgroundColor,
        featureSectionTitle: formData.featureSectionTitle,
        featureSectionSubtitle: formData.featureSectionSubtitle,
        featureSectionTitleColor: formData.featureSectionTitleColor,
        featureSectionSubtitleColor: formData.featureSectionSubtitleColor,
        featureCardRadius: formData.featureCardRadius,
        featureCardHover: formData.featureCardHover,
        featureColumns: formData.featureColumns,
        featureCardWidth: formData.featureCardWidth,
      };
    } else if (formData.layout === "IMAGE_CONTENT") {
      contentToSave = {
        layout: "IMAGE_CONTENT",

        title: formData.title,

        image: formData.image,

        description: formData.description,

        imagePosition: formData.imagePosition,

        sectionBg: formData.sectionBg,

        cardBg: formData.cardBg,

        titleColor: formData.titleColor,

        titleSize: formData.titleSize,

        titleAlign: formData.titleAlign,
      };
    } else if (formData.layout === "DOWNLOAD_CENTER") {
      contentToSave = {
        layout: "DOWNLOAD_CENTER",

        title: formData.title,

        backgroundColor: formData.backgroundColor,

        textColor: formData.textColor,

        groups: formData.groups,
      };
    } else {
      // const htmlContent = quill?.root.innerHTML || "";
      const htmlContent = formData.html || "";

      contentToSave = {
        layout: "DEFAULT",

        title: formData.title,

        html: htmlContent,

        backgroundColor: formData.backgroundColor,

        titleColor: formData.titleColor,

        titleSize: formData.titleSize,

        titleAlign: formData.titleAlign,

        contentAlign: formData.contentAlign,

        contentWidth: formData.contentWidth,

        contentSize: formData.contentSize,
      };
    }
    await onSave({
      id: section.id,
      content: contentToSave,
      name: formData.name,
      isActive: formData.isActive,
    });

    onClose();
  };

  /* ================= UI ================= */

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-end z-50">
      <div className="w-[900px] bg-white h-full p-6 overflow-y-auto shadow-xl">
        <h2 className="text-xl font-bold mb-6">Edit Custom Section</h2>

        <input
          placeholder="Section Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="border w-full px-3 py-2 mb-4 rounded"
        />

        <select
          value={formData.layout}
          onChange={(e) =>
            setFormData({
              ...formData,
              layout: e.target.value,
            })
          }
          className="border w-full px-3 py-2 mb-4 rounded"
        >
          <option value="DEFAULT">Default (Rich Text)</option>

          <option value="IMAGE_CONTENT">Image + Content</option>
          <option value="FEATURE_GRID">Feature Grid</option>
          <option value="SECTION_HEADER">Section Header</option>
          <option value="DOWNLOAD_CENTER">Download Center</option>
          <option value="IMAGE_DOWNLOAD">Image Download</option>
        </select>

        <label className="flex items-center gap-2 mb-4 text-sm">
          <input
            type="checkbox"
            checked={formData.isActive}
            onChange={(e) =>
              setFormData({ ...formData, isActive: e.target.checked })
            }
          />
          Active Section
        </label>

        <input
          placeholder="Section Title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="border w-full px-3 py-2 mb-4 rounded"
        />
        <label className="block mb-2 mt-4">Title Color</label>

        <input
          type="color"
          value={formData.titleColor}
          onChange={(e) =>
            setFormData({
              ...formData,
              titleColor: e.target.value,
            })
          }
          className="mb-4"
        />

        <label className="block mb-2">Title Size</label>

        <select
          value={formData.titleSize}
          onChange={(e) =>
            setFormData({
              ...formData,
              titleSize: e.target.value,
            })
          }
          className="border w-full p-3 mb-4"
        >
          <option value="3xl">Small</option>
          <option value="5xl">Medium</option>
          <option value="6xl">Large</option>
          <option value="7xl">Huge</option>
        </select>
        <label>Title Alignment</label>

        <select
          value={formData.titleAlign}
          onChange={(e) =>
            setFormData({
              ...formData,

              titleAlign: e.target.value,
            })
          }
          className="
border
w-full
p-3
mb-4
"
        >
          <option value="left">Left</option>

          <option value="center">Center</option>

          <option value="right">Right</option>
        </select>
        <label>Content Alignment</label>

        <select
          value={formData.contentAlign}
          onChange={(e) =>
            setFormData({
              ...formData,

              contentAlign: e.target.value,
            })
          }
          className="
border
w-full
p-3
mb-4
"
        >
          <option value="left">Left</option>

          <option value="center">Center</option>

          <option value="right">Right</option>
        </select>
        <label>Content Width</label>

        <select
          value={formData.contentWidth}
          onChange={(e) =>
            setFormData({
              ...formData,

              contentWidth: e.target.value,
            })
          }
        >
          <option value="4xl">Small</option>

          <option value="6xl">Medium</option>

          <option value="7xl">Large</option>
        </select>
        <label className="block mb-2">Content Size</label>

        <select
          value={formData.contentSize}
          onChange={(e) =>
            setFormData({
              ...formData,
              contentSize: e.target.value,
            })
          }
          className="border w-full p-3 mb-4"
        >
          <option value="base">Normal</option>
          <option value="lg">Large</option>
          <option value="xl">Extra Large</option>
          <option value="2xl">Huge</option>
        </select>
        <label className="block mb-2 text-sm">Background Color</label>
        <input
          type="color"
          value={formData.backgroundColor}
          onChange={(e) =>
            setFormData({ ...formData, backgroundColor: e.target.value })
          }
          className="mb-6"
        />

        {/* {formData.layout === "DEFAULT" && <DefaultEditor quillRef={quillRef} />} */}
        {formData.layout === "DEFAULT" && (
          <DefaultEditor
            value={formData.html}
            onChange={(html) =>
              setFormData((prev) => ({
                ...prev,
                html,
              }))
            }
          />
        )}

        {formData.layout === "IMAGE_CONTENT" && (
          <ImageContentEditor formData={formData} setFormData={setFormData} />
        )}
        {formData.layout === "SECTION_HEADER" && (
          <SectionHeaderEditor formData={formData} setFormData={setFormData} />
        )}
        {formData.layout === "IMAGE_DOWNLOAD" && (
          <ImageDownloadEditor
            formData={formData}
            setFormData={setFormData}
            handleImageDownloadFileUpload={handleImageDownloadFileUpload}
          />
        )}
        {formData.layout === "FEATURE_GRID" && (
          <FeatureGridEditor
            formData={formData}
            setFormData={setFormData}
            addFeatureItem={addFeatureItem}
            removeFeatureItem={removeFeatureItem}
            handleFeaturePdfUpload={handleFeaturePdfUpload}
          />
        )}

        {formData.layout === "DOWNLOAD_CENTER" && (
          <DownloadCenterEditor
            formData={formData}
            setFormData={setFormData}
            addGroup={addGroup}
            removeGroup={removeGroup}
            addItem={addItem}
            removeItem={removeItem}
            handleFileUpload={handleFileUpload}
          />
        )}

        <div className="flex justify-between mt-10">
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

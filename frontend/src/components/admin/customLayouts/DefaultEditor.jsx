// import React from 'react'

// const DefaultEditor = () => {
//   return (
//     <div>
//        {formData.layout === "DEFAULT" && (
//           <div className="mb-6">
//             <div ref={quillRef} />
//           </div>
//         )}
//     </div>
//   )
// }

// export default DefaultEditor

// export default function DefaultEditor({ quillRef }) {
//   return (
//     <div className="mb-6">
//       <div ref={quillRef} />
//     </div>
//   );
// }

import { useEffect, useRef } from "react";
import Quill from "quill";
import "quill/dist/quill.snow.css";

export default function DefaultEditor({ value = "", onChange }) {
  const editorRef = useRef(null);
  const quillRef = useRef(null);

  useEffect(() => {
    if (quillRef.current) return;

    quillRef.current = new Quill(editorRef.current, {
      theme: "snow",
      modules: {
        toolbar: [
          [{ header: [1, 2, 3, 4, 5, 6, false] }],
          [{ font: [] }],
          [{ size: ["small", false, "large", "huge"] }],
          ["bold", "italic", "underline", "strike"],
          [{ color: [] }, { background: [] }],
          [{ script: "sub" }, { script: "super" }],
          [{ list: "ordered" }, { list: "bullet" }],
          [{ indent: "-1" }, { indent: "+1" }],
          [{ align: [] }],
          ["link", "image", "video"],
          ["blockquote", "code-block"],
          ["clean"],
        ],
      },
    });

    if (value) {
      quillRef.current.clipboard.dangerouslyPasteHTML(value);
    }

    quillRef.current.on("text-change", () => {
      onChange?.(quillRef.current.root.innerHTML);
    });
  }, []);

  useEffect(() => {
    if (!quillRef.current) return;

    const html = quillRef.current.root.innerHTML;

    if (value !== html) {
      quillRef.current.clipboard.dangerouslyPasteHTML(value || "");
    }
  }, [value]);

  return (
    <div className="mb-6">
      <div ref={editorRef} style={{ minHeight: "300px" }} />
    </div>
  );
}

// import { useEffect } from "react";
// import { useQuill } from "react-quilljs";
// import "quill/dist/quill.snow.css";

// export default function FeatureItemEditor({ value, onChange }) {
//   const { quill, quillRef } = useQuill({
//     modules: {
//       toolbar: [
//         ["bold", "italic", "underline"],
//         [{ list: "ordered" }, { list: "bullet" }],
//         [{ color: [] }],
//         ["clean"],
//       ],
//     },
//   });

//   useEffect(() => {
//     if (quill && value) {
//       quill.clipboard.dangerouslyPasteHTML(value);
//     }
//   }, [quill]);

//   useEffect(() => {
//     if (!quill) return;

//     const handler = () => {
//       onChange(quill.root.innerHTML);
//     };

//     quill.on("text-change", handler);

//     return () => {
//       quill.off("text-change", handler);
//     };
//   }, [quill]);

//   return (
//     <div className="mb-3">
//       <div
//         ref={quillRef}
//         style={{
//           minHeight: "180px",
//         }}
//       />
//     </div>
//   );
// }

import { useEffect, useRef } from "react";
import Quill from "quill";
import "quill/dist/quill.snow.css";

export default function FeatureItemEditor({ value = "", onChange }) {
  const editorRef = useRef(null);
  const quillRef = useRef(null);

  useEffect(() => {
    if (quillRef.current) return;

    quillRef.current = new Quill(editorRef.current, {
      theme: "snow",
      modules: {
        toolbar: [
          ["bold", "italic", "underline"],
          [{ list: "ordered" }, { list: "bullet" }],
          [{ color: [] }],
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
    <div className="mb-3">
      <div
        ref={editorRef}
        style={{
          minHeight: "180px",
        }}
      />
    </div>
  );
}

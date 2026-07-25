// import { useGetMediaQuery } from "@/features/media/mediaApi";
// import { useState } from "react";

// export default function MediaLibraryModal({ open, onClose, onSelect }) {
//   const [search, setSearch] = useState("");
//   const [typeFilter, setTypeFilter] = useState("ALL");
//   const { data: media = [], isLoading } = useGetMediaQuery(undefined, {
//     skip: !open,
//   });

//   if (!open) return null;
//   const filteredMedia = media.filter((item) => {
//     const matchesSearch =
//       item.name?.toLowerCase().includes(search.toLowerCase()) ||
//       item.publicId?.toLowerCase().includes(search.toLowerCase());

//     const matchesType = typeFilter === "ALL" ? true : item.type === typeFilter;

//     return matchesSearch && matchesType;
//   });
//   return (
//     <div className="fixed inset-0 bg-black/50 z-[999] flex items-center justify-center">
//       <div className="bg-white w-[900px] max-h-[80vh] rounded-xl overflow-hidden flex flex-col">
//         <div className="flex justify-between items-center p-4 border-b">
//           <h2 className="font-bold text-xl">Media Library</h2>

//           <button onClick={onClose} className="text-red-500">
//             Close
//           </button>
//         </div>

//         <div className="p-4 overflow-y-auto flex-1">
//           {isLoading ? (
//             <p>Loading...</p>
//           ) : (
//             <div className="grid grid-cols-4 gap-4">
//               {media.map((item) => (
//                 <div
//                   key={item.id}
//                   className="
//                     border
//                     rounded-lg
//                     overflow-hidden
//                     cursor-pointer
//                     hover:border-teal-600
//                   "
//                   onClick={() => {
//                     onSelect({
//                       id: item.id,
//                       url: item.url,
//                       publicId: item.publicId,
//                       alt: item.altText || "",
//                     });

//                     onClose();
//                   }}
//                 >
//                   {item.type === "IMAGE" ? (
//                     <img
//                       src={item.url}
//                       alt=""
//                       className="w-full h-40 object-cover"
//                     />
//                   ) : (
//                     <div className="h-40 flex items-center justify-center bg-gray-100">
//                       {item.type}
//                     </div>
//                   )}

//                   <div className="p-2 text-xs truncate">{item.name}</div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

import { useState } from "react";
import { useGetMediaQuery } from "@/features/media/mediaApi";

export default function MediaLibraryModal({
  open,
  onClose,
  onSelect,
  mediaType = "ALL",
}) {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");

  const { data: media = [], isLoading } = useGetMediaQuery(undefined, {
    skip: !open,
  });

  if (!open) return null;

  const filteredMedia = media.filter((item) => {
    const matchesSearch =
      item.name?.toLowerCase().includes(search.toLowerCase()) ||
      item.publicId?.toLowerCase().includes(search.toLowerCase());

    const matchesLibraryType =
      mediaType === "ALL" ? true : item.type === mediaType;

    const matchesType = typeFilter === "ALL" ? true : item.type === typeFilter;

    return matchesSearch && matchesType && matchesLibraryType;
  });

  return (
    <div className="fixed inset-0 bg-black/50 z-[999] flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-6xl h-[85vh] rounded-xl overflow-hidden flex flex-col">
        {/* HEADER */}
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="font-bold text-2xl">Media Library</h2>

          <button
            onClick={onClose}
            className="
              px-4
              py-2
              bg-red-500
              text-white
              rounded
            "
          >
            Close
          </button>
        </div>

        {/* SEARCH + FILTERS */}
        <div className="p-4 border-b bg-gray-50">
          <input
            type="text"
            placeholder="Search media..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
              w-full
              border
              rounded-lg
              px-4
              py-2
              mb-4
            "
          />

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setTypeFilter("ALL")}
              className={`
                px-4 py-2 rounded
                ${
                  typeFilter === "ALL"
                    ? "bg-teal-600 text-white"
                    : "bg-white border"
                }
              `}
            >
              All
            </button>

            <button
              onClick={() => setTypeFilter("IMAGE")}
              className={`
                px-4 py-2 rounded
                ${
                  typeFilter === "IMAGE"
                    ? "bg-teal-600 text-white"
                    : "bg-white border"
                }
              `}
            >
              Images
            </button>

            <button
              onClick={() => setTypeFilter("PDF")}
              className={`
                px-4 py-2 rounded
                ${
                  typeFilter === "PDF"
                    ? "bg-teal-600 text-white"
                    : "bg-white border"
                }
              `}
            >
              PDFs
            </button>

            <button
              onClick={() => setTypeFilter("DOC")}
              className={`
                px-4 py-2 rounded
                ${
                  typeFilter === "DOC"
                    ? "bg-teal-600 text-white"
                    : "bg-white border"
                }
              `}
            >
              Docs
            </button>

            <button
              onClick={() => setTypeFilter("EXCEL")}
              className={`
                px-4 py-2 rounded
                ${
                  typeFilter === "EXCEL"
                    ? "bg-teal-600 text-white"
                    : "bg-white border"
                }
              `}
            >
              Excel
            </button>
          </div>
        </div>

        {/* CONTENT */}
        <div className="flex-1 overflow-y-auto p-4">
          {isLoading ? (
            <p>Loading Media...</p>
          ) : filteredMedia.length === 0 ? (
            <div className="text-center text-gray-500 py-20">
              No media found
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {filteredMedia.map((item) => (
                <div
                  key={item.id}
                  onClick={() => {
                    onSelect({
                      id: item.id,
                      url: item.url,
                      publicId: item.publicId,
                      alt: item.altText || "",
                    });

                    onClose();
                  }}
                  className="
                    border
                    rounded-lg
                    overflow-hidden
                    cursor-pointer
                    hover:border-teal-600
                    hover:shadow-lg
                    transition
                  "
                >
                  {item.type === "IMAGE" ? (
                    <img
                      src={item.url}
                      alt=""
                      className="
                        w-full
                        h-40
                        object-cover
                      "
                    />
                  ) : (
                    <div
                      className="
                        h-40
                        flex
                        items-center
                        justify-center
                        bg-gray-100
                        font-bold
                        text-gray-600
                      "
                    >
                      {item.type}
                    </div>
                  )}

                  <div className="p-3">
                    <p className="font-medium text-sm truncate">
                      {item.name || "Unnamed File"}
                    </p>

                    <p className="text-xs text-gray-500 mt-1">{item.type}</p>

                    <p className="text-xs text-gray-400 mt-1">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

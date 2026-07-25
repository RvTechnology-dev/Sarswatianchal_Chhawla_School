// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { X, ChevronLeft, ChevronRight } from "lucide-react";

// export default function GallerySection({ data }) {
//   if (!data) return null;

//   const { heading, images = [] } = data;

//   const [selectedIndex, setSelectedIndex] = useState(null);

//   const handlePrevious = () => {
//     setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
//   };

//   const handleNext = () => {
//     setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
//   };

//   useEffect(() => {
//     const handleKey = (e) => {
//       if (selectedIndex === null) return;
//       if (e.key === "ArrowLeft") handlePrevious();
//       if (e.key === "ArrowRight") handleNext();
//       if (e.key === "Escape") setSelectedIndex(null);
//     };

//     window.addEventListener("keydown", handleKey);
//     return () => window.removeEventListener("keydown", handleKey);
//   }, [selectedIndex]);

//   return (
//     <section className="py-16 bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
//       <div className="max-w-7xl mx-auto px-6">
//         {/* Heading */}
//         {heading && (
//           <div className="text-center mb-12">
//             <h2 className="text-4xl font-bold text-red-600 mb-4">{heading}</h2>
//             <div className="h-1 w-32 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 mx-auto rounded-full"></div>
//           </div>
//         )}

//         {/* Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//           {images.map((img, index) => (
//             <motion.div
//               key={index}
//               whileHover={{ scale: 1.03 }}
//               className="relative cursor-pointer rounded-2xl overflow-hidden shadow-lg"
//               onClick={() => setSelectedIndex(index)}
//             >
//               <img
//                 src={img.url}
//                 alt={img.alt}
//                 className="w-full h-full object-cover aspect-[4/3]"
//               />

//               <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition flex items-center justify-center">
//                 <div className="text-white text-sm bg-black/40 px-3 py-1 rounded">
//                   View
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>

//       {/* Lightbox */}
//       <AnimatePresence>
//         {selectedIndex !== null && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 bg-black/80 backdrop-blur-xl flex items-center justify-center z-50"
//             onClick={() => setSelectedIndex(null)}
//           >
//             {/* Close */}
//             <button
//               className="absolute top-6 right-6 text-white"
//               onClick={() => setSelectedIndex(null)}
//             >
//               <X size={32} />
//             </button>

//             {/* Prev */}
//             <button
//               className="absolute left-6 text-white"
//               onClick={(e) => {
//                 e.stopPropagation();
//                 handlePrevious();
//               }}
//             >
//               <ChevronLeft size={40} />
//             </button>

//             {/* Next */}
//             <button
//               className="absolute right-6 text-white"
//               onClick={(e) => {
//                 e.stopPropagation();
//                 handleNext();
//               }}
//             >
//               <ChevronRight size={40} />
//             </button>

//             {/* Image */}
//             <motion.img
//               key={selectedIndex}
//               initial={{ scale: 0.8 }}
//               animate={{ scale: 1 }}
//               exit={{ scale: 0.8 }}
//               src={images[selectedIndex].url}
//               alt={images[selectedIndex].alt}
//               className="max-h-[80vh] max-w-[90vw] object-contain rounded-xl"
//               onClick={(e) => e.stopPropagation()}
//             />

//             {/* Counter */}
//             <div className="absolute bottom-8 text-white">
//               {selectedIndex + 1} / {images.length}
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </section>
//   );
// }

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export default function GallerySection({ data }) {
  if (!data) return null;

  const { heading, images = [] } = data;

  const [selectedIndex, setSelectedIndex] = useState(null);

  /* ================= SAFE IMAGE RESOLVER ================= */
  const resolveImageUrl = (img) => {
    if (!img) return null;
    if (typeof img === "string") return img;
    return img.url || null;
  };

  const resolveAlt = (img) => {
    if (!img) return "";
    if (typeof img === "string") return "";
    return img.alt || "";
  };

  const handlePrevious = () => {
    setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  /* ================= KEYBOARD NAVIGATION ================= */
  useEffect(() => {
    const handleKey = (e) => {
      if (selectedIndex === null) return;
      if (e.key === "ArrowLeft") handlePrevious();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "Escape") setSelectedIndex(null);
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedIndex, images.length]);

  return (
    <section className="py-16 bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* ===== Heading ===== */}
        {heading && (
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-red-600 mb-4">{heading}</h2>
            <div className="h-1 w-32 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 mx-auto rounded-full"></div>
          </div>
        )}

        {/* ===== Grid ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {images.map((img, index) => {
            const imageUrl = resolveImageUrl(img);
            const altText = resolveAlt(img);

            if (!imageUrl) return null;

            return (
              <motion.div
                key={index}
                whileHover={{ scale: 1.03 }}
                className="relative cursor-pointer rounded-2xl overflow-hidden shadow-lg"
                onClick={() => setSelectedIndex(index)}
              >
                <img
                  src={imageUrl}
                  alt={altText}
                  className="w-full h-full object-cover aspect-[4/3]"
                  loading="lazy"
                />

                <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition flex items-center justify-center">
                  <div className="text-white text-sm bg-black/40 px-3 py-1 rounded">
                    View
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ===== Lightbox ===== */}
      <AnimatePresence>
        {selectedIndex !== null && images[selectedIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-xl flex items-center justify-center z-50"
            onClick={() => setSelectedIndex(null)}
          >
            {/* Close */}
            <button
              className="absolute top-6 right-6 text-white"
              onClick={() => setSelectedIndex(null)}
            >
              <X size={32} />
            </button>

            {/* Prev */}
            <button
              className="absolute left-6 text-white"
              onClick={(e) => {
                e.stopPropagation();
                handlePrevious();
              }}
            >
              <ChevronLeft size={40} />
            </button>

            {/* Next */}
            <button
              className="absolute right-6 text-white"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
            >
              <ChevronRight size={40} />
            </button>

            {/* Image */}
            <motion.img
              key={selectedIndex}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              src={resolveImageUrl(images[selectedIndex])}
              alt={resolveAlt(images[selectedIndex])}
              className="max-h-[80vh] max-w-[90vw] object-contain rounded-xl"
              onClick={(e) => e.stopPropagation()}
            />

            {/* Counter */}
            <div className="absolute bottom-8 text-white">
              {selectedIndex + 1} / {images.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

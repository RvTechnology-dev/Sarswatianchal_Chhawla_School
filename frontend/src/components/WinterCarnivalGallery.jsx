// // // // import React, { useState } from "react";
// // // // import { motion, AnimatePresence } from "framer-motion";
// // // // import { X, ChevronLeft, ChevronRight } from "lucide-react";
// // // // import img1 from "@/assets/img-7762-6240x4160.jpg";
// // // // import img2 from "@/assets/img-7779-6240x4160.jpg";
// // // // import img3 from "@/assets/img-7762-6240x4160.jpg";
// // // // import img4 from "@/assets/img-7762-6240x4160.jpg";
// // // // import img5 from "@/assets/img-7762-6240x4160.jpg";
// // // // import img6 from "@/assets/img-7762-6240x4160.jpg";
// // // // import img7 from "@/assets/img-7762-6240x4160.jpg";
// // // // import img8 from "@/assets/img-7762-6240x4160.jpg";
// // // // import img9 from "@/assets/img-7762-6240x4160.jpg";
// // // // import img10 from "@/assets/img-7762-6240x4160.jpg";
// // // // import img11 from "@/assets/img-7762-6240x4160.jpg";
// // // // import img12 from "@/assets/img-7762-6240x4160.jpg";
// // // // const WinterCarnivalGallery = () => {
// // // //   const [selectedImage, setSelectedImage] = useState(null);
// // // //   const [hoveredIndex, setHoveredIndex] = useState(null);

// // // //   // Image data - in real app, these would be actual image URLs
// // // //   const images = [
// // // //     {
// // // //       id: 1,
// // // //       src: img1,
// // // //       alt: "Carnival crowd under tent",
// // // //     },
// // // //     {
// // // //       id: 2,
// // // //       src: img2,
// // // //       alt: "School officials and students",
// // // //     },
// // // //     { id: 3, src: img3, alt: "Food stall interaction" },
// // // //     { id: 4, src: img4, alt: "Colorful stage setup" },
// // // //     { id: 5, src: img5, alt: "Ribbon cutting ceremony" },
// // // //     {
// // // //       id: 6,
// // // //       src: img6,
// // // //       alt: "Welcome speech at Saraswati Aanchal School",
// // // //     },
// // // //     { id: 7, src: img7, alt: "Cultural performance" },
// // // //     { id: 8, src: img8, alt: "Award presentation" },
// // // //     { id: 9, src: img9, alt: "Musical performance" },
// // // //     {
// // // //       id: 10,
// // // //       src: img10,
// // // //       alt: "Dance performance on stage",
// // // //     },
// // // //     { id: 11, src: img11, alt: "Students celebrating" },
// // // //     { id: 12, src: img12, alt: "Interactive booth" },
// // // //   ];

// // // //   const handlePrevious = () => {
// // // //     setSelectedImage((prev) => {
// // // //       const currentIndex = images.findIndex((img) => img.id === prev.id);
// // // //       const newIndex =
// // // //         currentIndex === 0 ? images.length - 1 : currentIndex - 1;
// // // //       return images[newIndex];
// // // //     });
// // // //   };

// // // //   const handleNext = () => {
// // // //     setSelectedImage((prev) => {
// // // //       const currentIndex = images.findIndex((img) => img.id === prev.id);
// // // //       const newIndex =
// // // //         currentIndex === images.length - 1 ? 0 : currentIndex + 1;
// // // //       return images[newIndex];
// // // //     });
// // // //   };

// // // //   const handleKeyDown = (e) => {
// // // //     if (e.key === "ArrowLeft") handlePrevious();
// // // //     if (e.key === "ArrowRight") handleNext();
// // // //     if (e.key === "Escape") setSelectedImage(null);
// // // //   };

// // // //   React.useEffect(() => {
// // // //     if (selectedImage) {
// // // //       window.addEventListener("keydown", handleKeyDown);
// // // //       document.body.style.overflow = "hidden";
// // // //     } else {
// // // //       document.body.style.overflow = "unset";
// // // //     }
// // // //     return () => {
// // // //       window.removeEventListener("keydown", handleKeyDown);
// // // //       document.body.style.overflow = "unset";
// // // //     };
// // // //   }, [selectedImage]);

// // // //   return (
// // // //     <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 py-8 px-4 sm:px-6 lg:px-8">
// // // //       <div className="max-w-7xl mx-auto">
// // // //         {/* Header */}
// // // //         <motion.div
// // // //           initial={{ opacity: 0, y: -20 }}
// // // //           animate={{ opacity: 1, y: 0 }}
// // // //           className="text-center mb-12"
// // // //         >
// // // //           <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-red-600 mb-4 drop-shadow-lg">
// // // //             Winter Carnival 2023
// // // //           </h1>
// // // //           <div className="h-1 w-32 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 mx-auto rounded-full"></div>
// // // //         </motion.div>

// // // //         {/* Image Grid */}
// // // //         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
// // // //           {images.map((image, index) => (
// // // //             <motion.div
// // // //               key={image.id}
// // // //               initial={{ opacity: 0, scale: 0.9 }}
// // // //               animate={{ opacity: 1, scale: 1 }}
// // // //               transition={{ delay: index * 0.05 }}
// // // //               className="relative group cursor-pointer aspect-[4/3] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
// // // //               onMouseEnter={() => setHoveredIndex(index)}
// // // //               onMouseLeave={() => setHoveredIndex(null)}
// // // //               onClick={() => setSelectedImage(image)}
// // // //             >
// // // //               {/* Image */}
// // // //               <img
// // // //                 src={image.src}
// // // //                 alt={image.alt}
// // // //                 className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
// // // //               />

// // // //               {/* Overlay with hover effect */}
// // // //               <motion.div
// // // //                 initial={{ opacity: 0 }}
// // // //                 animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
// // // //                 className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex items-center justify-center"
// // // //               >
// // // //                 {/* Center circle with glass effect */}
// // // //                 <motion.div
// // // //                   initial={{ scale: 0 }}
// // // //                   animate={{ scale: hoveredIndex === index ? 1 : 0 }}
// // // //                   transition={{ type: "spring", stiffness: 300, damping: 20 }}
// // // //                   className="w-16 h-16 rounded-full bg-black/30 backdrop-blur-md border-2 border-white/80 flex items-center justify-center shadow-2xl"
// // // //                 >
// // // //                   <svg
// // // //                     className="w-8 h-8 text-white"
// // // //                     fill="none"
// // // //                     stroke="currentColor"
// // // //                     viewBox="0 0 24 24"
// // // //                   >
// // // //                     <path
// // // //                       strokeLinecap="round"
// // // //                       strokeLinejoin="round"
// // // //                       strokeWidth={2}
// // // //                       d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"
// // // //                     />
// // // //                   </svg>
// // // //                 </motion.div>
// // // //               </motion.div>

// // // //               {/* Gradient border effect on hover */}
// // // //               <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-orange-400 transition-all duration-300 pointer-events-none"></div>
// // // //             </motion.div>
// // // //           ))}
// // // //         </div>
// // // //       </div>

// // // //       {/* Lightbox Modal */}
// // // //       <AnimatePresence>
// // // //         {selectedImage && (
// // // //           <motion.div
// // // //             initial={{ opacity: 0 }}
// // // //             animate={{ opacity: 1 }}
// // // //             exit={{ opacity: 0 }}
// // // //             className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-4"
// // // //             onClick={() => setSelectedImage(null)}
// // // //           >
// // // //             {/* Close Button */}
// // // //             <motion.button
// // // //               initial={{ opacity: 0, scale: 0.8 }}
// // // //               animate={{ opacity: 1, scale: 1 }}
// // // //               exit={{ opacity: 0, scale: 0.8 }}
// // // //               className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 shadow-2xl"
// // // //               onClick={() => setSelectedImage(null)}
// // // //               whileHover={{ scale: 1.1, rotate: 90 }}
// // // //               whileTap={{ scale: 0.9 }}
// // // //             >
// // // //               <X className="w-6 h-6" />
// // // //             </motion.button>

// // // //             {/* Previous Button */}
// // // //             <motion.button
// // // //               initial={{ opacity: 0, x: -20 }}
// // // //               animate={{ opacity: 1, x: 0 }}
// // // //               exit={{ opacity: 0, x: -20 }}
// // // //               className="absolute left-2 sm:left-6 z-50 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 shadow-2xl"
// // // //               onClick={(e) => {
// // // //                 e.stopPropagation();
// // // //                 handlePrevious();
// // // //               }}
// // // //               whileHover={{ scale: 1.1, x: -5 }}
// // // //               whileTap={{ scale: 0.9 }}
// // // //             >
// // // //               <ChevronLeft className="w-7 h-7" />
// // // //             </motion.button>

// // // //             {/* Next Button */}
// // // //             <motion.button
// // // //               initial={{ opacity: 0, x: 20 }}
// // // //               animate={{ opacity: 1, x: 0 }}
// // // //               exit={{ opacity: 0, x: 20 }}
// // // //               className="absolute right-2 sm:right-6 z-50 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 shadow-2xl"
// // // //               onClick={(e) => {
// // // //                 e.stopPropagation();
// // // //                 handleNext();
// // // //               }}
// // // //               whileHover={{ scale: 1.1, x: 5 }}
// // // //               whileTap={{ scale: 0.9 }}
// // // //             >
// // // //               <ChevronRight className="w-7 h-7" />
// // // //             </motion.button>

// // // //             {/* Image Container */}
// // // //             <motion.div
// // // //               initial={{ scale: 0.8, opacity: 0 }}
// // // //               animate={{ scale: 1, opacity: 1 }}
// // // //               exit={{ scale: 0.8, opacity: 0 }}
// // // //               transition={{ type: "spring", stiffness: 300, damping: 30 }}
// // // //               className="relative max-w-7xl max-h-[90vh] w-full"
// // // //               onClick={(e) => e.stopPropagation()}
// // // //             >
// // // //               <img
// // // //                 src={selectedImage.src}
// // // //                 alt={selectedImage.alt}
// // // //                 className="w-full h-full object-contain rounded-lg shadow-2xl"
// // // //               />

// // // //               {/* Image counter */}
// // // //               <motion.div
// // // //                 initial={{ opacity: 0, y: 20 }}
// // // //                 animate={{ opacity: 1, y: 0 }}
// // // //                 className="absolute bottom-4 left-1/2 transform -translate-x-1/2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium shadow-lg"
// // // //               >
// // // //                 {images.findIndex((img) => img.id === selectedImage.id) + 1} /{" "}
// // // //                 {images.length}
// // // //               </motion.div>
// // // //             </motion.div>
// // // //           </motion.div>
// // // //         )}
// // // //       </AnimatePresence>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default WinterCarnivalGallery;

// // // import React, { useState } from "react";
// // // import { motion, AnimatePresence } from "framer-motion";
// // // import { X, ChevronLeft, ChevronRight } from "lucide-react";
// // // import img1 from "@/assets/img-7762-6240x4160.jpg";
// // // import img2 from "@/assets/img-7779-6240x4160.jpg";
// // // import img3 from "@/assets/img-7762-6240x4160.jpg";
// // // import img4 from "@/assets/img-7762-6240x4160.jpg";
// // // import img5 from "@/assets/img-7762-6240x4160.jpg";
// // // import img6 from "@/assets/img-7762-6240x4160.jpg";
// // // import img7 from "@/assets/img-7762-6240x4160.jpg";
// // // import img8 from "@/assets/img-7762-6240x4160.jpg";
// // // import img9 from "@/assets/img-7762-6240x4160.jpg";
// // // import img10 from "@/assets/img-7762-6240x4160.jpg";
// // // import img11 from "@/assets/img-7762-6240x4160.jpg";
// // // import img12 from "@/assets/img-7762-6240x4160.jpg";

// // // const WinterCarnivalGallery = () => {
// // //   const [selectedImage, setSelectedImage] = useState(null);
// // //   const [hoveredIndex, setHoveredIndex] = useState(null);

// // //   // Image data - in real app, these would be actual image URLs
// // //   const images = [
// // //     {
// // //       id: 1,
// // //       src: img1,
// // //       alt: "Carnival crowd under tent",
// // //     },
// // //     {
// // //       id: 2,
// // //       src: img2,
// // //       alt: "School officials and students",
// // //     },
// // //     { id: 3, src: img3, alt: "Food stall interaction" },
// // //     { id: 4, src: img4, alt: "Colorful stage setup" },
// // //     { id: 5, src: img5, alt: "Ribbon cutting ceremony" },
// // //     {
// // //       id: 6,
// // //       src: img6,
// // //       alt: "Welcome speech at Saraswati Aanchal School",
// // //     },
// // //     { id: 7, src: img7, alt: "Cultural performance" },
// // //     { id: 8, src: img8, alt: "Award presentation" },
// // //     { id: 9, src: img9, alt: "Musical performance" },
// // //     {
// // //       id: 10,
// // //       src: img10,
// // //       alt: "Dance performance on stage",
// // //     },
// // //     { id: 11, src: img11, alt: "Students celebrating" },
// // //     { id: 12, src: img12, alt: "Interactive booth" },
// // //   ];

// // //   const handlePrevious = () => {
// // //     setSelectedImage((prev) => {
// // //       const currentIndex = images.findIndex((img) => img.id === prev.id);
// // //       const newIndex =
// // //         currentIndex === 0 ? images.length - 1 : currentIndex - 1;
// // //       return images[newIndex];
// // //     });
// // //   };

// // //   const handleNext = () => {
// // //     setSelectedImage((prev) => {
// // //       const currentIndex = images.findIndex((img) => img.id === prev.id);
// // //       const newIndex =
// // //         currentIndex === images.length - 1 ? 0 : currentIndex + 1;
// // //       return images[newIndex];
// // //     });
// // //   };

// // //   const handleKeyDown = (e) => {
// // //     if (e.key === "ArrowLeft") handlePrevious();
// // //     if (e.key === "ArrowRight") handleNext();
// // //     if (e.key === "Escape") setSelectedImage(null);
// // //   };

// // //   React.useEffect(() => {
// // //     if (selectedImage) {
// // //       window.addEventListener("keydown", handleKeyDown);
// // //       document.body.style.overflow = "hidden";
// // //     } else {
// // //       document.body.style.overflow = "unset";
// // //     }
// // //     return () => {
// // //       window.removeEventListener("keydown", handleKeyDown);
// // //       document.body.style.overflow = "unset";
// // //     };
// // //   }, [selectedImage]);

// // //   return (
// // //     <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 py-8 px-4 sm:px-6 lg:px-8">
// // //       <div className="max-w-7xl mx-auto">
// // //         {/* Header */}
// // //         <motion.div
// // //           initial={{ opacity: 0, y: -20 }}
// // //           animate={{ opacity: 1, y: 0 }}
// // //           className="text-center mb-12"
// // //         >
// // //           <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-red-600 mb-4 drop-shadow-lg">
// // //             Winter Carnival 2023
// // //           </h1>
// // //           <div className="h-1 w-32 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 mx-auto rounded-full"></div>
// // //         </motion.div>

// // //         {/* Image Grid */}
// // //         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
// // //           {images.map((image, index) => (
// // //             <motion.div
// // //               key={image.id}
// // //               initial={{ opacity: 0, scale: 0.9 }}
// // //               animate={{ opacity: 1, scale: 1 }}
// // //               transition={{ delay: index * 0.05 }}
// // //               className="relative group cursor-pointer aspect-[4/3] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
// // //               onMouseEnter={() => setHoveredIndex(index)}
// // //               onMouseLeave={() => setHoveredIndex(null)}
// // //               onClick={() => setSelectedImage(image)}
// // //             >
// // //               {/* Image */}
// // //               <img
// // //                 src={image.src}
// // //                 alt={image.alt}
// // //                 className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
// // //               />

// // //               {/* Overlay with hover effect */}
// // //               <motion.div
// // //                 initial={{ opacity: 0 }}
// // //                 animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
// // //                 className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex items-center justify-center"
// // //               >
// // //                 {/* Center circle with glass effect */}
// // //                 <motion.div
// // //                   initial={{ scale: 0 }}
// // //                   animate={{ scale: hoveredIndex === index ? 1 : 0 }}
// // //                   transition={{ type: "spring", stiffness: 300, damping: 20 }}
// // //                   className="w-16 h-16 rounded-full bg-black/30 backdrop-blur-md border-2 border-white/80 flex items-center justify-center shadow-2xl"
// // //                 >
// // //                   <svg
// // //                     className="w-8 h-8 text-white"
// // //                     fill="none"
// // //                     stroke="currentColor"
// // //                     viewBox="0 0 24 24"
// // //                   >
// // //                     <path
// // //                       strokeLinecap="round"
// // //                       strokeLinejoin="round"
// // //                       strokeWidth={2}
// // //                       d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"
// // //                     />
// // //                   </svg>
// // //                 </motion.div>
// // //               </motion.div>

// // //               {/* Gradient border effect on hover */}
// // //               <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-orange-400 transition-all duration-300 pointer-events-none"></div>
// // //             </motion.div>
// // //           ))}
// // //         </div>
// // //       </div>

// // //       {/* Lightbox Modal */}
// // //       <AnimatePresence>
// // //         {selectedImage && (
// // //           <motion.div
// // //             initial={{ opacity: 0 }}
// // //             animate={{ opacity: 1 }}
// // //             exit={{ opacity: 0 }}
// // //             className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-4"
// // //             onClick={() => setSelectedImage(null)}
// // //           >
// // //             {/* Close Button */}
// // //             <motion.button
// // //               initial={{ opacity: 0, scale: 0.8 }}
// // //               animate={{ opacity: 1, scale: 1 }}
// // //               exit={{ opacity: 0, scale: 0.8 }}
// // //               className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 shadow-2xl"
// // //               onClick={() => setSelectedImage(null)}
// // //               whileHover={{ scale: 1.1, rotate: 90 }}
// // //               whileTap={{ scale: 0.9 }}
// // //             >
// // //               <X className="w-6 h-6" />
// // //             </motion.button>

// // //             {/* Previous Button */}
// // //             <motion.button
// // //               initial={{ opacity: 0, x: -20 }}
// // //               animate={{ opacity: 1, x: 0 }}
// // //               exit={{ opacity: 0, x: -20 }}
// // //               className="absolute left-2 sm:left-6 z-50 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 shadow-2xl"
// // //               onClick={(e) => {
// // //                 e.stopPropagation();
// // //                 handlePrevious();
// // //               }}
// // //               whileHover={{ scale: 1.1, x: -5 }}
// // //               whileTap={{ scale: 0.9 }}
// // //             >
// // //               <ChevronLeft className="w-7 h-7" />
// // //             </motion.button>

// // //             {/* Next Button */}
// // //             <motion.button
// // //               initial={{ opacity: 0, x: 20 }}
// // //               animate={{ opacity: 1, x: 0 }}
// // //               exit={{ opacity: 0, x: 20 }}
// // //               className="absolute right-2 sm:right-6 z-50 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 shadow-2xl"
// // //               onClick={(e) => {
// // //                 e.stopPropagation();
// // //                 handleNext();
// // //               }}
// // //               whileHover={{ scale: 1.1, x: 5 }}
// // //               whileTap={{ scale: 0.9 }}
// // //             >
// // //               <ChevronRight className="w-7 h-7" />
// // //             </motion.button>

// // //             {/* Image Container - FIXED VERSION */}
// // //             <motion.div
// // //               initial={{ scale: 0.8, opacity: 0 }}
// // //               animate={{ scale: 1, opacity: 1 }}
// // //               exit={{ scale: 0.8, opacity: 0 }}
// // //               transition={{ type: "spring", stiffness: 300, damping: 30 }}
// // //               className="relative flex items-center justify-center w-full h-full px-16 py-20"
// // //               onClick={(e) => e.stopPropagation()}
// // //             >
// // //               <img
// // //                 src={selectedImage.src}
// // //                 alt={selectedImage.alt}
// // //                 className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
// // //               />

// // //               {/* Image counter */}
// // //               <motion.div
// // //                 initial={{ opacity: 0, y: 20 }}
// // //                 animate={{ opacity: 1, y: 0 }}
// // //                 className="absolute bottom-2 left-1/2 transform -translate-x-1/2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium shadow-lg"
// // //               >
// // //                 {images.findIndex((img) => img.id === selectedImage.id) + 1} /{" "}
// // //                 {images.length}
// // //               </motion.div>
// // //             </motion.div>
// // //           </motion.div>
// // //         )}
// // //       </AnimatePresence>
// // //     </div>
// // //   );
// // // };

// // // export default WinterCarnivalGallery;

// // import React, { useState } from "react";
// // import { motion, AnimatePresence } from "framer-motion";
// // import { X, ChevronLeft, ChevronRight } from "lucide-react";
// // import img1 from "@/assets/img-7762-6240x4160.jpg";
// // import img2 from "@/assets/img-7779-6240x4160.jpg";
// // import img3 from "@/assets/img-7762-6240x4160.jpg";
// // import img4 from "@/assets/img-7762-6240x4160.jpg";
// // import img5 from "@/assets/img-7762-6240x4160.jpg";
// // import img6 from "@/assets/img-7762-6240x4160.jpg";
// // import img7 from "@/assets/img-7762-6240x4160.jpg";
// // import img8 from "@/assets/img-7762-6240x4160.jpg";
// // import img9 from "@/assets/img-7762-6240x4160.jpg";
// // import img10 from "@/assets/img-7762-6240x4160.jpg";
// // import img11 from "@/assets/img-7762-6240x4160.jpg";
// // import img12 from "@/assets/img-7762-6240x4160.jpg";

// // const WinterCarnivalGallery = () => {
// //   const [selectedImage, setSelectedImage] = useState(null);
// //   const [hoveredIndex, setHoveredIndex] = useState(null);

// //   // Image data - in real app, these would be actual image URLs
// //   const images = [
// //     {
// //       id: 1,
// //       src: img1,
// //       alt: "Carnival crowd under tent",
// //     },
// //     {
// //       id: 2,
// //       src: img2,
// //       alt: "School officials and students",
// //     },
// //     { id: 3, src: img3, alt: "Food stall interaction" },
// //     { id: 4, src: img4, alt: "Colorful stage setup" },
// //     { id: 5, src: img5, alt: "Ribbon cutting ceremony" },
// //     {
// //       id: 6,
// //       src: img6,
// //       alt: "Welcome speech at Saraswati Aanchal School",
// //     },
// //     { id: 7, src: img7, alt: "Cultural performance" },
// //     { id: 8, src: img8, alt: "Award presentation" },
// //     { id: 9, src: img9, alt: "Musical performance" },
// //     {
// //       id: 10,
// //       src: img10,
// //       alt: "Dance performance on stage",
// //     },
// //     { id: 11, src: img11, alt: "Students celebrating" },
// //     { id: 12, src: img12, alt: "Interactive booth" },
// //   ];

// //   const handlePrevious = () => {
// //     setSelectedImage((prev) => {
// //       const currentIndex = images.findIndex((img) => img.id === prev.id);
// //       const newIndex =
// //         currentIndex === 0 ? images.length - 1 : currentIndex - 1;
// //       return images[newIndex];
// //     });
// //   };

// //   const handleNext = () => {
// //     setSelectedImage((prev) => {
// //       const currentIndex = images.findIndex((img) => img.id === prev.id);
// //       const newIndex =
// //         currentIndex === images.length - 1 ? 0 : currentIndex + 1;
// //       return images[newIndex];
// //     });
// //   };

// //   const handleKeyDown = (e) => {
// //     if (e.key === "ArrowLeft") handlePrevious();
// //     if (e.key === "ArrowRight") handleNext();
// //     if (e.key === "Escape") setSelectedImage(null);
// //   };

// //   React.useEffect(() => {
// //     if (selectedImage) {
// //       window.addEventListener("keydown", handleKeyDown);
// //       document.body.style.overflow = "hidden";
// //     } else {
// //       document.body.style.overflow = "unset";
// //     }
// //     return () => {
// //       window.removeEventListener("keydown", handleKeyDown);
// //       document.body.style.overflow = "unset";
// //     };
// //   }, [selectedImage]);

// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 py-8 px-4 sm:px-6 lg:px-8">
// //       <div className="max-w-7xl mx-auto">
// //         {/* Header */}
// //         <motion.div
// //           initial={{ opacity: 0, y: -20 }}
// //           animate={{ opacity: 1, y: 0 }}
// //           className="text-center mb-12"
// //         >
// //           <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-red-600 mb-4 drop-shadow-lg">
// //             Winter Carnival 2023
// //           </h1>
// //           <div className="h-1 w-32 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 mx-auto rounded-full"></div>
// //         </motion.div>

// //         {/* Image Grid */}
// //         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
// //           {images.map((image, index) => (
// //             <motion.div
// //               key={image.id}
// //               initial={{ opacity: 0, scale: 0.9 }}
// //               animate={{ opacity: 1, scale: 1 }}
// //               transition={{ delay: index * 0.05 }}
// //               className="relative group cursor-pointer aspect-[4/3] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
// //               onMouseEnter={() => setHoveredIndex(index)}
// //               onMouseLeave={() => setHoveredIndex(null)}
// //               onClick={() => setSelectedImage(image)}
// //             >
// //               {/* Image */}
// //               <img
// //                 src={image.src}
// //                 alt={image.alt}
// //                 className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
// //               />

// //               {/* Overlay with hover effect */}
// //               <motion.div
// //                 initial={{ opacity: 0 }}
// //                 animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
// //                 className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex items-center justify-center"
// //               >
// //                 {/* Center circle with glass effect */}
// //                 <motion.div
// //                   initial={{ scale: 0 }}
// //                   animate={{ scale: hoveredIndex === index ? 1 : 0 }}
// //                   transition={{ type: "spring", stiffness: 300, damping: 20 }}
// //                   className="w-16 h-16 rounded-full bg-black/30 backdrop-blur-md border-2 border-white/80 flex items-center justify-center shadow-2xl"
// //                 >
// //                   <svg
// //                     className="w-8 h-8 text-white"
// //                     fill="none"
// //                     stroke="currentColor"
// //                     viewBox="0 0 24 24"
// //                   >
// //                     <path
// //                       strokeLinecap="round"
// //                       strokeLinejoin="round"
// //                       strokeWidth={2}
// //                       d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"
// //                     />
// //                   </svg>
// //                 </motion.div>
// //               </motion.div>

// //               {/* Gradient border effect on hover */}
// //               <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-orange-400 transition-all duration-300 pointer-events-none"></div>
// //             </motion.div>
// //           ))}
// //         </div>
// //       </div>

// //       {/* Lightbox Modal with Blurred Background */}
// //       <AnimatePresence>
// //         {selectedImage && (
// //           <motion.div
// //             initial={{ opacity: 0 }}
// //             animate={{ opacity: 1 }}
// //             exit={{ opacity: 0 }}
// //             className="fixed inset-0 z-50"
// //             onClick={() => setSelectedImage(null)}
// //           >
// //             {/* Blurred Background Layer */}
// //             <div className="absolute inset-0 backdrop-blur-2xl bg-black/40">
// //               {/* Background gallery grid (blurred) */}
// //               <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 py-8 px-4 sm:px-6 lg:px-8 opacity-30">
// //                 <div className="max-w-7xl mx-auto">
// //                   <div className="text-center mb-12">
// //                     <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-red-600 mb-4 drop-shadow-lg">
// //                       Winter Carnival 2023
// //                     </h1>
// //                     <div className="h-1 w-32 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 mx-auto rounded-full"></div>
// //                   </div>

// //                   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
// //                     {images.map((image, index) => (
// //                       <div
// //                         key={image.id}
// //                         className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg"
// //                       >
// //                         <img
// //                           src={image.src}
// //                           alt={image.alt}
// //                           className="w-full h-full object-cover"
// //                         />
// //                       </div>
// //                     ))}
// //                   </div>
// //                 </div>
// //               </div>
// //             </div>

// //             {/* Controls and Image Container */}
// //             <div className="relative h-full flex items-center justify-center p-4">
// //               {/* Close Button */}
// //               <motion.button
// //                 initial={{ opacity: 0, scale: 0.8 }}
// //                 animate={{ opacity: 1, scale: 1 }}
// //                 exit={{ opacity: 0, scale: 0.8 }}
// //                 className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 shadow-2xl"
// //                 onClick={() => setSelectedImage(null)}
// //                 whileHover={{ scale: 1.1, rotate: 90 }}
// //                 whileTap={{ scale: 0.9 }}
// //               >
// //                 <X className="w-6 h-6" />
// //               </motion.button>

// //               {/* Previous Button */}
// //               <motion.button
// //                 initial={{ opacity: 0, x: -20 }}
// //                 animate={{ opacity: 1, x: 0 }}
// //                 exit={{ opacity: 0, x: -20 }}
// //                 className="absolute left-2 sm:left-6 z-50 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 shadow-2xl"
// //                 onClick={(e) => {
// //                   e.stopPropagation();
// //                   handlePrevious();
// //                 }}
// //                 whileHover={{ scale: 1.1, x: -5 }}
// //                 whileTap={{ scale: 0.9 }}
// //               >
// //                 <ChevronLeft className="w-7 h-7" />
// //               </motion.button>

// //               {/* Next Button */}
// //               <motion.button
// //                 initial={{ opacity: 0, x: 20 }}
// //                 animate={{ opacity: 1, x: 0 }}
// //                 exit={{ opacity: 0, x: 20 }}
// //                 className="absolute right-2 sm:right-6 z-50 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 shadow-2xl"
// //                 onClick={(e) => {
// //                   e.stopPropagation();
// //                   handleNext();
// //                 }}
// //                 whileHover={{ scale: 1.1, x: 5 }}
// //                 whileTap={{ scale: 0.9 }}
// //               >
// //                 <ChevronRight className="w-7 h-7" />
// //               </motion.button>

// //               {/* Image Container */}
// //               <motion.div
// //                 initial={{ scale: 0.8, opacity: 0 }}
// //                 animate={{ scale: 1, opacity: 1 }}
// //                 exit={{ scale: 0.8, opacity: 0 }}
// //                 transition={{ type: "spring", stiffness: 300, damping: 30 }}
// //                 className="relative flex items-center justify-center w-full h-full px-16 py-20"
// //                 onClick={(e) => e.stopPropagation()}
// //               >
// //                 <img
// //                   src={selectedImage.src}
// //                   alt={selectedImage.alt}
// //                   className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
// //                 />

// //                 {/* Image counter */}
// //                 <motion.div
// //                   initial={{ opacity: 0, y: 20 }}
// //                   animate={{ opacity: 1, y: 0 }}
// //                   className="absolute bottom-2 left-1/2 transform -translate-x-1/2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium shadow-lg"
// //                 >
// //                   {images.findIndex((img) => img.id === selectedImage.id) + 1} /{" "}
// //                   {images.length}
// //                 </motion.div>
// //               </motion.div>
// //             </div>
// //           </motion.div>
// //         )}
// //       </AnimatePresence>
// //     </div>
// //   );
// // };

// // export default WinterCarnivalGallery;

// import React, { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { X, ChevronLeft, ChevronRight } from "lucide-react";
// import img1 from "@/assets/img-7762-6240x4160.jpg";
// import img2 from "@/assets/img-7779-6240x4160.jpg";
// import img3 from "@/assets/img-7762-6240x4160.jpg";
// import img4 from "@/assets/img-7762-6240x4160.jpg";
// import img5 from "@/assets/img-7762-6240x4160.jpg";
// import img6 from "@/assets/img-7762-6240x4160.jpg";
// import img7 from "@/assets/img-7762-6240x4160.jpg";
// import img8 from "@/assets/img-7762-6240x4160.jpg";
// import img9 from "@/assets/img-7762-6240x4160.jpg";
// import img10 from "@/assets/img-7762-6240x4160.jpg";
// import img11 from "@/assets/img-7762-6240x4160.jpg";
// import img12 from "@/assets/img-7762-6240x4160.jpg";

// const WinterCarnivalGallery = () => {
//   const [selectedImage, setSelectedImage] = useState(null);
//   const [hoveredIndex, setHoveredIndex] = useState(null);

//   // Image data - in real app, these would be actual image URLs
//   const images = [
//     {
//       id: 1,
//       src: img1,
//       alt: "Carnival crowd under tent",
//     },
//     {
//       id: 2,
//       src: img2,
//       alt: "School officials and students",
//     },
//     { id: 3, src: img3, alt: "Food stall interaction" },
//     { id: 4, src: img4, alt: "Colorful stage setup" },
//     { id: 5, src: img5, alt: "Ribbon cutting ceremony" },
//     {
//       id: 6,
//       src: img6,
//       alt: "Welcome speech at Saraswati Aanchal School",
//     },
//     { id: 7, src: img7, alt: "Cultural performance" },
//     { id: 8, src: img8, alt: "Award presentation" },
//     { id: 9, src: img9, alt: "Musical performance" },
//     {
//       id: 10,
//       src: img10,
//       alt: "Dance performance on stage",
//     },
//     { id: 11, src: img11, alt: "Students celebrating" },
//     { id: 12, src: img12, alt: "Interactive booth" },
//   ];

//   const handlePrevious = () => {
//     setSelectedImage((prev) => {
//       const currentIndex = images.findIndex((img) => img.id === prev.id);
//       const newIndex =
//         currentIndex === 0 ? images.length - 1 : currentIndex - 1;
//       return images[newIndex];
//     });
//   };

//   const handleNext = () => {
//     setSelectedImage((prev) => {
//       const currentIndex = images.findIndex((img) => img.id === prev.id);
//       const newIndex =
//         currentIndex === images.length - 1 ? 0 : currentIndex + 1;
//       return images[newIndex];
//     });
//   };

//   const handleKeyDown = (e) => {
//     if (e.key === "ArrowLeft") handlePrevious();
//     if (e.key === "ArrowRight") handleNext();
//     if (e.key === "Escape") setSelectedImage(null);
//   };

//   React.useEffect(() => {
//     if (selectedImage) {
//       window.addEventListener("keydown", handleKeyDown);
//       document.body.style.overflow = "hidden";
//     } else {
//       document.body.style.overflow = "unset";
//     }
//     return () => {
//       window.removeEventListener("keydown", handleKeyDown);
//       document.body.style.overflow = "unset";
//     };
//   }, [selectedImage]);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 py-8 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-center mb-12"
//         >
//           <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-red-600 mb-4 drop-shadow-lg">
//             Winter Carnival 2023
//           </h1>
//           <div className="h-1 w-32 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 mx-auto rounded-full"></div>
//         </motion.div>

//         {/* Image Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
//           {images.map((image, index) => (
//             <motion.div
//               key={image.id}
//               initial={{ opacity: 0, scale: 0.9 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ delay: index * 0.05 }}
//               className="relative group cursor-pointer aspect-[4/3] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
//               onMouseEnter={() => setHoveredIndex(index)}
//               onMouseLeave={() => setHoveredIndex(null)}
//               onClick={() => setSelectedImage(image)}
//             >
//               {/* Image */}
//               <img
//                 src={image.src}
//                 alt={image.alt}
//                 className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//               />

//               {/* Overlay with hover effect */}
//               <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
//                 className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex items-center justify-center"
//               >
//                 {/* Center circle with glass effect */}
//                 <motion.div
//                   initial={{ scale: 0 }}
//                   animate={{ scale: hoveredIndex === index ? 1 : 0 }}
//                   transition={{ type: "spring", stiffness: 300, damping: 20 }}
//                   className="w-16 h-16 rounded-full bg-black/30 backdrop-blur-md border-2 border-white/80 flex items-center justify-center shadow-2xl"
//                 >
//                   <svg
//                     className="w-8 h-8 text-white"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"
//                     />
//                   </svg>
//                 </motion.div>
//               </motion.div>

//               {/* Gradient border effect on hover */}
//               <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-orange-400 transition-all duration-300 pointer-events-none"></div>
//             </motion.div>
//           ))}
//         </div>
//       </div>

//       {/* Lightbox Modal with Blurred Background */}
//       <AnimatePresence>
//         {selectedImage && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 z-50"
//             onClick={() => setSelectedImage(null)}
//           >
//             {/* Blurred Background Layer */}
//             <div className="absolute inset-0 backdrop-blur-2xl bg-black/40">
//               {/* Background gallery grid (blurred) */}
//               <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 py-8 px-4 sm:px-6 lg:px-8 opacity-30">
//                 <div className="max-w-7xl mx-auto">
//                   <div className="text-center mb-12">
//                     <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-red-600 mb-4 drop-shadow-lg">
//                       Winter Carnival 2023
//                     </h1>
//                     <div className="h-1 w-32 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 mx-auto rounded-full"></div>
//                   </div>

//                   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
//                     {images.map((image, index) => (
//                       <div
//                         key={image.id}
//                         className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg"
//                       >
//                         <img
//                           src={image.src}
//                           alt={image.alt}
//                           className="w-full h-full object-cover"
//                         />
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Controls and Image Container */}
//             <div className="relative h-full flex items-center justify-center p-4">
//               {/* Close Button */}
//               <motion.button
//                 initial={{ opacity: 0, scale: 0.8 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 exit={{ opacity: 0, scale: 0.8 }}
//                 className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 shadow-2xl"
//                 onClick={() => setSelectedImage(null)}
//                 whileHover={{ scale: 1.1, rotate: 90 }}
//                 whileTap={{ scale: 0.9 }}
//               >
//                 <X className="w-6 h-6" />
//               </motion.button>

//               {/* Previous Button */}
//               <motion.button
//                 initial={{ opacity: 0, x: -20 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 exit={{ opacity: 0, x: -20 }}
//                 className="absolute left-2 sm:left-6 z-50 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 shadow-2xl"
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   handlePrevious();
//                 }}
//                 whileHover={{ scale: 1.1, x: -5 }}
//                 whileTap={{ scale: 0.9 }}
//               >
//                 <ChevronLeft className="w-7 h-7" />
//               </motion.button>

//               {/* Next Button */}
//               <motion.button
//                 initial={{ opacity: 0, x: 20 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 exit={{ opacity: 0, x: 20 }}
//                 className="absolute right-2 sm:right-6 z-50 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 shadow-2xl"
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   handleNext();
//                 }}
//                 whileHover={{ scale: 1.1, x: 5 }}
//                 whileTap={{ scale: 0.9 }}
//               >
//                 <ChevronRight className="w-7 h-7" />
//               </motion.button>

//               {/* Image Container */}
//               <motion.div
//                 initial={{ scale: 0.8, opacity: 0 }}
//                 animate={{ scale: 1, opacity: 1 }}
//                 exit={{ scale: 0.8, opacity: 0 }}
//                 transition={{ type: "spring", stiffness: 300, damping: 30 }}
//                 className="relative flex items-center justify-center w-full h-full px-8 py-16 sm:px-12 sm:py-16"
//                 onClick={(e) => e.stopPropagation()}
//               >
//                 <img
//                   src={selectedImage.src}
//                   alt={selectedImage.alt}
//                   className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
//                 />

//                 {/* Image counter */}
//                 <motion.div
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   className="absolute bottom-2 left-1/2 transform -translate-x-1/2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium shadow-lg"
//                 >
//                   {images.findIndex((img) => img.id === selectedImage.id) + 1} /{" "}
//                   {images.length}
//                 </motion.div>
//               </motion.div>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// export default WinterCarnivalGallery;

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import img1 from "@/assets/img-7762-6240x4160.jpg";
import img2 from "@/assets/img-7779-6240x4160.jpg";
import img3 from "@/assets/img-7762-6240x4160.jpg";
import img4 from "@/assets/img-7762-6240x4160.jpg";
import img5 from "@/assets/img-7762-6240x4160.jpg";
import img6 from "@/assets/img-7762-6240x4160.jpg";
import img7 from "@/assets/img-7762-6240x4160.jpg";
import img8 from "@/assets/img-7762-6240x4160.jpg";
import img9 from "@/assets/img-7762-6240x4160.jpg";
import img10 from "@/assets/img-7762-6240x4160.jpg";
import img11 from "@/assets/img-7762-6240x4160.jpg";
import img12 from "@/assets/img-7762-6240x4160.jpg";

const WinterCarnivalGallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // Image data - in real app, these would be actual image URLs
  const images = [
    {
      id: 1,
      src: img1,
      alt: "Carnival crowd under tent",
    },
    {
      id: 2,
      src: img2,
      alt: "School officials and students",
    },
    { id: 3, src: img3, alt: "Food stall interaction" },
    { id: 4, src: img4, alt: "Colorful stage setup" },
    { id: 5, src: img5, alt: "Ribbon cutting ceremony" },
    {
      id: 6,
      src: img6,
      alt: "Welcome speech at Saraswati Aanchal School",
    },
    { id: 7, src: img7, alt: "Cultural performance" },
    { id: 8, src: img8, alt: "Award presentation" },
    { id: 9, src: img9, alt: "Musical performance" },
    {
      id: 10,
      src: img10,
      alt: "Dance performance on stage",
    },
    { id: 11, src: img11, alt: "Students celebrating" },
    { id: 12, src: img12, alt: "Interactive booth" },
  ];

  const handlePrevious = () => {
    setSelectedImage((prev) => {
      const currentIndex = images.findIndex((img) => img.id === prev.id);
      const newIndex =
        currentIndex === 0 ? images.length - 1 : currentIndex - 1;
      return images[newIndex];
    });
  };

  const handleNext = () => {
    setSelectedImage((prev) => {
      const currentIndex = images.findIndex((img) => img.id === prev.id);
      const newIndex =
        currentIndex === images.length - 1 ? 0 : currentIndex + 1;
      return images[newIndex];
    });
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowLeft") handlePrevious();
    if (e.key === "ArrowRight") handleNext();
    if (e.key === "Escape") setSelectedImage(null);
  };

  React.useEffect(() => {
    if (selectedImage) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [selectedImage]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-red-600 mb-4 drop-shadow-lg">
            Winter Carnival 2023
          </h1>
          <div className="h-1 w-32 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 mx-auto rounded-full"></div>
        </motion.div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {images.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="relative group cursor-pointer aspect-[4/3] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => setSelectedImage(image)}
            >
              {/* Image */}
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Overlay with hover effect */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex items-center justify-center"
              >
                {/* Center circle with glass effect */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: hoveredIndex === index ? 1 : 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="w-16 h-16 rounded-full bg-black/30 backdrop-blur-md border-2 border-white/80 flex items-center justify-center shadow-2xl"
                >
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"
                    />
                  </svg>
                </motion.div>
              </motion.div>

              {/* Gradient border effect on hover */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-orange-400 transition-all duration-300 pointer-events-none"></div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal with Blurred Background */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50"
            onClick={() => setSelectedImage(null)}
          >
            {/* Blurred Background Layer */}
            <div className="absolute inset-0 backdrop-blur-2xl bg-black/40">
              {/* Background gallery grid (blurred) */}
              <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 py-8 px-4 sm:px-6 lg:px-8 opacity-30">
                <div className="max-w-7xl mx-auto">
                  <div className="text-center mb-12">
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-red-600 mb-4 drop-shadow-lg">
                      Winter Carnival 2023
                    </h1>
                    <div className="h-1 w-32 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 mx-auto rounded-full"></div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                    {images.map((image, index) => (
                      <div
                        key={image.id}
                        className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg"
                      >
                        <img
                          src={image.src}
                          alt={image.alt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Controls and Image Container */}
            <div className="relative h-full w-full flex items-center justify-center">
              {/* Close Button */}
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 shadow-2xl"
                onClick={() => setSelectedImage(null)}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
              >
                <X className="w-6 h-6" />
              </motion.button>

              {/* Previous Button */}
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="absolute left-2 sm:left-4 z-50 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 shadow-2xl"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrevious();
                }}
                whileHover={{ scale: 1.1, x: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronLeft className="w-7 h-7" />
              </motion.button>

              {/* Next Button */}
              <motion.button
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="absolute right-2 sm:right-4 z-50 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 shadow-2xl"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                whileHover={{ scale: 1.1, x: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronRight className="w-7 h-7" />
              </motion.button>

              {/* Image Container */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="relative flex items-center justify-center w-[calc(100%-4rem)] h-[calc(100%-6rem)] sm:w-[calc(100%-6rem)] sm:h-[calc(100%-8rem)]"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  className="w-full h-full object-contain rounded-lg shadow-2xl"
                />

                {/* Image counter */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium shadow-lg"
                >
                  {images.findIndex((img) => img.id === selectedImage.id) + 1} /{" "}
                  {images.length}
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default WinterCarnivalGallery;

// import { useState } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react";

// export default function TestimonialsSection({ data }) {
//   if (!data) return null;

//   const { heading, items } = data;
//   const [current, setCurrent] = useState(0);

//   const handlePrev = () => {
//     setCurrent((prev) => (prev === 0 ? items.length - 1 : prev - 1));
//   };

//   const handleNext = () => {
//     setCurrent((prev) => (prev === items.length - 1 ? 0 : prev + 1));
//   };

//   const testimonial = items[current];

//   return (
//     <section className="bg-yellow-200 py-16 px-6">
//       <div className="max-w-4xl mx-auto text-center">
//         <h2 className="text-4xl font-bold mb-10">{heading}</h2>

//         <div className="bg-white p-8 rounded-2xl shadow-lg">
//           {testimonial.testimonial.map((para, index) => (
//             <p key={index} className="mb-4 text-gray-700">
//               {para}
//             </p>
//           ))}

//           <div className="flex items-center justify-center gap-4 mt-6">
//             <img
//               src={testimonial.image}
//               className="w-16 h-16 rounded-full object-cover"
//             />
//             <div>
//               <h3 className="font-bold">{testimonial.name}</h3>
//               <p className="text-sm text-gray-500">{testimonial.relation}</p>
//             </div>
//           </div>
//         </div>

//         <div className="flex justify-center gap-6 mt-6">
//           <button onClick={handlePrev}>
//             <ChevronLeft />
//           </button>
//           <button onClick={handleNext}>
//             <ChevronRight />
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function TestimonialsSection({ data }) {
  if (!data) return null;

  const { heading, items = [] } = data;

  if (!items.length) return null;

  const [current, setCurrent] = useState(0);

  const handlePrev = () => {
    setCurrent((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrent((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  const testimonial = items[current];

  // 🔥 Safe image resolver
  const imageUrl =
    typeof testimonial.image === "string"
      ? testimonial.image
      : testimonial.image?.url;

  return (
    <section className="bg-yellow-200 py-16 px-6">
      <div className="max-w-4xl mx-auto text-center">
        {heading && <h2 className="text-4xl font-bold mb-10">{heading}</h2>}

        <div className="bg-white p-8 rounded-2xl shadow-lg">
          {/* ===== Paragraphs ===== */}
          {testimonial?.testimonial?.map((para, index) => (
            <p key={index} className="mb-4 text-gray-700">
              {para}
            </p>
          ))}

          {/* ===== Author ===== */}
          <div className="flex items-center justify-center gap-4 mt-6">
            {imageUrl && (
              <img
                src={imageUrl}
                alt={testimonial.name || "Parent"}
                className="w-16 h-16 rounded-full object-cover"
                loading="lazy"
              />
            )}

            <div>
              <h3 className="font-bold">{testimonial.name}</h3>
              <p className="text-sm text-gray-500">{testimonial.relation}</p>
            </div>
          </div>
        </div>

        {/* ===== Navigation ===== */}
        {items.length > 1 && (
          <div className="flex justify-center gap-6 mt-6">
            <button onClick={handlePrev}>
              <ChevronLeft />
            </button>
            <button onClick={handleNext}>
              <ChevronRight />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

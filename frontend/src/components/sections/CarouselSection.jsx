// import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation, Pagination, Autoplay } from "swiper/modules";
// import { ChevronLeft, ChevronRight } from "lucide-react";

// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";

// export default function CarouselSection({ data }) {
//   const slides = data?.slides || [];

//   if (!slides.length) return null;

//   return (
//     <section className="w-full px-4 bg-[#fff6cc] py-4">
//       <div className="relative w-full">
//         <Swiper
//           modules={[Navigation, Pagination, Autoplay]}
//           slidesPerView={1}
//           loop
//           autoplay={{
//             delay: 4000,
//             disableOnInteraction: false,
//           }}
//           pagination={{ clickable: true }}
//           navigation={{
//             prevEl: ".custom-prev",
//             nextEl: ".custom-next",
//           }}
//           className="w-full"
//         >
//           {slides.map((slide, index) => (
//             <SwiperSlide key={index}>
//               <div
//                 className="
//                   w-full
//                   min-h-[220px]
//                   sm:min-h-[300px]
//                   md:min-h-[420px]
//                   lg:min-h-[520px]
//                   flex items-center justify-center
//                   relative
//                 "
//               >
//                 <img
//                   src={slide.image}
//                   alt={`slide-${index}`}
//                   className="w-full h-full object-contain rounded"
//                   loading="lazy"
//                 />

//                 {(slide.title || slide.subtitle) && (
//                   <div className="absolute bottom-6 left-6 bg-black/50 text-white p-4 rounded">
//                     {slide.title && (
//                       <h3 className="text-lg font-bold">{slide.title}</h3>
//                     )}
//                     {slide.subtitle && (
//                       <p className="text-sm">{slide.subtitle}</p>
//                     )}
//                   </div>
//                 )}
//               </div>
//             </SwiperSlide>
//           ))}
//         </Swiper>

//         {/* LEFT */}
//         <button className="custom-prev absolute left-3 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white text-[#0b3b6f] w-10 h-10 rounded-full flex items-center justify-center shadow-md">
//           <ChevronLeft size={22} />
//         </button>

//         {/* RIGHT */}
//         <button className="custom-next absolute right-3 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white text-[#0b3b6f] w-10 h-10 rounded-full flex items-center justify-center shadow-md">
//           <ChevronRight size={22} />
//         </button>
//       </div>
//     </section>
//   );
// }

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function CarouselSection({ data }) {
  const slides = data?.slides || [];

  if (!slides.length) return null;

  return (
    <section className="w-full px-4 bg-[#fff6cc] py-4">
      <div className="relative w-full">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          slidesPerView={1}
          loop
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          navigation={{
            prevEl: ".custom-prev",
            nextEl: ".custom-next",
          }}
          className="w-full"
        >
          {slides.map((slide, index) => {
            // 🔥 Support both string and object image
            const imageUrl =
              typeof slide.image === "string" ? slide.image : slide.image?.url;

            return (
              <SwiperSlide key={index}>
                <div
                  className="
                    w-full 
                    min-h-[220px] 
                    sm:min-h-[300px] 
                    md:min-h-[420px] 
                    lg:min-h-[520px]
                    flex items-center justify-center
                    relative
                  "
                >
                  {imageUrl && (
                    <img
                      src={imageUrl}
                      alt={`slide-${index}`}
                      className="w-full h-full object-contain rounded"
                      loading="lazy"
                    />
                  )}

                  {(slide.title || slide.subtitle) && (
                    <div className="absolute bottom-6 left-6 bg-black/50 text-white p-4 rounded">
                      {slide.title && (
                        <h3 className="text-lg font-bold">{slide.title}</h3>
                      )}
                      {slide.subtitle && (
                        <p className="text-sm">{slide.subtitle}</p>
                      )}
                    </div>
                  )}
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>

        {/* LEFT */}
        <button className="custom-prev absolute left-3 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white text-[#0b3b6f] w-10 h-10 rounded-full flex items-center justify-center shadow-md">
          <ChevronLeft size={22} />
        </button>

        {/* RIGHT */}
        <button className="custom-next absolute right-3 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white text-[#0b3b6f] w-10 h-10 rounded-full flex items-center justify-center shadow-md">
          <ChevronRight size={22} />
        </button>
      </div>
    </section>
  );
}

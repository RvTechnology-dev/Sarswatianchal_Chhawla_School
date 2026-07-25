import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import img1 from "@/assets/website-banner-5rebulic-day-1-1280x573.jpeg";
import img2 from "@/assets/whatsapp-image-2022-11-01-at-12.11.07-pm-1280x720.jpeg";
import img3 from "@/assets/welcome-home-page-1280x720.jpg";
import img4 from "@/assets/untitled-1-960x540.jpg";
import img5 from "@/assets/untitled-2-960x540.jpg";
import img6 from "@/assets/untitled-3-960x540.jpg";
import img7 from "@/assets/we-rise-by-lifting-other-homepage-2-960x540.jpg";
import img8 from "@/assets/whatsapp-image-2022-10-18-at-8.38.05-pm-960x540.jpg";
import img9 from "@/assets/4th-banner-960x720.jpeg";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { ChevronLeft, ChevronRight } from "lucide-react";

const images = [img1, img2, img3, img4, img5, img6, img7, img8, img9];
export default function ImageCarousel() {
  return (
    <section className="w-full px-4 bg-[#fff6cc] py-4">
      <div className="relative w-full">
        {/* Swiper */}
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          slidesPerView={1}
          loop
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          navigation={{
            prevEl: ".custom-prev",
            nextEl: ".custom-next",
          }}
          className="w-full"
        >
          {images.map((img, index) => (
            <SwiperSlide key={index}>
              <div
                className="
                  w-full 
                  min-h-[220px] 
                  sm:min-h-[300px] 
                  md:min-h-[420px] 
                  lg:min-h-[520px]
                  flex items-center justify-center
                "
              >
                <img
                  src={img}
                  alt={`slide-${index}`}
                  className="w-full h-full object-contain rounded"
                  loading="lazy"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* LEFT ARROW */}
        <button
          className="
            custom-prev
            absolute left-3 top-1/2 -translate-y-1/2
            z-10
            bg-white/90 hover:bg-white
            text-[#0b3b6f]
            w-10 h-10
            rounded-full
            flex items-center justify-center
            shadow-md
            transition
          "
        >
          <ChevronLeft size={22} />
        </button>

        {/* RIGHT ARROW */}
        <button
          className="
            custom-next
            absolute right-3 top-1/2 -translate-y-1/2
            z-10
            bg-white/90 hover:bg-white
            text-[#0b3b6f]
            w-10 h-10
            rounded-full
            flex items-center justify-center
            shadow-md
            transition
          "
        >
          <ChevronRight size={22} />
        </button>
      </div>
    </section>
  );
}

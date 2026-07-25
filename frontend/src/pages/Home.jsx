// import AboutWithVideo from "@/components/AboutWithVideo";
// import Activities from "@/components/Activities";
// import ContactPageSection from "@/components/ContactPageSection";
// import Hero from "@/components/Hero";
// import ImageCarousel from "@/components/ImageCarousel";
// import ParentsTestimonials from "@/components/Parentstestimonials";
// import WinterCarnivalGallery from "@/components/WinterCarnivalGallery";

// export default function Home() {
//   return (
//     <>
//       <Hero />
{
  /* <ImageCarousel /> */
}
{
  /* <AboutWithVideo />; */
}
{
  /* <WinterCarnivalGallery />; */
}

/* <Activities />; */

// <ParentsTestimonials />
// <ContactPageSection />
//     </>
//   );
// }

// import { useGetPageBySlugQuery } from "@/features/page/pageApi";
// import Hero from "@/components/Hero";
// import ImageCarousel from "@/components/ImageCarousel";
// import AboutWithVideo from "@/components/AboutWithVideo";
// import WinterCarnivalGallery from "@/components/WinterCarnivalGallery";
// import Activities from "@/components/Activities";
// import ParentsTestimonials from "@/components/Parentstestimonials";
// import ContactPageSection from "@/components/ContactPageSection";
// import CarouselSection from "@/components/sections/CarouselSection";
// import VideoSection from "@/components/sections/VideoSection";
// import GallerySection from "@/components/sections/GallerySection";

// export default function Home() {
//   const { data, isLoading } = useGetPageBySlugQuery("home");

//   if (isLoading) return <div>Loading...</div>;

//   return (
//     <>
//       {data?.sections.map((section) => {
//         switch (section.type) {
//           case "HERO":
//             return <Hero key={section.id} {...section.content} />;

//           case "CAROUSEL":
//             return <CarouselSection key={section.id} data={section.content} />;
//           case "VIDEO":
//             return <VideoSection key={section.id} data={section.content} />;

//           case "GALLERY":
//             return <GallerySection key={section.id} data={section.content} />;

//           default:
//             return null;
//         }
//       })}
//     </>
//   );
// }

import { useGetPageBySlugQuery } from "@/features/page/pageApi";
import SectionRenderer from "@/components/sections/SectionRenderer";

export default function Home() {
  const { data, isLoading } = useGetPageBySlugQuery("home");

  if (isLoading) return <div>Loading...</div>;

  return (
    <>
      {data?.sections.map((section) => (
        <SectionRenderer key={section.id} section={section} />
      ))}
    </>
  );
}

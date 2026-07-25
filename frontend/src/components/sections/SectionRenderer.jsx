import Hero from "@/components/Hero";
import CarouselSection from "./CarouselSection";
import VideoSection from "./VideoSection";
import GallerySection from "./GallerySection";
import ActivitiesSection from "./ActivitiesSection";
import TestimonialsSection from "./TestimonialsSection";
import ContactSection from "./ContactSection";
import PrincipalMessage from "./PrincipalMessage";
import TextSection from "./TextSection";
import CustomLayout from "./custom/CustomLayout";
import AdmissionLayout from "./custom/AdmissionLayout";
import DownloadCenterLayout from "./custom/DownloadCenterLayout";
import VideoGallerySection from "./VideoGallerySection";

/* ---------- SAFE CUSTOM RENDER ---------- */
const renderCustom = (content) => {
  if (!content) return null;

  switch (content.layout) {
    case "ADMISSION":
      return <AdmissionLayout content={content} />;
    case "DOWNLOAD_CENTER":
      return <DownloadCenterLayout content={content} />;

    default:
      return <CustomLayout content={content} />;
  }
};

export default function SectionRenderer({ section }) {
  switch (section.type) {
    case "HERO":
      return <Hero {...section.content} />;

    case "CAROUSEL":
      return <CarouselSection data={section.content} />;

    case "VIDEO":
      return <VideoSection data={section.content} />;

    case "VIDEO_GALLERY":
      return <VideoGallerySection data={section.content} />;

    case "GALLERY":
      return <GallerySection data={section.content} />;

    case "ACTIVITIES":
      return <ActivitiesSection data={section.content} />;

    case "TESTIMONIAL":
      return <TestimonialsSection key={section.id} data={section.content} />;

    case "CONTACT":
      return <ContactSection key={section.id} data={section.content} />;

    case "PRINCIPAL_MESSAGE":
      return <PrincipalMessage key={section.id} content={section.content} />;

    case "TEXT":
      return <TextSection key={section.id} content={section.content} />;

    case "CUSTOM":
      return <div key={section.id}>{renderCustom(section.content)}</div>;

    default:
      return null;
  }
}

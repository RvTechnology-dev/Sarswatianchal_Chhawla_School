import HeroEditor from "./HeroEditor";
import CarouselEditor from "./CarouselEditor";
import VideoEditor from "./VideoEditor";
import GalleryEditor from "./GalleryEditor";
import ActivitiesEditor from "./ActivitiesEditor";
import TestimonialsEditor from "./TestimonialsEditor";
import ContactEditor from "./ContactEditor";
import PrincipalMessageEditor from "./PrincipalMessageEditor";
import TextEditor from "./TextEditor";
import CustomEditor from "../sections/custom/editorsection/CustomEditor";
import VideoGalleryEditor from "./VideoGalleryEditor";

export default function SectionEditor({ section, onClose, onSave }) {
  if (section.type === "HERO") {
    return <HeroEditor section={section} onClose={onClose} onSave={onSave} />;
  }

  if (section.type === "CAROUSEL") {
    return (
      <CarouselEditor section={section} onClose={onClose} onSave={onSave} />
    );
  }
  if (section.type === "VIDEO") {
    return <VideoEditor section={section} onClose={onClose} onSave={onSave} />;
  }
  if (section.type === "VIDEO_GALLERY") {
    return (
      <VideoGalleryEditor section={section} onClose={onClose} onSave={onSave} />
    );
  }
  if (section.type === "GALLERY") {
    return (
      <GalleryEditor section={section} onClose={onClose} onSave={onSave} />
    );
  }
  if (section.type === "ACTIVITIES") {
    return (
      <ActivitiesEditor section={section} onClose={onClose} onSave={onSave} />
    );
  }
  if (section.type === "TESTIMONIAL") {
    return (
      <TestimonialsEditor section={section} onClose={onClose} onSave={onSave} />
    );
  }
  if (section.type === "CONTACT") {
    return (
      <ContactEditor section={section} onClose={onClose} onSave={onSave} />
    );
  }
  if (section.type === "PRINCIPAL_MESSAGE") {
    return (
      <PrincipalMessageEditor
        section={section}
        onClose={onClose}
        onSave={onSave}
      />
    );
  }
  if (section.type === "TEXT") {
    return <TextEditor section={section} onClose={onClose} onSave={onSave} />;
  }
  if (section.type === "CUSTOM") {
    return <CustomEditor section={section} onClose={onClose} onSave={onSave} />;
  }

  return null;
}

import DefaultLayout from "@/components/frontend/customLayouts/DefaultLayout";
import DownloadCenterLayout from "@/components/frontend/customLayouts/DownloadCenterLayout";
import FeatureGridLayout from "@/components/frontend/customLayouts/FeatureGridLayout";
import ImageContentLayout from "@/components/frontend/customLayouts/ImageContentLayout";
import ImageDownloadLayout from "@/components/frontend/customLayouts/ImageDownloadLayout";
import SectionHeaderLayout from "@/components/frontend/customLayouts/SectionHeaderLayout";

export default function CustomLayout({ content }) {
  if (!content) return null;

  switch (content.layout) {
    case "IMAGE_DOWNLOAD":
      return <ImageDownloadLayout content={content} />;
    case "FEATURE_GRID":
      return <FeatureGridLayout content={content} />;

    case "SECTION_HEADER":
      return <SectionHeaderLayout content={content} />;

    case "IMAGE_CONTENT":
      return <ImageContentLayout content={content} />;

    case "DOWNLOAD_CENTER":
      return <DownloadCenterLayout content={content} />;

    default:
      return <DefaultLayout content={content} />;
  }
}

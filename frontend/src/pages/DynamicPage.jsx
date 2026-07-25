import { useParams } from "react-router-dom";
import { useGetPageBySlugQuery } from "@/features/page/pageApi";
import SectionRenderer from "@/components/sections/SectionRenderer";

export default function DynamicPage() {
  const { slug } = useParams();

  // If no slug → homepage
  const finalSlug = slug || "home";

  const { data, isLoading } = useGetPageBySlugQuery(finalSlug);

  if (isLoading) return <p>Loading...</p>;

  if (!data) return <p>Page not found</p>;

  return (
    <>
      {data.sections?.map((section) => (
        <SectionRenderer key={section.id} section={section} />
      ))}
    </>
  );
}

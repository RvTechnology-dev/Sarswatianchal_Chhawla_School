function ImageBlock({ imageUrl }) {
  return (
    <div className="min-h-[450px] lg:min-h-[550px]">
      {imageUrl ? (
        <img src={imageUrl} alt="" className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full bg-gray-200 flex items-center justify-center">
          No Image
        </div>
      )}
    </div>
  );
}

function ContentBlock({ content }) {
  return (
    <div
      className="
        p-8
        md:p-12
        flex
        flex-col
        justify-center
      "
      style={{
        backgroundColor: content.cardBg || "#f8b4b4",
      }}
    >
      <h2
        className="
          text-4xl
          md:text-5xl
          font-bold
          mb-8
        "
        style={{
          color: content.titleColor || "#111827",
        }}
      >
        {content.title}
      </h2>

      <div
        className="
          text-lg
          md:text-xl
          leading-relaxed
          space-y-5
        "
      >
        {content.description?.split("\n").map((line, index) => (
          <p key={index}>{line}</p>
        ))}
      </div>
    </div>
  );
}

export default function ImageContentLayout({ content }) {
  const imageUrl =
    typeof content.image === "string" ? content.image : content.image?.url;

  return (
    <section
      className="py-20"
      style={{
        backgroundColor: content.sectionBg || "#dbeafe",
      }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div
          className="
            grid
            grid-cols-1
            lg:grid-cols-2
            overflow-hidden
            rounded-xl
            shadow-xl
          "
        >
          {content.imagePosition === "right" ? (
            <>
              <ContentBlock content={content} />
              <ImageBlock imageUrl={imageUrl} />
            </>
          ) : (
            <>
              <ImageBlock imageUrl={imageUrl} />
              <ContentBlock content={content} />
            </>
          )}
        </div>
      </div>
    </section>
  );
}

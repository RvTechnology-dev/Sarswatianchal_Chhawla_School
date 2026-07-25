export default function ImageDownloadLayout({ content }) {
  if (!content) return null;

  const {
    downloadImage,

    imagePosition = "left",

    downloadBgColor = "#f5f5f5",

    downloadLinks = [],
  } = content;

  const primaryLink = downloadLinks?.[0]?.url;

  const imageBlock = (
    <div>
      {downloadImage?.url &&
        (primaryLink ? (
          <a href={primaryLink} target="_blank" rel="noopener noreferrer">
            <img
              src={downloadImage.url}
              alt="Download Section"
              className="
              w-full
              rounded-xl
              object-cover
              cursor-pointer
              transition-all
              duration-300
              hover:scale-[1.02]
            "
            />
          </a>
        ) : (
          <img
            src={downloadImage.url}
            alt="Download Section"
            className="
            w-full
            rounded-xl
            object-cover
          "
          />
        ))}
    </div>
  );
  const linksBlock = (
    <div className="flex flex-col gap-4">
      {downloadLinks.map((item, index) => (
        <a
          key={index}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="
              flex
              items-center
              justify-between
              border
              rounded-lg
              px-5
              py-4
              bg-white
              shadow-sm
              hover:shadow-md
              transition
            "
        >
          <span className="font-medium">{item.label}</span>

          <span>↓</span>
        </a>
      ))}
    </div>
  );

  return (
    <section
      className="py-16"
      style={{
        backgroundColor: downloadBgColor,
      }}
    >
      <div
        className="
          max-w-7xl
          mx-auto
          px-4
        "
      >
        <div
          className={`
            grid
            grid-cols-1
            lg:grid-cols-2
            gap-10
            items-center
          `}
        >
          {imagePosition === "left" ? (
            <>
              {imageBlock}
              {linksBlock}
            </>
          ) : (
            <>
              {linksBlock}
              {imageBlock}
            </>
          )}
        </div>
      </div>
    </section>
  );
}

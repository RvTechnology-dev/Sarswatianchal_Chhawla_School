export default function FeatureGridLayout({ content }) {
  const {
    title,
    featureLayout = "IMAGE_TOP",
    featureItems = [],
    featureCardBg = "#ffffff",
    featureTitleColor = "#111827",
    featureTextColor = "#4b5563",
    featureBackgroundImage = null,
    featureBackgroundColor = "#ffffff",
    featureSectionTitle = "",
    featureSectionSubtitle = "",
    featureSectionTitleColor = "#111827",
    featureSectionSubtitleColor = "#6b7280",
    featureCardRadius = 16,
    featureCardHover = true,
    featureColumns = 4,
    featureCardWidth = "normal",
    titleSize = "5xl",
    contentSize = "base",
  } = content;
  const gridMap = {
    1: "grid-cols-1",

    2: `
      grid-cols-1
      md:grid-cols-2
     `,

    3: `
      grid-cols-1
      md:grid-cols-2
      lg:grid-cols-3
     `,

    4: `
      grid-cols-1
      md:grid-cols-2
      lg:grid-cols-4
     `,
  };
  // const widthMap = {
  //   small: "max-w-sm",

  //   normal: "max-w-md",

  //   large: "max-w-none",
  // };
  const cardSizeMap = {
    small: {
      minHeight: "240px",
      padding: "20px",
    },

    normal: {
      minHeight: "320px",
      padding: "28px",
    },

    large: {
      minHeight: "400px",
      padding: "36px",
    },
  };
  const titleSizeMap = {
    "3xl": "text-3xl",
    "5xl": "text-5xl",
    "6xl": "text-6xl",
    "7xl": "text-7xl",
  };

  const contentSizeMap = {
    base: "text-base",
    lg: "text-lg",
    xl: "text-xl",
    "2xl": "text-2xl",
  };
  const isIconCard = featureLayout === "ICON_CARD";

  const isImageTop = featureLayout === "IMAGE_TOP";

  const isTextBlock = featureLayout === "TEXT_BLOCK";
  return (
    // <section
    //   className="
    //     py-20
    //     bg-fixed
    //     bg-cover
    //     bg-center
    //   "
    //   style={{
    //     backgroundImage: content.featureBackgroundImage?.url
    //       ? `url(${content.featureBackgroundImage.url})`
    //       : "none",
    //   }}
    // >
    <section
      className="py-20 bg-cover bg-center  "
      style={{
        backgroundColor: featureBackgroundColor,

        backgroundImage: featureBackgroundImage?.url
          ? `url(${featureBackgroundImage.url})`
          : undefined,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-14">
          {(featureSectionTitle || title) && (
            <h2
              className={`
    font-bold
    mb-4
    ${titleSizeMap[titleSize]}
  `}
              style={{
                color: featureSectionTitleColor,
              }}
            >
              {featureSectionTitle || title}
            </h2>
          )}

          {featureSectionSubtitle && (
            <p
              className="
      max-w-3xl
      mx-auto
      text-lg
      leading-relaxed
    "
              style={{
                color: featureSectionSubtitleColor,
              }}
            >
              {featureSectionSubtitle}
            </p>
          )}
        </div>

        <div
          className={`
    grid
    gap-8
    ${gridMap[featureColumns]}
  `}
        >
          {content.featureItems?.map((item, index) => (
            <div
              key={index}
              className={`
    shadow-lg
    mx-auto
    w-full

    transition-all
    duration-300

    ${featureCardHover ? "hover:-translate-y-2 hover:shadow-2xl" : ""}
  `}
              style={{
                background: featureCardBg,

                borderRadius: `${featureCardRadius}px`,

                minHeight: cardSizeMap[featureCardWidth]?.minHeight,

                padding: cardSizeMap[featureCardWidth]?.padding,
              }}
            >
              {/* {item.image?.url && (
                <img
                  src={item.image.url}
                  alt={item.title}
                  className="
      w-24
      h-24
      object-cover
      rounded-full
      mx-auto
      mb-4
      border
    "
                />
              )} */}
              {!isTextBlock && item.image?.url && (
                <img
                  src={item.image.url}
                  alt={item.title}
                  className={
                    isIconCard
                      ? `
             ${
               featureCardWidth === "large"
                 ? `
      w-36
      h-36
    `
                 : featureCardWidth === "normal"
                   ? `
      w-28
      h-28
    `
                   : `
      w-20
      h-20
    `
             }
              rounded-full
              object-cover
              mx-auto
              mb-4
            `
                      : `
              w-full
              h-56
              object-cover
              rounded-lg
              mb-4
            `
                  }
                />
              )}
              {item.url ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
      text-xl
      font-bold
      underline
      block
      text-center
      mb-3
    "
                  style={{
                    color: featureTitleColor,
                  }}
                >
                  {item.title}
                </a>
              ) : (
                <h3
                  className="
      text-xl
      font-bold
      mb-3
      text-center
    "
                  style={{
                    color: featureTitleColor,
                  }}
                >
                  {item.title}
                </h3>
              )}

              <div
                className={`
    prose
    max-w-none
    ${contentSizeMap[contentSize]}
  `}
                style={{
                  color: featureTextColor,
                }}
                dangerouslySetInnerHTML={{
                  __html: item.description,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

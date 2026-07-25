export default function DefaultLayout({ content }) {
  const contentSizeClass = {
    base: "text-base",
    lg: "text-lg",
    xl: "text-xl",
    "2xl": "text-2xl",
  };
  const widthClasses = {
    "4xl": "max-w-4xl",
    "6xl": "max-w-6xl",
    "7xl": "max-w-7xl",
  };

  return (
    <section
      className="py-20"
      style={{
        backgroundColor: content.backgroundColor || "#f3e3a2",
      }}
    >
      <div
        className={`
    ${widthClasses[content.contentWidth] || "max-w-6xl"}
    mx-auto
    px-6
  `}
      >
        {content.title && (
          <h2
            className={`
              ${
                content.titleSize === "3xl"
                  ? "text-3xl"
                  : content.titleSize === "6xl"
                    ? "text-6xl"
                    : content.titleSize === "7xl"
                      ? "text-7xl"
                      : "text-5xl"
              }
              font-bold
              mb-10
              ${
                content.titleAlign === "center"
                  ? "text-center"
                  : content.titleAlign === "right"
                    ? "text-right"
                    : "text-left"
              }
            `}
            style={{
              color: content.titleColor || "#111827",
            }}
          >
            {content.title}
          </h2>
        )}

        {content.html && (
          <div
            className={`
              ql-editor
              max-w-none
              ${contentSizeClass[content.contentSize] || "text-base"}
              ${
                content.contentAlign === "center"
                  ? "text-center"
                  : content.contentAlign === "right"
                    ? "text-right"
                    : "text-left"
              }
            `}
            dangerouslySetInnerHTML={{
              __html: content.html,
            }}
          />
        )}
      </div>
    </section>
  );
}

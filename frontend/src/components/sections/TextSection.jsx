export default function TextSection({ content }) {
  if (!content) return null;

  // const {
  //   title,
  //   description,
  //   backgroundColor = "#e79c9c",
  //   textColor = "#1f2937",
  // } = content;
  const {
    title,

    description,

    backgroundColor = "#ffffff",

    titleColor = "#e53935",

    textColor = "#1f2937",

    titleAlign = "left",

    contentAlign = "left",

    titleSize = "5xl",

    contentSize = "xl",

    containerWidth = "6xl",

    sectionPadding = "20",
  } = content;
  const titleSizeClasses = {
    "3xl": "text-3xl",

    "5xl": "text-5xl",

    "7xl": "text-7xl",
  };

  const contentSizeClasses = {
    base: "text-base",

    xl: "text-xl",

    "2xl": "text-2xl",
  };

  const widthClasses = {
    "4xl": "max-w-4xl",

    "6xl": "max-w-6xl",

    "7xl": "max-w-7xl",
  };

  const paddingClasses = {
    10: "py-10",

    20: "py-20",

    32: "py-32",
  };
  return (
    // <section className="w-full py-20" style={{ backgroundColor }}>
    <section
      className={`
w-full
${paddingClasses[sectionPadding]}
`}
      style={{
        backgroundColor,
      }}
    >
      {/* <div className="max-w-6xl mx-auto px-6"> */}
      <div
        className={`

${widthClasses[containerWidth]}

mx-auto

px-6

`}
      >
        {/* TITLE */}
        {title && (
          // <h2
          //   className="text-4xl md:text-5xl font-bold mb-10"
          //   style={{ color: "#e53935" }}
          // >
          //   {title}
          // </h2>
          <h2
            className={`

${titleSizeClasses[titleSize]}

font-bold

mb-10


${
  titleAlign === "center"
    ? "text-center"
    : titleAlign === "right"
      ? "text-right"
      : "text-left"
}

`}
            style={{
              color: titleColor || "#e53935",
            }}
          >
            {title}
          </h2>
        )}

        {/* DESCRIPTION */}
        {description && (
          <div
            className={`

${contentSizeClasses[contentSize]}

leading-relaxed

space-y-6


${
  contentAlign === "center"
    ? "text-center"
    : contentAlign === "right"
      ? "text-right"
      : "text-left"
}

`}
            style={{
              color: textColor,
            }}
            dangerouslySetInnerHTML={{
              __html: description.replace(/\n/g, "<br />"),
            }}
          />
        )}
      </div>
    </section>
  );
}

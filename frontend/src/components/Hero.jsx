export default function Hero({
  title,
  subtitle,
  buttonText,
  buttonLink,
  backgroundImage,
  layout = "full",
}) {
  // 🔥 Support both old string and new object structure
  const imageUrl =
    typeof backgroundImage === "string"
      ? backgroundImage
      : backgroundImage?.url;
  return (
    <section className="w-full bg-[#fff6cc]">
      {/* <div
        className="
          w-full 
          min-h-[220px] 
          sm:min-h-[300px] 
          md:min-h-[420px] 
          lg:min-h-[520px]
          flex items-center justify-center
          relative
        "
      > */}
      <div
        className={`

mx-auto

${
  layout === "center"
    ? `
max-w-4xl
my-10
rounded-xl
overflow-hidden
shadow-xl
`
    : layout === "boxed"
      ? `
max-w-6xl
rounded-xl
overflow-hidden
`
      : `
w-full
`
}


min-h-[220px]

sm:min-h-[300px]

md:min-h-[420px]

lg:min-h-[520px]


flex

items-center

justify-center

relative

`}
      >
        {imageUrl && (
          // <img
          //   src={imageUrl}
          //   alt={title || "Hero"}
          //   className="w-full h-full object-contain"
          // />
          <img
            src={imageUrl}
            alt={title}
            className={`

w-full

h-full


${
  layout === "center"
    ? `
object-contain
`
    : `
object-cover
`
}


`}
          />
        )}

        {(title || subtitle) && (
          <div className="absolute text-center">
            {title && (
              <h1 className="text-3xl md:text-5xl font-bold text-white">
                {title}
              </h1>
            )}

            {subtitle && <p className="mt-4 text-lg text-white">{subtitle}</p>}

            {buttonText && (
              <a
                href={buttonLink}
                className="mt-6 inline-block bg-teal-600 text-white px-6 py-3 rounded"
              >
                {buttonText}
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

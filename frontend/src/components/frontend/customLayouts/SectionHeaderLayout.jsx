export default function SectionHeaderLayout({ content }) {
  return (
    <section
      style={{
        backgroundColor: content.headerBgColor,

        paddingTop: content.headerPaddingTop || 60,

        paddingBottom: content.headerPaddingBottom || 60,
      }}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center">
          <h2
            className="
              text-4xl
              md:text-5xl
              font-bold
              mb-4
            "
            style={{
              color: content.headerTitleColor,
            }}
          >
            {content.headerTitle}
          </h2>

          <p
            className="
              text-xl
              font-semibold
            "
            style={{
              color: content.headerSubtitleColor,
            }}
          >
            {content.headerSubtitle}
          </p>
        </div>
      </div>
    </section>
  );
}

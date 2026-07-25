// import { useMemo } from "react";

// export default function VideoGallerySection({ data }) {
//   if (!data) return null;

//   const { heading, videos = [] } = data;

//   const getEmbed = (url) => {
//     const match = url.match(
//       /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([^&?/]+)/,
//     );

//     return match ? `https://www.youtube.com/embed/${match[1]}` : "";
//   };

//   return (
//     <section className="py-16">
//       <div className="max-w-7xl mx-auto px-6">
//         <h2 className="text-4xl font-bold mb-10">{heading}</h2>

//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {videos.map((video, i) => (
//             <iframe
//               key={i}
//               src={getEmbed(video.url)}
//               className="
//               w-full
//               aspect-video
//               rounded-lg
//               shadow
//               "
//               allowFullScreen
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

export default function VideoGallerySection({ data }) {
  if (!data) return null;

  const { heading, videos = [] } = data;

  const getEmbed = (url) => {
    const match = url.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([^&?/]+)/,
    );

    return match ? `https://www.youtube.com/embed/${match[1]}` : "";
  };

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}

        {heading && (
          <h2
            className="
            text-4xl
            md:text-5xl
            font-bold
            text-center
            mb-14
            text-gray-900
          "
          >
            {heading}
          </h2>
        )}

        {/* Videos Grid */}

        <div
          className="
          grid
          grid-cols-1
          md:grid-cols-2
          gap-10
        "
        >
          {videos.map((video, index) => (
            <div
              key={index}
              className="
                bg-white
                rounded-2xl
                overflow-hidden
                shadow-lg
                hover:shadow-2xl
                transition
                duration-300
              "
            >
              {/* Video */}

              <iframe
                src={getEmbed(video.url)}
                className="
                  w-full
                  aspect-video
                "
                allowFullScreen
                title={video.title || `video-${index}`}
              />

              {/* Video Title */}

              <div className="p-5">
                <h3
                  className="
                  text-lg
                  md:text-xl
                  font-semibold
                  text-center
                  text-gray-800
                "
                >
                  {video.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

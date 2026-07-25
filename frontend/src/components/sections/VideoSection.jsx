// export default function VideoSection({ data }) {
//   if (!data) return null;

//   const { heading, content, content2, youtubeUrl } = data;

//   const getEmbedUrl = (url) => {
//     if (!url) return "";

//     // Extract video ID safely
//     const videoIdMatch =
//       url.match(/v=([^&]+)/) || url.match(/youtu\.be\/([^?]+)/);

//     const videoId = videoIdMatch?.[1];

//     if (!videoId) return "";

//     return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&playsinline=1&rel=0`;
//   };

//   return (
//     <section className="w-full bg-[#cfe0ff] py-14">
//       <div className="w-full px-6 lg:px-16">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//           {/* LEFT CONTENT */}
//           <div>
//             {heading && (
//               <h2 className="text-3xl font-bold text-red-600 mb-5">
//                 {heading}
//               </h2>
//             )}

//             {content && (
//               <p className="text-[#0b3b6f] leading-relaxed text-lg mb-4">
//                 {content}
//               </p>
//             )}

//             {content2 && (
//               <p className="text-[#0b3b6f] leading-relaxed text-lg">
//                 {content2}
//               </p>
//             )}
//           </div>

//           {/* RIGHT VIDEO */}

//           {youtubeUrl && (
//             <div className="w-full group">
//               <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-2xl bg-black transition-transform duration-500 group-hover:scale-[1.02]">
//                 {/* Overlay effect */}
//                 <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition duration-500 z-10 pointer-events-none"></div>

//                 <iframe
//                   className="absolute inset-0 w-full h-full"
//                   src={getEmbedUrl(youtubeUrl)}
//                   title="School Video"
//                   frameBorder="0"
//                   allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                   allowFullScreen
//                 />
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </section>
//   );
// }

// import { useMemo } from "react";

// export default function VideoSection({ data }) {
//   if (!data) return null;

//   const { heading, content, content2, youtubeUrl } = data;

//   /* ================= SAFE YOUTUBE EMBED ================= */
//   const embedUrl = useMemo(() => {
//     if (!youtubeUrl) return null;

//     const regExp =
//       /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([^&?/]+)/;

//     const match = youtubeUrl.match(regExp);

//     if (!match) return null;

//     const videoId = match[1];

//     return `https://www.youtube.com/embed/${videoId}?rel=0&playsinline=1`;
//   }, [youtubeUrl]);

//   return (
//     <section className="w-full bg-[#cfe0ff] py-14">
//       <div className="w-full px-6 lg:px-16">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//           {/* ===== LEFT CONTENT ===== */}
//           <div>
//             {heading && (
//               <h2 className="text-3xl font-bold text-red-600 mb-5">
//                 {heading}
//               </h2>
//             )}

//             {content && (
//               <p className="text-[#0b3b6f] leading-relaxed text-lg mb-4">
//                 {content}
//               </p>
//             )}

//             {content2 && (
//               <p className="text-[#0b3b6f] leading-relaxed text-lg">
//                 {content2}
//               </p>
//             )}
//           </div>

//           {/* ===== RIGHT VIDEO ===== */}
//           {embedUrl && (
//             <div className="w-full group">
//               <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-2xl bg-black transition-transform duration-500 group-hover:scale-[1.02]">
//                 {/* Soft hover overlay */}
//                 <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition duration-500 z-10 pointer-events-none"></div>

//                 <iframe
//                   className="absolute inset-0 w-full h-full"
//                   src={embedUrl}
//                   title={heading || "School Video"}
//                   loading="lazy"
//                   allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                   allowFullScreen
//                 />
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </section>
//   );
// }

import { useMemo, useRef, useState, useEffect } from "react";

export default function VideoSection({ data }) {
  if (!data) return null;

  const {
    heading,
    content,
    content2,
    youtubeUrl,

    sectionBg = "#cfe0ff",

    backgroundImage,

    headingColor = "#dc2626",

    headingSize = "3xl",

    headingAlign = "left",

    contentColor = "#0b3b6f",

    contentPosition = "left",
  } = data;

  /* ================= IN VIEW DETECTION ================= */
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.5 },
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  /* ================= SAFE YOUTUBE EMBED ================= */
  const embedUrl = useMemo(() => {
    if (!youtubeUrl) return null;

    const regExp =
      /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([^&?/]+)/;

    const match = youtubeUrl.match(regExp);

    if (!match) return null;

    const videoId = match[1];

    // ✅ autoplay + mute + loop added
    return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&rel=0&playsinline=1`;
  }, [youtubeUrl]);

  return (
    <section
      ref={sectionRef}
      className="w-full py-14"
      style={{
        backgroundColor: sectionBg,

        backgroundImage: backgroundImage?.url
          ? `url(${backgroundImage.url})`
          : "none",

        backgroundSize: "cover",

        backgroundPosition: "center",
      }}
    >
      <div className="w-full px-6 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* ===== LEFT CONTENT ===== */}
          <div>
            {heading && (
              <h2
                className={`
font-bold
mb-5

${
  headingSize === "2xl"
    ? "text-2xl"
    : headingSize === "4xl"
      ? "text-4xl"
      : headingSize === "5xl"
        ? "text-5xl"
        : headingSize === "6xl"
          ? "text-6xl"
          : "text-3xl"
}

${
  headingAlign === "center"
    ? "text-center"
    : headingAlign === "right"
      ? "text-right"
      : "text-left"
}
`}
                style={{
                  color: headingColor,
                }}
              >
                {heading}
              </h2>
            )}

            {content && (
              <p
                className="bg-white/50 leading-relaxed text-lg font-semibold mb-4"
                style={{
                  color: contentColor,
                }}
              >
                {content}
              </p>
            )}

            {content2 && (
              <p
                className="bg-white/50 leading-relaxed font-semibold text-lg"
                style={{
                  color: contentColor,
                }}
              >
                {content2}
              </p>
            )}
          </div>

          {/* ===== RIGHT VIDEO ===== */}
          {embedUrl && (
            <div className="w-full group">
              <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-2xl bg-black transition-transform duration-500 group-hover:scale-[1.02]">
                {/* Soft hover overlay */}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition duration-500 z-10 pointer-events-none"></div>

                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={isVisible ? embedUrl : ""}
                  title={heading || "School Video"}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

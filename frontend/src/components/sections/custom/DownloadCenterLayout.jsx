// export default function DownloadCenterLayout({ content }) {
//   if (!content) return null;

//   const {
//     title,
//     backgroundColor = "#2e97c5",
//     textColor = "#ffffff",
//     groups = [],
//   } = content;

//   return (
//     <section className="py-32 text-center" style={{ backgroundColor }}>
//       <div className="max-w-4xl mx-auto px-6">
//         {/* MAIN TITLE */}
//         {title && (
//           <h2 className="text-5xl font-bold mb-20" style={{ color: textColor }}>
//             {title}
//           </h2>
//         )}

//         {/* GROUPS */}
//         {groups.map((group, index) => (
//           <div key={index} className="mb-24">
//             {/* GROUP HEADING */}
//             {group.heading && (
//               <h3
//                 className="text-2xl font-semibold mb-10"
//                 style={{ color: textColor }}
//               >
//                 {group.heading}
//               </h3>
//             )}

//             {/* DOWNLOAD ITEMS */}
//             <div className="flex flex-col items-center gap-4">
//               {group.items?.map((item, i) => (
//                 <a
//                   key={i}
//                   href={item.url}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="text-lg transition hover:underline"
//                   style={{ color: textColor }}
//                 >
//                   {item.label}
//                 </a>
//               ))}
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

export default function DownloadCenterLayout({ content }) {
  if (!content) return null;

  const {
    title,
    backgroundColor = "#2e97c5",
    textColor = "#ffffff",
    groups = [],
  } = content;

  const isPdf = (url) => url?.toLowerCase().includes(".pdf");

  return (
    <section className="py-32 text-center" style={{ backgroundColor }}>
      <div className="max-w-4xl mx-auto px-6">
        {/* MAIN TITLE */}
        {title && (
          <h2 className="text-5xl font-bold mb-20" style={{ color: textColor }}>
            {title}
          </h2>
        )}

        {/* GROUPS */}
        {groups.map((group, index) => (
          <div key={index} className="mb-24">
            {/* GROUP HEADING */}
            {group.heading && (
              <h3
                className="text-2xl font-semibold mb-10"
                style={{ color: textColor }}
              >
                {group.heading}
              </h3>
            )}

            {/* DOWNLOAD ITEMS */}
            <div className="flex flex-col items-center gap-6">
              {group.items?.map((item, i) => {
                const downloadAttr =
                  isPdf(item.url) && !item.url.startsWith("http")
                    ? { download: "" }
                    : isPdf(item.url)
                      ? { download: "" }
                      : {};

                if (item.displayType === "BUTTON") {
                  return (
                    <a
                      key={i}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      {...downloadAttr}
                      className="inline-block px-8 py-3 rounded-lg font-semibold shadow-md transition hover:opacity-90"
                      style={{
                        backgroundColor: "#ffffff",
                        color: backgroundColor,
                      }}
                    >
                      {item.label}
                    </a>
                  );
                }

                // Default LINK
                return (
                  <a
                    key={i}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    {...downloadAttr}
                    className="text-lg transition hover:underline"
                    style={{ color: textColor }}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// import { useNavigate } from "react-router-dom";
// import { motion } from "framer-motion";

// export default function ActivitiesSection({ data }) {
//   const navigate = useNavigate();

//   if (!data) return null;

//   const { heading, items = [] } = data;

//   return (
//     <section className="py-16 bg-gradient-to-br from-pink-100 via-rose-100 to-red-100">
//       <div className="max-w-7xl mx-auto px-6">
//         {/* Heading */}
//         {heading && (
//           <div className="text-center mb-16">
//             <h2 className="text-5xl font-bold text-blue-900 mb-4">{heading}</h2>
//             <div className="h-1.5 w-32 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mx-auto rounded-full" />
//           </div>
//         )}

//         {/* Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
//           {items.map((item, index) => (
//             <motion.div
//               key={index}
//               whileHover={{ y: -10 }}
//               onClick={() => navigate(`/activities/${item.slug}`)}
//               className="cursor-pointer bg-white rounded-3xl shadow-xl overflow-hidden"
//             >
//               <div className="relative h-64 overflow-hidden">
//                 <img
//                   src={item.image}
//                   alt={item.title}
//                   className="w-full h-full object-cover hover:scale-110 transition duration-700"
//                 />
//               </div>

//               <div className="py-5 px-6 bg-gray-100">
//                 <h3 className="text-xl font-bold text-center text-blue-900">
//                   {item.title}
//                 </h3>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// import { useNavigate } from "react-router-dom";
// import { motion } from "framer-motion";

// export default function ActivitiesSection({ data }) {
//   const navigate = useNavigate();

//   if (!data) return null;

//   const {
//     heading,
//     items = [],
//     layoutStyle = "card",

//     cardBackground = true,

//     cardBgColor = "#ffffff",
//   } = data;

//   return (
//     <section className="py-16 bg-gradient-to-br from-pink-100 via-rose-100 to-red-100">
//       <div className="max-w-7xl mx-auto px-6">
//         {/* ===== Heading ===== */}
//         {heading && (
//           <div className="text-center mb-16">
//             <h2 className="text-5xl font-bold text-blue-900 mb-4">{heading}</h2>
//             <div className="h-1.5 w-32 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mx-auto rounded-full" />
//           </div>
//         )}

//         {/* ===== Grid ===== */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
//           {items.map((item, index) => {
//             // 🔥 Support both old string & new object format
//             const imageUrl =
//               typeof item.image === "string" ? item.image : item.image?.url;

//             return (
//               <motion.div
//                 key={index}
//                 whileHover={{ y: -10 }}
//                 onClick={() =>
//                   item.slug && navigate(`/activities/${item.slug}`)
//                 }
//                 className="cursor-pointer bg-white rounded-3xl shadow-xl overflow-hidden"
//               >
//                 {/* ===== Image ===== */}
//                 <div className="relative h-64 overflow-hidden">
//                   {imageUrl && (
//                     <img
//                       src={imageUrl}
//                       alt={item.title || "Activity"}
//                       className="w-full h-full object-cover hover:scale-110 transition duration-700"
//                       loading="lazy"
//                     />
//                   )}
//                 </div>

//                 {/* ===== Title ===== */}
//                 <div className="py-5 px-6 bg-gray-100">
//                   <h3 className="text-xl font-bold text-center text-blue-900">
//                     {item.title}
//                   </h3>
//                 </div>
//               </motion.div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }

import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function ActivitiesSection({ data }) {
  const navigate = useNavigate();

  if (!data) return null;

  const {
    heading,
    items = [],

    layoutStyle = "card",

    cardBackground = true,

    cardBgColor = "#ffffff",
  } = data;

  return (
    <section className="py-16 bg-gradient-to-br from-pink-100 via-rose-100 to-red-100">
      <div className="max-w-7xl mx-auto px-6">
        {/* ================= HEADING ================= */}

        {heading && (
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-blue-900 mb-4">{heading}</h2>

            <div
              className="
                h-1.5
                w-32
                bg-gradient-to-r
                from-blue-500
                via-purple-500
                to-pink-500
                mx-auto
                rounded-full
              "
            />
          </div>
        )}

        {/* ================= CARD LAYOUT ================= */}

        {layoutStyle === "card" && (
          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-4
              gap-8
            "
          >
            {items.map((item, index) => {
              const imageUrl =
                typeof item.image === "string" ? item.image : item.image?.url;

              return (
                <motion.div
                  key={index}
                  whileHover={{ y: -10 }}
                  onClick={() =>
                    item.slug && navigate(`/activities/${item.slug}`)
                  }
                  className="
                    cursor-pointer
                    bg-white
                    rounded-3xl
                    shadow-xl
                    overflow-hidden
                  "
                >
                  <div
                    className="
                      relative
                      h-64
                      overflow-hidden
                    "
                  >
                    {imageUrl && (
                      <img
                        src={imageUrl}
                        alt={item.title || "Activity"}
                        className="
                          w-full
                          h-full
                          object-cover
                          hover:scale-110
                          transition
                          duration-700
                        "
                        loading="lazy"
                      />
                    )}
                  </div>

                  <div
                    className="
                      py-5
                      px-6
                      bg-gray-100
                    "
                  >
                    <h3
                      className="
                        text-xl
                        font-bold
                        text-center
                        text-blue-900
                      "
                    >
                      {item.title}
                    </h3>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* ================= CIRCLE LAYOUT ================= */}

        {layoutStyle === "circle" && (
          <div
            className="
              grid
              grid-cols-2
              lg:grid-cols-4
              gap-10
            "
          >
            {items.map((item, index) => {
              const imageUrl =
                typeof item.image === "string" ? item.image : item.image?.url;

              return (
                <motion.div
                  key={index}
                  whileHover={{
                    y: -8,
                    scale: 1.03,
                  }}
                  onClick={() =>
                    item.slug && navigate(`/activities/${item.slug}`)
                  }
                  className="
                    cursor-pointer
                    flex
                    flex-col
                    items-center
                  "
                >
                  <div
                    className="
                      w-64
                      h-64
                      lg:w-72
                      lg:h-72
                      rounded-full
                      overflow-hidden
                      border-4
                      border-red-400
                      shadow-xl
                    "
                    style={{
                      background: cardBackground ? cardBgColor : "transparent",
                    }}
                  >
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt={item.title}
                        className="
                          w-full
                          h-full
                          object-cover
                        "
                      />
                    ) : (
                      <div
                        className="
                          w-full
                          h-full
                          flex
                          items-center
                          justify-center
                          p-8
                          text-center
                          font-bold
                          text-3xl
                          lg:text-4xl
                        "
                      >
                        {item.title}
                      </div>
                    )}
                  </div>

                  <h3
                    className="
                      mt-5
                      text-xl
                      lg:text-2xl
                      font-bold
                      text-center
                      text-blue-900
                    "
                  >
                    {item.title}
                  </h3>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

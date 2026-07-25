// import axiosInstance from "@/services/axiosInstance";
// import { useState } from "react";
// import { toast } from "sonner";

// import { Phone, Mail, MapPin, Clock } from "lucide-react";

// export default function ContactSection({ data }) {
//   if (!data) return null;

//   /* ========= BACKWARD SAFE DEFAULTS ========= */

//   const {
//     heading = "Contact",

//     description = "",

//     emails = [],

//     phone = "",

//     address = "",

//     hours = "",

//     mapUrl = "",

//     cardsSectionBg = "#f8fafc",

//     cardsBackgroundImage = null,

//     formSectionBg = "#ffffff",

//     formBackgroundImage = null,

//     cardBg = "#F7E7A8",

//     buttonColor = "#0F766E",

//     showMap = true,

//     showForm = true,

//     showContactCards = true,

//     formFields = [
//       {
//         name: "Name",
//         type: "text",
//         placeholder: "Name",
//       },

//       {
//         name: "Email",
//         type: "email",
//         placeholder: "Email",
//       },

//       {
//         name: "Phone",
//         type: "text",
//         placeholder: "Phone",
//       },

//       {
//         name: "Message",
//         type: "textarea",
//         placeholder: "Message",
//       },
//     ],
//   } = data;

//   const [formData, setFormData] = useState({});

//   const [loading, setLoading] = useState(false);
//   const getEmbedUrl = (url) => {
//     if (!url) return "";

//     if (url.includes("/embed")) {
//       return url;
//     }

//     try {
//       if (url.includes("/maps/place/")) {
//         const place = url.split("/maps/place/")[1]?.split("/")[0];

//         return `https://www.google.com/maps?q=${decodeURIComponent(
//           place.replace(/\+/g, " "),
//         )}&output=embed`;
//       }

//       return `https://www.google.com/maps?q=${encodeURIComponent(
//         url,
//       )}&output=embed`;
//     } catch {
//       return "";
//     }
//   };
//   const handleChange = (e) => {
//     setFormData({
//       ...formData,

//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     setLoading(true);

//     try {
//       await axiosInstance.post(
//         "/contact",

//         formData,
//       );

//       toast.success("Message sent");

//       setFormData({});
//     } catch {
//       toast.error("Failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <section
//       style={{
//         background: sectionBg,
//       }}
//       className="
// py-20
// "
//     >
//       <div
//         className="
// max-w-7xl
// mx-auto
// px-6
// "
//       >
//         <h2
//           className="
// text-5xl
// font-bold
// text-center
// mb-14
// "
//         >
//           {heading}
//         </h2>

//         {/* ========= CARDS ========= */}

//         {showContactCards && (
//           <div
//             className="
// grid
// md:grid-cols-2
// gap-8
// mb-20
// "
//           >
//             <ContactCard
//               bg={cardBg}
//               icon={<Phone />}
//               title="Phone"
//               value={phone}
//             />

//             <ContactCard
//               bg={cardBg}
//               icon={<Mail />}
//               title="Email"
//               value={emails.join(", ")}
//             />

//             <ContactCard
//               bg={cardBg}
//               icon={<MapPin />}
//               title="Address"
//               value={address}
//             />

//             <ContactCard
//               bg={cardBg}
//               icon={<Clock />}
//               title="Hours"
//               value={hours}
//             />
//           </div>
//         )}

//         <div
//           className="
// grid
// lg:grid-cols-2
// gap-10
// "
//         >
//           {/* ========= FORM ========= */}

//           {showForm && (
//             <div
//               className="
// bg-white
// p-8
// rounded-2xl
// shadow
// "
//             >
//               <h3
//                 className="
// text-4xl
// font-bold
// mb-4
// "
//               >
//                 Enquiry
//               </h3>

//               <p
//                 className="
// mb-6
// text-gray-600
// "
//               >
//                 {description}
//               </p>

//               <form
//                 onSubmit={handleSubmit}
//                 className="
// space-y-5
// "
//               >
//                 {formFields.map((field) =>
//                   field.type === "textarea" ? (
//                     <textarea
//                       key={field.name}
//                       name={field.name}
//                       placeholder={field.placeholder}
//                       onChange={handleChange}
//                       className="
// w-full
// border
// p-4
// rounded
// "
//                     />
//                   ) : (
//                     <input
//                       key={field.name}
//                       type={field.type}
//                       name={field.name}
//                       placeholder={field.placeholder}
//                       onChange={handleChange}
//                       className="
// w-full
// border
// p-4
// rounded
// "
//                     />
//                   ),
//                 )}

//                 <button
//                   style={{
//                     background: buttonColor,
//                   }}
//                   className="
// w-full
// text-white
// py-4
// rounded
// "
//                 >
//                   {loading ? "Sending..." : "Submit"}
//                 </button>
//               </form>
//             </div>
//           )}

//           {/* ========= MAP ========= */}

//           {showMap && mapUrl && (
//             <iframe
//               src={getEmbedUrl(mapUrl)}
//               className="
//     w-full
//     min-h-[500px]
//     rounded-2xl
//     shadow
//   "
//               allowFullScreen
//               loading="lazy"
//               title="School Map"
//             />
//           )}
//         </div>
//       </div>
//     </section>
//   );
// }

// function ContactCard({ bg, icon, title, value }) {
//   return (
//     <div
//       style={{
//         background: bg,
//       }}
//       className="
// rounded-xl
// p-10
// shadow
// flex
// gap-6
// items-center
// "
//     >
//       <div
//         className="
// text-4xl
// text-teal-800
// "
//       >
//         {icon}
//       </div>

//       <div>
//         <h3
//           className="
// text-3xl
// font-bold
// "
//         >
//           {title}
//         </h3>

//         <p
//           className="
// text-blue-700
// font-semibold
// "
//         >
//           {value}
//         </p>
//       </div>
//     </div>
//   );
// }

import axiosInstance from "@/services/axiosInstance";
import { useState } from "react";
import { toast } from "sonner";

import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function ContactSection({ data }) {
  if (!data) return null;

  const {
    heading = "Contact",
    headingColor = "#ffffff",

    headingSize = "5xl",

    headingAlign = "center",

    formCardStyle = "glass",
    description = "",

    emails = [],

    phone = "",

    address = "",

    hours = "",

    mapUrl = "",

    cardsSectionBg = "#f8fafc",

    cardsBackgroundImage = null,

    formSectionBg = "#ffffff",

    formBackgroundImage = null,

    cardBg = "#F7E7A8",

    buttonColor = "#0F766E",

    showMap = true,

    showForm = true,

    showContactCards = true,

    formFields = [
      {
        name: "Name",
        type: "text",
        placeholder: "Name",
      },

      {
        name: "Email",
        type: "email",
        placeholder: "Email",
      },

      {
        name: "Phone",
        type: "text",
        placeholder: "Phone",
      },

      {
        name: "Message",
        type: "textarea",
        placeholder: "Message",
      },
    ],
  } = data;

  const [formData, setFormData] = useState({});

  const [loading, setLoading] = useState(false);

  const getEmbedUrl = (url) => {
    if (!url) return "";

    if (url.includes("/embed")) {
      return url;
    }

    try {
      if (url.includes("/maps/place/")) {
        const place = url.split("/maps/place/")[1]?.split("/")[0];

        return `https://www.google.com/maps?q=${decodeURIComponent(
          place.replace(/\+/g, " "),
        )}&output=embed`;
      }

      return `https://www.google.com/maps?q=${encodeURIComponent(
        url,
      )}&output=embed`;
    } catch {
      return "";
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      await axiosInstance.post("/contact", formData);

      toast.success("Message sent");

      setFormData({});
    } catch {
      toast.error("Failed");
    } finally {
      setLoading(false);
    }
  };
  const headingClass =
    headingSize === "3xl"
      ? "text-3xl"
      : headingSize === "4xl"
        ? "text-4xl"
        : headingSize === "6xl"
          ? "text-6xl"
          : headingSize === "7xl"
            ? "text-7xl"
            : "text-5xl";

  const headingAlignClass =
    headingAlign === "left"
      ? "text-left"
      : headingAlign === "right"
        ? "text-right"
        : "text-center";
  const formCardClasses =
    formCardStyle === "solid"
      ? "bg-white"
      : formCardStyle === "transparent"
        ? "bg-transparent"
        : "bg-white/80 backdrop-blur-md";
  return (
    <section>
      {/* HEADING */}

      {/* <div className="max-w-7xl mx-auto px-6 py-14 ">
        <h2
          className="
text-5xl
font-bold
text-center
"
        >
          {heading}
        </h2>
      </div> */}

      {/* CONTACT CARDS AREA */}

      {showContactCards && (
        <div
          style={{
            backgroundColor: cardsSectionBg,

            backgroundImage: cardsBackgroundImage?.url
              ? `url(${cardsBackgroundImage.url})`
              : "none",

            backgroundSize: "cover",

            backgroundPosition: " center",
          }}
          className="
py-20
"
        >
          <div
            className="
max-w-7xl
mx-auto
px-6
"
          >
            <h2
              className={`
${headingClass}
font-bold
mb-14
drop-shadow-lg
${headingAlignClass}
`}
              style={{
                color: headingColor,
              }}
            >
              {heading}
            </h2>
            <div
              className="
grid
md:grid-cols-2
gap-8
"
            >
              <ContactCard
                bg={cardBg}
                icon={<Phone />}
                title="Phone"
                value={phone}
              />

              <ContactCard
                bg={cardBg}
                icon={<Mail />}
                title="Email"
                value={emails.join(", ")}
              />

              <ContactCard
                bg={cardBg}
                icon={<MapPin />}
                title="Address"
                value={address}
              />

              <ContactCard
                bg={cardBg}
                icon={<Clock />}
                title="Hours"
                value={hours}
              />
            </div>
          </div>
        </div>
      )}

      {/* FORM + MAP AREA */}

      <div
        style={{
          backgroundColor: formSectionBg,

          backgroundImage: formBackgroundImage?.url
            ? `url(${formBackgroundImage.url})`
            : "none",

          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
        }}
        className="
py-20
"
      >
        <div
          className="
max-w-7xl
mx-auto
px-6
"
        >
          {!showContactCards && (
            <h2
              className={`
${headingClass}
font-bold
mb-14
drop-shadow-lg
${headingAlignClass}
`}
              style={{
                color: headingColor,
              }}
            >
              {heading}
            </h2>
          )}
          <div
            className="
grid
lg:grid-cols-2
gap-10
"
          >
            {showForm && (
              <div
                className={`
${formCardClasses}
p-8
rounded-2xl
shadow
`}
              >
                <h3
                  className="
text-4xl
font-bold
mb-4
"
                >
                  Enquiry
                </h3>

                <p
                  className="
mb-6
text-gray-600
"
                >
                  {description}
                </p>

                <form
                  onSubmit={handleSubmit}
                  className="
space-y-5
"
                >
                  {formFields.map((field) =>
                    field.type === "textarea" ? (
                      <textarea
                        key={field.name}
                        name={field.name}
                        placeholder={field.placeholder}
                        onChange={handleChange}
                        className="
w-full
border
p-4
rounded
"
                      />
                    ) : (
                      <input
                        key={field.name}
                        type={field.type}
                        name={field.name}
                        placeholder={field.placeholder}
                        onChange={handleChange}
                        className="
w-full
border
p-4
rounded
"
                      />
                    ),
                  )}

                  <button
                    style={{
                      background: buttonColor,
                    }}
                    className="
w-full
text-white
py-4
rounded
"
                  >
                    {loading ? "Sending..." : "Submit"}
                  </button>
                </form>
              </div>
            )}

            {showMap && mapUrl && (
              <iframe
                src={getEmbedUrl(mapUrl)}
                className="
w-full
min-h-[500px]
rounded-2xl
shadow
"
                allowFullScreen
                loading="lazy"
                title="School Map"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCard({ bg, icon, title, value }) {
  return (
    <div
      style={{
        background: bg,
      }}
      className="
rounded-xl
p-10
shadow
flex
gap-6
items-center
"
    >
      <div
        className="
text-4xl
text-teal-800
"
      >
        {icon}
      </div>

      <div>
        <h3
          className="
text-3xl
font-bold
"
        >
          {title}
        </h3>

        <p
          className="
text-blue-700
font-semibold
"
        >
          {value}
        </p>
      </div>
    </div>
  );
}

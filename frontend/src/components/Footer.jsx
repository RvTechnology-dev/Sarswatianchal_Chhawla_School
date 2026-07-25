import { NavLink } from "react-router-dom";
import logo from "@/assets/logo.png";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";

import { MapPin, Phone, Mail, Clock } from "lucide-react";

import { useGetSettingQuery } from "@/features/settings/settingsApi";
export default function Footer() {
  const { data: social = {} } = useGetSettingQuery("social_links");
  return (
    <footer className="bg-teal-900 text-gray-200">
      {/* Main Footer */}

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div
          className="
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-4
          gap-12
        "
        >
          {/* ================= SCHOOL INFO ================= */}

          <div>
            <div className="flex items-center gap-4 mb-5">
              <img src={logo} alt="Logo" className="w-16 h-16 rounded-full" />

              <h2 className="text-2xl font-bold text-white">
                Saraswati Aanchal School
              </h2>
            </div>

            <p className="text-gray-300 leading-7">
              Empowering students with quality education, creativity, discipline
              and values for a brighter future.
            </p>

            {/* Social */}

            <div className="flex gap-4 mt-6">
              <a
                href={social.facebook}
                target="_blank"
                className="
                  bg-white/10
                  p-3
                  rounded-full
                  hover:bg-orange-500
                  transition
                "
              >
                <FaFacebookF />
              </a>

              <a
                href={social.instagram}
                target="_blank"
                className="
                  bg-white/10
                  p-3
                  rounded-full
                  hover:bg-orange-500
                  transition
                "
              >
                <FaInstagram />
              </a>

              <a
                href={social.youtube}
                target="_blank"
                className="
                  bg-white/10
                  p-3
                  rounded-full
                  hover:bg-orange-500
                  transition
                "
              >
                <FaYoutube />
              </a>

              <a
                href={
                  social.whatsapp
                    ? `https://wa.me/${social.whatsapp.replace(/[^0-9]/g, "")}`
                    : "#"
                }
                target="_blank"
                rel="noopener noreferrer"
                className="
                  bg-white/10
                  p-3
                  rounded-full
                  hover:bg-orange-500
                  transition
                "
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>

          {/* ================= QUICK LINKS ================= */}

          <div>
            <h3
              className="
              text-xl
              font-bold
              mb-6
              text-white
            "
            >
              Quick Links
            </h3>

            <div
              className="
              flex
              flex-col
              gap-4
            "
            >
              <NavLink to="/" className="hover:text-orange-400">
                Home
              </NavLink>

              <NavLink to="/about_us" className="hover:text-orange-400">
                About Us
              </NavLink>

              <NavLink
                to="/admission_procedure"
                className="hover:text-orange-400"
              >
                Admission
              </NavLink>

              <NavLink to="/celebration" className="hover:text-orange-400">
                Gallery
              </NavLink>

              <NavLink to="/contact" className="hover:text-orange-400">
                Contact
              </NavLink>
            </div>
          </div>

          {/* ================= CONTACT ================= */}

          <div>
            <h3
              className="
              text-xl
              font-bold
              mb-6
              text-white
            "
            >
              Contact
            </h3>

            <div
              className="
              flex
              flex-col
              gap-5
            "
            >
              <div className="flex gap-3">
                <MapPin size={18} className="mt-1" />

                <span>
                  Saraswati Aanchal School Chhawla, Near Dwarka, New
                  Delhi-110071
                </span>
              </div>

              <div className="flex gap-3">
                <Phone size={18} />

                <span>📞 {social.phone}</span>
              </div>

              <div className="flex gap-3">
                <Mail size={18} />

                <span>{social.email}</span>
              </div>
            </div>
          </div>

          {/* ================= SCHOOL HOURS ================= */}

          <div>
            <h3
              className="
              text-xl
              font-bold
              mb-6
              text-white
            "
            >
              School Hours
            </h3>

            <div
              className="
              flex
              gap-3
            "
            >
              <Clock size={18} />

              <div>
                <p>Mon - Sat</p>

                <p className="text-gray-300">8:00 AM – 4:00 PM</p>

                <p
                  className="
                  mt-3
                "
                >
                  Sunday: Closed
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}

      {/* <div
        className="
        border-t
        border-white/10
      "
      >
        <div
          className="
          max-w-7xl
          mx-auto
          px-6
          py-5

          flex
          flex-col
          md:flex-row

          justify-between
          items-center

          gap-4
        "
        >
          <p
            className="
            text-sm
            text-gray-300
          "
          >
            © {new Date().getFullYear()} Saraswati Aanchal School. All Rights
            Reserved.
          </p>

          <p
            className="
            text-sm
            text-gray-300
          "
          >
            Designed with ❤️ for Education
          </p>
        </div>
      </div> */}
      {/* Bottom */}

      <div className="border-t border-white/10">
        <div
          className="
      max-w-7xl
      mx-auto
      px-6
      py-5

      flex
      flex-col
      md:flex-row

      justify-between
      items-center

      gap-4
    "
        >
          <p className="text-sm text-gray-300">
            © {new Date().getFullYear()} Saraswati Aanchal School. All Rights
            Reserved.
          </p>

          <p className="text-sm text-gray-300">
            Developed by{" "}
            <a
              href="https://rvtechnologies.net.in"
              target="_blank"
              rel="noopener noreferrer"
              className="
          text-orange-400
          hover:text-orange-300
          font-semibold
          transition
        "
            >
              RVTechnologies
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// import { NavLink } from "react-router-dom";
// import logo from "@/assets/logo.png";

// import {
//   FaFacebookF,
//   FaInstagram,
//   FaYoutube,
//   FaWhatsapp,
// } from "react-icons/fa";

// import { MapPin, Phone, Mail, Clock } from "lucide-react";

// import { useGetSettingQuery } from "@/features/settings/settingsApi";

// export default function Footer() {
//   const { data: globalTheme = {} } = useGetSettingQuery("global_theme");

//   return (
//     <footer
//       style={{
//         background: globalTheme.footerBg || "#134E4A",

//         color: globalTheme.footerText || "#E5E7EB",
//       }}
//     >
//       {/* MAIN */}

//       <div
//         className="
//       max-w-7xl
//       mx-auto
//       px-6
//       py-16
//       "
//       >
//         <div
//           className="
//         grid
//         grid-cols-1
//         md:grid-cols-2
//         lg:grid-cols-4
//         gap-12
//         "
//         >
//           {/* SCHOOL */}

//           <div>
//             <div
//               className="
//             flex
//             items-center
//             gap-4
//             mb-5
//             "
//             >
//               <img
//                 src={logo}
//                 alt="Logo"
//                 className="
//                 w-16
//                 h-16
//                 rounded-full
//                 "
//               />

//               <h2 className="text-2xl font-bold text-white">
//                 Saraswati Aanchal School
//               </h2>
//             </div>

//             <p
//               style={{
//                 color: globalTheme.footerText || "#D1D5DB",
//               }}
//             >
//               Empowering students with quality education, creativity, discipline
//               and values for a brighter future.
//             </p>

//             <div
//               className="
//             flex
//             gap-4
//             mt-6
//             "
//             >
//               {[FaFacebookF, FaInstagram, FaYoutube, FaWhatsapp].map(
//                 (Icon, i) => (
//                   <a
//                     key={i}
//                     href="#"
//                     style={{
//                       background: globalTheme.cardBg || "rgba(255,255,255,.1)",
//                     }}
//                     className="
//                       p-3
//                       rounded-full
//                       transition
//                       "
//                   >
//                     <Icon />
//                   </a>
//                 ),
//               )}
//             </div>
//           </div>

//           {/* QUICK LINKS */}

//           <div>
//             <h3
//               className="
// text-xl
// font-bold
// mb-6
// text-white
// "
//             >
//               Quick Links
//             </h3>

//             <div
//               className="
//             flex
//             flex-col
//             gap-4
//             "
//             >
//               {["/", "/about", "/gallery", "/contact"].map((path) => (
//                 <NavLink
//                   key={path}
//                   to={path}
//                   style={{
//                     color: globalTheme.text || "#D1D5DB",
//                   }}
//                 >
//                   {path === "/"
//                     ? "Home"
//                     : path.replace(
//                         "/",

//                         "",
//                       )}
//                 </NavLink>
//               ))}
//             </div>
//           </div>

//           {/* CONTACT */}

//           <div>
//             <h3
//               className="
// text-xl
// font-bold
// mb-6
// text-white
// "
//             >
//               Contact
//             </h3>

//             <div
//               className="
//             flex
//             flex-col
//             gap-5
//             "
//             >
//               <div
//                 className="
//               flex
//               gap-3
//               "
//               >
//                 <MapPin size={18} />

//                 <span>Mithapur, Bihar</span>
//               </div>

//               <div
//                 className="
//               flex
//               gap-3
//               "
//               >
//                 <Phone size={18} />

//                 <span>+91 7048944596</span>
//               </div>

//               <div
//                 className="
//               flex
//               gap-3
//               "
//               >
//                 <Mail size={18} />

//                 <span>info@school.com</span>
//               </div>
//             </div>
//           </div>

//           {/* HOURS */}

//           <div>
//             <h3
//               className="
// text-xl
// font-bold
// mb-6
// text-white
// "
//             >
//               School Hours
//             </h3>

//             <div
//               className="
//             flex
//             gap-3
//             "
//             >
//               <Clock size={18} />

//               <div>
//                 <p>Mon-Sat</p>

//                 <p>8AM–4PM</p>

//                 <p
//                   className="
//                 mt-3
//                 "
//                 >
//                   Sunday: Closed
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* BOTTOM */}

//       <div
//         className="
//       border-t
//       border-white/10
//       "
//       >
//         <div
//           className="
//         max-w-7xl
//         mx-auto
//         px-6
//         py-5

//         flex
//         flex-col

//         md:flex-row

//         justify-between
//         items-center

//         gap-4
//         "
//         >
//           <p>©{new Date().getFullYear()} Saraswati Aanchal School</p>

//           <p>
//             Developed by{" "}
//             <a
//               href="https://rvtechnologies.net.in"
//               target="_blank"
//               rel="noreferrer"
//               style={{
//                 color: globalTheme.primary || "#FB923C",
//               }}
//             >
//               RVTechnologies
//             </a>
//           </p>
//         </div>
//       </div>
//     </footer>
//   );
// }

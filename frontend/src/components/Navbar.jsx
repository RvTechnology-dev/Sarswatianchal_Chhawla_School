// import { useState, useEffect } from "react";
// import { NavLink } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import { Menu, X, ChevronDown } from "lucide-react";

// import logo from "@/assets/logo.png";

// import {
//   FaFacebookF,
//   FaInstagram,
//   FaYoutube,
//   FaWhatsapp,
// } from "react-icons/fa";

// import { useGetNavigationQuery } from "@/features/navigation/navigationApi";

// import { useGetSettingQuery } from "@/features/settings/settingsApi";

// export default function Navbar() {
//   const [mobileOpen, setMobileOpen] = useState(false);

//   const [openDropdown, setOpenDropdown] = useState(null);

//   const [mobileDropdown, setMobileDropdown] = useState(null);

//   const [isScrolled, setIsScrolled] = useState(false);

//   const { data: menuItems = [] } = useGetNavigationQuery();

//   const { data: theme = {} } = useGetSettingQuery("navbar_theme");
//   const { data: social = {} } = useGetSettingQuery("social_links");

//   useEffect(() => {
//     const onScroll = () => setIsScrolled(window.scrollY > 50);

//     window.addEventListener("scroll", onScroll);

//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   return (
//     <>
//       {/* TOP STRIP */}

//       <div className="hidden lg:flex w-full">
//         <div
//           style={{
//             background: theme.topLeftBg || "#FDA31B",

//             color: theme.topText || "#fff",
//           }}
//           className="
//           w-[30%]
//           px-6
//           py-4
//           flex
//           items-center
//           gap-4
//           font-bold
//         "
//         >
//           <span>Follow Us:</span>

//           {/* <FaFacebookF className="cursor-pointer hover:opacity-70" />

//           <FaInstagram className="cursor-pointer hover:opacity-70" />

//           <FaYoutube className="cursor-pointer hover:opacity-70" />

//           <FaWhatsapp className="cursor-pointer hover:opacity-70" /> */}
//           <a href={social.facebook} target="_blank">
//             <FaFacebookF className="cursor-pointer" />
//           </a>

//           <a href={social.instagram} target="_blank">
//             <FaInstagram />
//           </a>

//           <a href={social.youtube} target="_blank">
//             <FaYoutube />
//           </a>

//           <a
//             href={
//               social.whatsapp
//                 ? `https://wa.me/${social.whatsapp.replace(/[^0-9]/g, "")}`
//                 : "#"
//             }
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <FaWhatsapp />
//           </a>
//         </div>

//         <div
//           style={{
//             background: theme.topRightBg || "#115E59",

//             color: theme.topText || "#fff",
//           }}
//           className="
//           w-[70%]
//           px-6
//           py-3
//           flex
//           justify-end
//           gap-8
//           text-sm
//           font-semibold
//         "
//         >
//           <span>✉ {social.email}</span>

//           <span>📞 {social.phone}</span>
//         </div>
//       </div>

//       {/* MAIN NAVBAR */}

//       <motion.header
//         animate={{
//           height: isScrolled ? 80 : 100,
//         }}
//         transition={{
//           duration: 0.3,
//         }}
//         style={{
//           background: theme.navbarBg || "#fff",
//         }}
//         className="
//         sticky
//         top-0
//         z-50
//         shadow-md
//       "
//       >
//         <div
//           className="
//         w-full
//         px-8
//         h-full
//         flex
//         items-center
//         justify-between
//       "
//         >
//           {/* LOGO */}

//           <NavLink
//             to="/"
//             className="
//             flex
//             items-center
//             gap-3
//           "
//           >
//             <motion.img
//               src={logo}
//               alt="logo"
//               animate={{
//                 width: isScrolled ? 50 : 70,

//                 height: isScrolled ? 50 : 70,
//               }}
//               transition={{
//                 duration: 0.3,
//               }}
//               className="
//               rounded-full
//             "
//             />

//             <motion.span
//               animate={{
//                 fontSize: isScrolled ? "1.2rem" : "1.5rem",
//               }}
//               transition={{
//                 duration: 0.3,
//               }}
//               style={{
//                 color: theme.logoColor || "#0F766E",
//               }}
//               className="
//               hidden
//               sm:block
//               font-bold
//             "
//             >
//               Saraswati Aanchal School
//             </motion.span>
//           </NavLink>

//           {/* DESKTOP MENU */}

//           <nav
//             className="
//           hidden
//           lg:flex
//           items-center
//           gap-10
//         "
//           >
//             {menuItems.map((item) =>
//               item.dropdown ? (
//                 <div
//                   key={item.label}
//                   className="
//                       relative
//                     "
//                   onMouseEnter={() => setOpenDropdown(item.label)}
//                   onMouseLeave={() => setOpenDropdown(null)}
//                 >
//                   <button
//                     style={{
//                       color: theme.menuColor || "#374151",
//                     }}
//                     className="
//                         flex
//                         items-center
//                         gap-1
//                         font-bold
//                       "
//                   >
//                     {item.label}

//                     <ChevronDown
//                       size={16}
//                       className={`

//                           transition

//                           ${openDropdown === item.label ? "rotate-180" : ""}

//                         `}
//                     />
//                   </button>

//                   <AnimatePresence>
//                     {openDropdown === item.label && (
//                       <motion.div
//                         initial={{
//                           opacity: 0,

//                           y: 10,
//                         }}
//                         animate={{
//                           opacity: 1,

//                           y: 0,
//                         }}
//                         exit={{
//                           opacity: 0,

//                           y: 10,
//                         }}
//                         style={{
//                           background: theme.dropdownBg || "#fff",
//                         }}
//                         className="

//                               absolute
//                               top-full
//                               mt-4
//                               w-64
//                               rounded-xl
//                               shadow-xl
//                               border

//                             "
//                       >
//                         {item.dropdown.map((sub) => (
//                           <NavLink
//                             key={sub.path}
//                             to={sub.path}
//                             style={{
//                               color: theme.dropdownText || "#374151",
//                             }}
//                             onMouseEnter={(e) => {
//                               e.target.style.background =
//                                 theme.dropdownHoverBg || "#FDA31B";

//                               e.target.style.color =
//                                 theme.dropdownHoverText || "#fff";
//                             }}
//                             onMouseLeave={(e) => {
//                               e.target.style.background = "transparent";

//                               e.target.style.color =
//                                 theme.dropdownText || "#374151";
//                             }}
//                             className="

// block

// px-6

// py-3

// text-sm

// font-bold

// transition-all
// rounded-xl
// duration-200

// "
//                           >
//                             {sub.label}
//                           </NavLink>
//                         ))}
//                       </motion.div>
//                     )}
//                   </AnimatePresence>
//                 </div>
//               ) : (
//                 <NavLink
//                   key={item.label}
//                   to={item.path || "#"}
//                   style={{
//                     color: theme.menuColor || "#374151",
//                   }}
//                   className="
//                       font-bold
//                     "
//                 >
//                   {item.label}
//                 </NavLink>
//               ),
//             )}

//             <NavLink
//               to="/contact"
//               style={{
//                 background: theme.buttonBg || "#F97316",

//                 color: theme.buttonText || "#fff",
//               }}
//               className="
//               px-6
//               py-2
//               rounded-lg
//               font-semibold
//             "
//             >
//               Contact Us
//             </NavLink>
//           </nav>

//           {/* MOBILE BUTTON */}

//           <button
//             onClick={() => setMobileOpen(true)}
//             style={{
//               color: theme.menuColor || "#374151",
//             }}
//             className="
//             lg:hidden
//           "
//           >
//             <Menu size={28} />
//           </button>
//         </div>
//       </motion.header>

//       {/* MOBILE DRAWER */}

//       <AnimatePresence>
//         {mobileOpen && (
//           <>
//             <motion.div
//               initial={{
//                 opacity: 0,
//               }}
//               animate={{
//                 opacity: 0.5,
//               }}
//               exit={{
//                 opacity: 0,
//               }}
//               className="
//                 fixed
//                 inset-0
//                 bg-black
//                 z-40
//               "
//               onClick={() => setMobileOpen(false)}
//             />

//             <motion.aside
//               initial={{
//                 x: "-100%",
//               }}
//               animate={{
//                 x: 0,
//               }}
//               exit={{
//                 x: "-100%",
//               }}
//               transition={{
//                 duration: 0.3,
//               }}
//               style={{
//                 background: theme.mobileBg || "#fff",
//               }}
//               className="
//                 fixed
//                 top-0
//                 left-0
//                 h-full
//                 w-80
//                 z-50
//                 p-6
//                 shadow-xl
//               "
//             >
//               <div
//                 className="
//                 flex
//                 justify-between
//                 mb-8
//               "
//               >
//                 <span
//                   style={{
//                     color: theme.logoColor || "#0F766E",
//                   }}
//                   className="
//                     font-bold
//                     text-lg
//                   "
//                 >
//                   Saraswati Aanchal School
//                 </span>

//                 <button onClick={() => setMobileOpen(false)}>
//                   <X size={24} />
//                 </button>
//               </div>

//               <div
//                 className="
//                 flex
//                 flex-col
//                 gap-5
//               "
//               >
//                 {menuItems.map((item) => (
//                   <NavLink
//                     key={item.label}
//                     to={item.path || "#"}
//                     style={{
//                       color: theme.menuColor || "#374151",
//                     }}
//                     onClick={() => setMobileOpen(false)}
//                     className="
//                           font-semibold
//                         "
//                   >
//                     {item.label}
//                   </NavLink>
//                 ))}
//               </div>
//             </motion.aside>
//           </>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }

import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";

import logo from "@/assets/logo.png";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";

import { useGetNavigationQuery } from "@/features/navigation/navigationApi";

import { useGetSettingQuery } from "@/features/settings/settingsApi";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const [openDropdown, setOpenDropdown] = useState(null);

  const [mobileDropdown, setMobileDropdown] = useState(null);

  const [isScrolled, setIsScrolled] = useState(false);

  const { data: menuItems = [] } = useGetNavigationQuery();

  const { data: theme = {} } = useGetSettingQuery("navbar_theme");
  const { data: social = {} } = useGetSettingQuery("social_links");

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* TOP STRIP */}

      <div className="hidden lg:flex w-full">
        <div
          style={{
            background: theme.topLeftBg || "#FDA31B",

            color: theme.topText || "#fff",
          }}
          className="
          w-[30%]
          px-6
          py-4
          flex
          items-center
          gap-4
          font-bold
        "
        >
          <span>Follow Us:</span>

          {/* <FaFacebookF className="cursor-pointer hover:opacity-70" />

          <FaInstagram className="cursor-pointer hover:opacity-70" />

          <FaYoutube className="cursor-pointer hover:opacity-70" />

          <FaWhatsapp className="cursor-pointer hover:opacity-70" /> */}
          <a href={social.facebook} target="_blank">
            <FaFacebookF className="cursor-pointer" />
          </a>

          <a href={social.instagram} target="_blank">
            <FaInstagram />
          </a>

          <a href={social.youtube} target="_blank">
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
          >
            <FaWhatsapp />
          </a>
        </div>

        <div
          style={{
            background: theme.topRightBg || "#115E59",

            color: theme.topText || "#fff",
          }}
          className="
          w-[70%]
          px-6
          py-3
          flex
          justify-end
          gap-8
          text-sm
          font-semibold
        "
        >
          <span>✉ {social.email}</span>

          <span>📞 {social.phone}</span>
        </div>
      </div>

      {/* MAIN NAVBAR */}

      <motion.header
        animate={{
          height: isScrolled ? 80 : 100,
        }}
        transition={{
          duration: 0.3,
        }}
        style={{
          background: theme.navbarBg || "#fff",
        }}
        className="
        sticky
        top-0
        z-50
        shadow-md
      "
      >
        <div
          className="
        w-full
        px-8
        h-full
        flex
        items-center
        justify-between
      "
        >
          {/* LOGO */}

          <NavLink
            to="/"
            className="
            flex
            items-center
            gap-3
          "
          >
            <motion.img
              src={logo}
              alt="logo"
              animate={{
                width: isScrolled ? 50 : 70,

                height: isScrolled ? 50 : 70,
              }}
              transition={{
                duration: 0.3,
              }}
              className="
              rounded-full
            "
            />

            <motion.span
              animate={{
                fontSize: isScrolled ? "1.2rem" : "1.5rem",
              }}
              transition={{
                duration: 0.3,
              }}
              style={{
                color: theme.logoColor || "#0F766E",
              }}
              className="
              hidden
              sm:block
              font-bold
            "
            >
              Saraswati Aanchal School
            </motion.span>
          </NavLink>

          {/* DESKTOP MENU */}

          <nav
            className="
          hidden
          lg:flex
          items-center
          gap-10
        "
          >
            {menuItems.map((item) =>
              item.dropdown ? (
                <div
                  key={item.label}
                  className="
                      relative
                    "
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    style={{
                      color: theme.menuColor || "#374151",
                    }}
                    className="
                        flex
                        items-center
                        gap-1
                        font-bold
                      "
                  >
                    {item.label}

                    <ChevronDown
                      size={16}
                      className={`

                          transition

                          ${openDropdown === item.label ? "rotate-180" : ""}

                        `}
                    />
                  </button>

                  <AnimatePresence>
                    {openDropdown === item.label && (
                      <motion.div
                        initial={{
                          opacity: 0,

                          y: 10,
                        }}
                        animate={{
                          opacity: 1,

                          y: 0,
                        }}
                        exit={{
                          opacity: 0,

                          y: 10,
                        }}
                        style={{
                          background: theme.dropdownBg || "#fff",
                        }}
                        className="

                              absolute
                              top-full
                              mt-4
                              w-64
                              rounded-xl
                              shadow-xl
                              border

                            "
                      >
                        {item.dropdown.map((sub) => (
                          <NavLink
                            key={sub.path}
                            to={sub.path}
                            style={{
                              color: theme.dropdownText || "#374151",
                            }}
                            onMouseEnter={(e) => {
                              e.target.style.background =
                                theme.dropdownHoverBg || "#FDA31B";

                              e.target.style.color =
                                theme.dropdownHoverText || "#fff";
                            }}
                            onMouseLeave={(e) => {
                              e.target.style.background = "transparent";

                              e.target.style.color =
                                theme.dropdownText || "#374151";
                            }}
                            className="

block

px-6

py-3

text-sm

font-bold

transition-all
rounded-xl
duration-200

"
                          >
                            {sub.label}
                          </NavLink>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <NavLink
                  key={item.label}
                  to={item.path || "#"}
                  style={{
                    color: theme.menuColor || "#374151",
                  }}
                  className="
                      font-bold
                    "
                >
                  {item.label}
                </NavLink>
              ),
            )}

            <NavLink
              to="/contact"
              style={{
                background: theme.buttonBg || "#F97316",

                color: theme.buttonText || "#fff",
              }}
              className="
              px-6
              py-2
              rounded-lg
              font-semibold
            "
            >
              Contact Us
            </NavLink>
          </nav>

          {/* MOBILE BUTTON */}

          <button
            onClick={() => setMobileOpen(true)}
            style={{
              color: theme.menuColor || "#374151",
            }}
            className="
            lg:hidden
          "
          >
            <Menu size={28} />
          </button>
        </div>
      </motion.header>

      {/* MOBILE DRAWER */}

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 0.5,
              }}
              exit={{
                opacity: 0,
              }}
              className="
                fixed
                inset-0
                bg-black
                z-40
              "
              onClick={() => setMobileOpen(false)}
            />

            <motion.aside
              initial={{
                x: "-100%",
              }}
              animate={{
                x: 0,
              }}
              exit={{
                x: "-100%",
              }}
              transition={{
                duration: 0.3,
              }}
              style={{
                background: theme.mobileBg || "#fff",
              }}
              className="
                fixed
                top-0
                left-0
                h-full
                w-80
                z-50
                p-6
                shadow-xl
              "
            >
              <div
                className="
                flex
                justify-between
                mb-8
              "
              >
                <span
                  style={{
                    color: theme.logoColor || "#0F766E",
                  }}
                  className="
                    font-bold
                    text-lg
                  "
                >
                  Saraswati Aanchal School
                </span>

                <button onClick={() => setMobileOpen(false)}>
                  <X size={24} />
                </button>
              </div>

              <div className="flex flex-col gap-2">
                {menuItems.map((item) =>
                  item.dropdown ? (
                    <div key={item.label}>
                      <button
                        type="button"
                        onClick={() =>
                          setMobileDropdown(
                            mobileDropdown === item.label ? null : item.label,
                          )
                        }
                        className="
            w-full
            flex
            justify-between
            items-center
            py-3
            font-semibold
          "
                        style={{
                          color: theme.menuColor || "#374151",
                        }}
                      >
                        {item.label}

                        <ChevronDown
                          size={18}
                          className={`transition-transform ${
                            mobileDropdown === item.label ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {mobileDropdown === item.label && (
                          <motion.div
                            initial={{
                              height: 0,
                              opacity: 0,
                            }}
                            animate={{
                              height: "auto",
                              opacity: 1,
                            }}
                            exit={{
                              height: 0,
                              opacity: 0,
                            }}
                            className="
                overflow-hidden
                pl-4
                flex
                flex-col
              "
                          >
                            {item.dropdown.map((sub) => (
                              <NavLink
                                key={sub.path}
                                to={sub.path}
                                onClick={() => setMobileOpen(false)}
                                style={{
                                  color: theme.dropdownText || "#374151",
                                }}
                                className="
                    py-2
                    text-sm
                  "
                              >
                                {sub.label}
                              </NavLink>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <NavLink
                      key={item.label}
                      to={item.path}
                      onClick={() => setMobileOpen(false)}
                      style={{
                        color: theme.menuColor || "#374151",
                      }}
                      className="
          py-3
          font-semibold
        "
                    >
                      {item.label}
                    </NavLink>
                  ),
                )}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

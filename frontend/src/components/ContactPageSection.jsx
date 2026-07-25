// // import React, { useState } from "react";
// // import { motion } from "framer-motion";
// // import {
// //   Mail,
// //   Phone,
// //   MapPin,
// //   Send,
// //   User,
// //   MessageSquare,
// //   Clock,
// //   CheckCircle,
// // } from "lucide-react";

// // const ContactPageSection = () => {
// //   const [formData, setFormData] = useState({
// //     name: "",
// //     email: "",
// //     phone: "",
// //     message: "",
// //   });
// //   const [formStatus, setFormStatus] = useState(null);

// //   const handleChange = (e) => {
// //     setFormData({
// //       ...formData,
// //       [e.target.name]: e.target.value,
// //     });
// //   };

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     setFormStatus("success");
// //     // Reset form
// //     setTimeout(() => {
// //       setFormData({ name: "", email: "", phone: "", message: "" });
// //       setFormStatus(null);
// //     }, 3000);
// //   };

// //   const contactInfo = [
// //     {
// //       icon: Mail,
// //       title: "Email Us",
// //       content: "info@saraswatiaanchal.edu.in",
// //       link: "mailto:info@saraswatiaanchal.edu.in",
// //       color: "from-blue-400 to-blue-600",
// //     },
// //     {
// //       icon: Phone,
// //       title: "Call Us",
// //       content: "+91 98765 43210",
// //       link: "tel:+919876543210",
// //       color: "from-green-400 to-green-600",
// //     },
// //     {
// //       icon: MapPin,
// //       title: "Visit Us",
// //       content:
// //         "16A, RZ, 15B, Gali No. 2, Main, Sagar Pur, New Delhi, Delhi 110046",
// //       link: "https://maps.google.com/?q=Saraswati+Aanchal+School+Sagar+Pur+Delhi",
// //       color: "from-purple-400 to-purple-600",
// //     },
// //   ];

// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
// //       {/* Header Section */}
// //       <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 py-16 px-4">
// //         <div className="max-w-7xl mx-auto text-center">
// //           <motion.h1
// //             initial={{ opacity: 0, y: -30 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 drop-shadow-lg"
// //           >
// //             Get In Touch
// //           </motion.h1>
// //           <motion.p
// //             initial={{ opacity: 0, y: -20 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             transition={{ delay: 0.2 }}
// //             className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto"
// //           >
// //             Have questions? We'd love to hear from you. Send us a message and
// //             we'll respond as soon as possible.
// //           </motion.p>
// //         </div>
// //       </div>

// //       {/* Main Content */}
// //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
// //         {/* Contact Info Cards */}
// //         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
// //           {contactInfo.map((info, index) => {
// //             const Icon = info.icon;
// //             return (
// //               <motion.a
// //                 key={index}
// //                 href={info.link}
// //                 target="_blank"
// //                 rel="noopener noreferrer"
// //                 initial={{ opacity: 0, y: 50 }}
// //                 animate={{ opacity: 1, y: 0 }}
// //                 transition={{ delay: index * 0.1 }}
// //                 whileHover={{ y: -5, scale: 1.02 }}
// //                 className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 cursor-pointer group"
// //               >
// //                 <div
// //                   className={`w-14 h-14 rounded-full bg-gradient-to-br ${info.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
// //                 >
// //                   <Icon className="w-7 h-7 text-white" />
// //                 </div>
// //                 <h3 className="text-xl font-bold text-gray-800 mb-2">
// //                   {info.title}
// //                 </h3>
// //                 <p className="text-gray-600 text-sm leading-relaxed">
// //                   {info.content}
// //                 </p>
// //               </motion.a>
// //             );
// //           })}
// //         </div>

// //         {/* Map and Form Section */}
// //         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
// //           {/* Map Section */}
// //           <motion.div
// //             initial={{ opacity: 0, x: -50 }}
// //             animate={{ opacity: 1, x: 0 }}
// //             transition={{ delay: 0.3 }}
// //             className="bg-white rounded-2xl shadow-xl overflow-hidden h-[500px] lg:h-auto"
// //           >
// //             <div className="h-full min-h-[500px]">
// //               <iframe
// //                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.8677953749867!2d77.06854731508236!3d28.55338598245262!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1b2c6c6c6c6d%3A0x1234567890abcdef!2sSagarpur%2C%20New%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
// //                 width="100%"
// //                 height="100%"
// //                 style={{ border: 0 }}
// //                 allowFullScreen=""
// //                 loading="lazy"
// //                 referrerPolicy="no-referrer-when-downgrade"
// //                 title="Saraswati Aanchal School Location"
// //                 className="grayscale-0 hover:grayscale-0 transition-all duration-300"
// //               ></iframe>
// //             </div>
// //           </motion.div>

// //           {/* Form Section */}
// //           <motion.div
// //             initial={{ opacity: 0, x: 50 }}
// //             animate={{ opacity: 1, x: 0 }}
// //             transition={{ delay: 0.3 }}
// //             className="bg-white rounded-2xl shadow-xl p-6 sm:p-8"
// //           >
// //             <div className="mb-6">
// //               <h2 className="text-3xl font-bold text-gray-800 mb-2">
// //                 Send us a Message
// //               </h2>
// //               <p className="text-gray-600">
// //                 Fill out the form below and we'll get back to you shortly
// //               </p>
// //             </div>

// //             <form onSubmit={handleSubmit} className="space-y-5">
// //               {/* Name Field */}
// //               <div className="relative">
// //                 <label className="block text-sm font-semibold text-gray-700 mb-2">
// //                   Full Name
// //                 </label>
// //                 <div className="relative">
// //                   <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
// //                   <input
// //                     type="text"
// //                     name="name"
// //                     value={formData.name}
// //                     onChange={handleChange}
// //                     required
// //                     className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors duration-300"
// //                     placeholder="John Doe"
// //                   />
// //                 </div>
// //               </div>

// //               {/* Email Field */}
// //               <div className="relative">
// //                 <label className="block text-sm font-semibold text-gray-700 mb-2">
// //                   Email Address
// //                 </label>
// //                 <div className="relative">
// //                   <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
// //                   <input
// //                     type="email"
// //                     name="email"
// //                     value={formData.email}
// //                     onChange={handleChange}
// //                     required
// //                     className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors duration-300"
// //                     placeholder="john@example.com"
// //                   />
// //                 </div>
// //               </div>

// //               {/* Phone Field */}
// //               <div className="relative">
// //                 <label className="block text-sm font-semibold text-gray-700 mb-2">
// //                   Phone Number
// //                 </label>
// //                 <div className="relative">
// //                   <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
// //                   <input
// //                     type="tel"
// //                     name="phone"
// //                     value={formData.phone}
// //                     onChange={handleChange}
// //                     required
// //                     className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors duration-300"
// //                     placeholder="+91 98765 43210"
// //                   />
// //                 </div>
// //               </div>

// //               {/* Message Field */}
// //               <div className="relative">
// //                 <label className="block text-sm font-semibold text-gray-700 mb-2">
// //                   Your Message
// //                 </label>
// //                 <div className="relative">
// //                   <MessageSquare className="absolute left-3 top-4 text-gray-400 w-5 h-5" />
// //                   <textarea
// //                     name="message"
// //                     value={formData.message}
// //                     onChange={handleChange}
// //                     required
// //                     rows="4"
// //                     className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors duration-300 resize-none"
// //                     placeholder="Tell us how we can help you..."
// //                   ></textarea>
// //                 </div>
// //               </div>

// //               {/* Submit Button */}
// //               <motion.button
// //                 type="submit"
// //                 whileHover={{ scale: 1.02 }}
// //                 whileTap={{ scale: 0.98 }}
// //                 className="w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
// //               >
// //                 {formStatus === "success" ? (
// //                   <>
// //                     <CheckCircle className="w-5 h-5" />
// //                     Message Sent Successfully!
// //                   </>
// //                 ) : (
// //                   <>
// //                     <Send className="w-5 h-5" />
// //                     Send Message
// //                   </>
// //                 )}
// //               </motion.button>
// //             </form>

// //             {/* Office Hours */}
// //             <div className="mt-6 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-purple-100">
// //               <div className="flex items-center gap-2 text-purple-700">
// //                 <Clock className="w-5 h-5" />
// //                 <div>
// //                   <p className="font-semibold">Office Hours</p>
// //                   <p className="text-sm">Monday - Friday: 9:00 AM - 5:00 PM</p>
// //                   <p className="text-sm">Saturday: 9:00 AM - 1:00 PM</p>
// //                 </div>
// //               </div>
// //             </div>
// //           </motion.div>
// //         </div>

// //         {/* Additional Info Section */}
// //         <motion.div
// //           initial={{ opacity: 0, y: 50 }}
// //           animate={{ opacity: 1, y: 0 }}
// //           transition={{ delay: 0.5 }}
// //           className="mt-12 bg-white rounded-2xl shadow-xl p-8 text-center"
// //         >
// //           <h3 className="text-2xl font-bold text-gray-800 mb-4">
// //             Why Choose Saraswati Aanchal School?
// //           </h3>
// //           <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
// //             We are committed to providing quality education with a focus on
// //             holistic development. Our experienced faculty, modern
// //             infrastructure, and student-centric approach make us the ideal
// //             choice for your child's bright future.
// //           </p>
// //         </motion.div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default ContactPageSection;

// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import {
//   Mail,
//   Phone,
//   MapPin,
//   Send,
//   User,
//   MessageSquare,
//   Clock,
//   CheckCircle,
// } from "lucide-react";

// const ContactPageSection = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     message: "",
//   });
//   const [formStatus, setFormStatus] = useState(null);

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setFormStatus("success");
//     // Reset form
//     setTimeout(() => {
//       setFormData({ name: "", email: "", phone: "", message: "" });
//       setFormStatus(null);
//     }, 3000);
//   };

//   const contactInfo = [
//     {
//       icon: Mail,
//       title: "Email Us",
//       content: "info@saraswatiaanchal.edu.in",
//       link: "mailto:info@saraswatiaanchal.edu.in",
//       color: "from-blue-400 to-blue-600",
//     },
//     {
//       icon: Phone,
//       title: "Call Us",
//       content: "+91 98765 43210",
//       link: "tel:+919876543210",
//       color: "from-green-400 to-green-600",
//     },
//     {
//       icon: MapPin,
//       title: "Visit Us",
//       content:
//         "16A, RZ, 15B, Gali No. 2, Main, Sagar Pur, New Delhi, Delhi 110046",
//       link: "https://maps.google.com/?q=Saraswati+Aanchal+School+Sagar+Pur+Delhi",
//       color: "from-purple-400 to-purple-600",
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600">
//       {/* Header Section */}
//       <div className="py-12 sm:py-16 px-4">
//         <div className="max-w-7xl mx-auto text-center">
//           <motion.h1
//             initial={{ opacity: 0, y: -30 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 drop-shadow-2xl"
//           >
//             Get In Touch
//           </motion.h1>
//           <motion.p
//             initial={{ opacity: 0, y: -20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.2 }}
//             className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto"
//           >
//             Have questions? We'd love to hear from you. Send us a message and
//             we'll respond as soon as possible.
//           </motion.p>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 lg:pb-16">
//         {/* Contact Info Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//           {contactInfo.map((info, index) => {
//             const Icon = info.icon;
//             return (
//               <motion.a
//                 key={index}
//                 href={info.link}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 initial={{ opacity: 0, y: 50 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: index * 0.1 }}
//                 whileHover={{ y: -8, scale: 1.03 }}
//                 className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 p-6 cursor-pointer group border border-white/20"
//               >
//                 <div
//                   className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${info.color} flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}
//                 >
//                   <Icon className="w-8 h-8 text-white" />
//                 </div>
//                 <h3 className="text-xl font-bold text-gray-800 mb-2">
//                   {info.title}
//                 </h3>
//                 <p className="text-gray-600 text-sm leading-relaxed">
//                   {info.content}
//                 </p>
//               </motion.a>
//             );
//           })}
//         </div>

//         {/* Map and Form Section */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
//           {/* Map Section */}
//           <motion.div
//             initial={{ opacity: 0, x: -50 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ delay: 0.3 }}
//             className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden border border-white/20 lg:sticky lg:top-8"
//           >
//             <div className="h-[400px] lg:h-[600px]">
//               <iframe
//                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.1234567890123!2d77.06854731508!3d28.55338598245!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1b85e6f6f6f7%3A0x1234567890abcdef!2s16A%2C%20RZ%2C%2015B%2C%20Gali%20No.%202%2C%20Sagar%20Pur%2C%20New%20Delhi%2C%20Delhi%20110046!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
//                 width="100%"
//                 height="100%"
//                 style={{ border: 0 }}
//                 allowFullScreen=""
//                 loading="lazy"
//                 referrerPolicy="no-referrer-when-downgrade"
//                 title="Saraswati Aanchal School Location"
//               ></iframe>
//             </div>

//             {/* Map Footer Info */}
//             <div className="p-6 bg-gradient-to-r from-indigo-50 to-purple-50">
//               <div className="flex items-start gap-3">
//                 <MapPin className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
//                 <div>
//                   <h4 className="font-bold text-gray-800 mb-1">Our Location</h4>
//                   <p className="text-sm text-gray-600 leading-relaxed">
//                     Saraswati Aanchal School
//                     <br />
//                     16A, RZ, 15B, Gali No. 2, Main
//                     <br />
//                     Sagar Pur, New Delhi, Delhi 110046
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </motion.div>

//           {/* Form Section */}
//           <motion.div
//             initial={{ opacity: 0, x: 50 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ delay: 0.3 }}
//             className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl p-6 sm:p-8 border border-white/20"
//           >
//             <div className="mb-6">
//               <h2 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
//                 Send us a Message
//               </h2>
//               <p className="text-gray-600">
//                 Fill out the form below and we'll get back to you shortly
//               </p>
//             </div>

//             <form onSubmit={handleSubmit} className="space-y-5">
//               {/* Name Field */}
//               <div className="relative">
//                 <label className="block text-sm font-semibold text-gray-700 mb-2">
//                   Full Name
//                 </label>
//                 <div className="relative">
//                   <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-400 w-5 h-5" />
//                   <input
//                     type="text"
//                     name="name"
//                     value={formData.name}
//                     onChange={handleChange}
//                     required
//                     className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 focus:outline-none transition-all duration-300 bg-white"
//                     placeholder="John Doe"
//                   />
//                 </div>
//               </div>

//               {/* Email Field */}
//               <div className="relative">
//                 <label className="block text-sm font-semibold text-gray-700 mb-2">
//                   Email Address
//                 </label>
//                 <div className="relative">
//                   <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-400 w-5 h-5" />
//                   <input
//                     type="email"
//                     name="email"
//                     value={formData.email}
//                     onChange={handleChange}
//                     required
//                     className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 focus:outline-none transition-all duration-300 bg-white"
//                     placeholder="john@example.com"
//                   />
//                 </div>
//               </div>

//               {/* Phone Field */}
//               <div className="relative">
//                 <label className="block text-sm font-semibold text-gray-700 mb-2">
//                   Phone Number
//                 </label>
//                 <div className="relative">
//                   <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-400 w-5 h-5" />
//                   <input
//                     type="tel"
//                     name="phone"
//                     value={formData.phone}
//                     onChange={handleChange}
//                     required
//                     className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 focus:outline-none transition-all duration-300 bg-white"
//                     placeholder="+91 98765 43210"
//                   />
//                 </div>
//               </div>

//               {/* Message Field */}
//               <div className="relative">
//                 <label className="block text-sm font-semibold text-gray-700 mb-2">
//                   Your Message
//                 </label>
//                 <div className="relative">
//                   <MessageSquare className="absolute left-3 top-4 text-purple-400 w-5 h-5" />
//                   <textarea
//                     name="message"
//                     value={formData.message}
//                     onChange={handleChange}
//                     required
//                     rows="4"
//                     className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 focus:outline-none transition-all duration-300 resize-none bg-white"
//                     placeholder="Tell us how we can help you..."
//                   ></textarea>
//                 </div>
//               </div>

//               {/* Submit Button */}
//               <motion.button
//                 type="submit"
//                 whileHover={{
//                   scale: 1.02,
//                   boxShadow: "0 20px 40px rgba(139, 92, 246, 0.3)",
//                 }}
//                 whileTap={{ scale: 0.98 }}
//                 className="w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-bold py-4 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2"
//               >
//                 {formStatus === "success" ? (
//                   <>
//                     <CheckCircle className="w-5 h-5" />
//                     Message Sent Successfully!
//                   </>
//                 ) : (
//                   <>
//                     <Send className="w-5 h-5" />
//                     Send Message
//                   </>
//                 )}
//               </motion.button>
//             </form>

//             {/* Office Hours */}
//             <div className="mt-6 p-5 bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 rounded-xl border-2 border-purple-100">
//               <div className="flex items-start gap-3 text-purple-700">
//                 <Clock className="w-6 h-6 flex-shrink-0 mt-1" />
//                 <div>
//                   <p className="font-bold text-lg mb-1">Office Hours</p>
//                   <p className="text-sm">Monday - Friday: 9:00 AM - 5:00 PM</p>
//                   <p className="text-sm">Saturday: 9:00 AM - 1:00 PM</p>
//                   <p className="text-sm font-semibold mt-2">Sunday: Closed</p>
//                 </div>
//               </div>
//             </div>
//           </motion.div>
//         </div>

//         {/* Additional Info Section */}
//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.5 }}
//           className="mt-12 bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl p-8 text-center border border-white/20"
//         >
//           <h3 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
//             Why Choose Saraswati Aanchal School?
//           </h3>
//           <p className="text-gray-700 max-w-3xl mx-auto leading-relaxed">
//             We are committed to providing quality education with a focus on
//             holistic development. Our experienced faculty, modern
//             infrastructure, and student-centric approach make us the ideal
//             choice for your child's bright future.
//           </p>
//         </motion.div>
//       </div>
//     </div>
//   );
// };

// export default ContactPageSection;

// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import {
//   Mail,
//   Phone,
//   MapPin,
//   Send,
//   User,
//   MessageSquare,
//   Github,
//   Linkedin,
//   Twitter,
//   Instagram,
//   Facebook,
//   Youtube,
// } from "lucide-react";

// const ContactPageSection = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     subject: "",
//     message: "",
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Form submitted:", formData);
//     // Reset form
//     setFormData({ name: "", email: "", subject: "", message: "" });
//   };

//   const contactInfo = [
//     {
//       icon: Mail,
//       title: "Email",
//       content: "sas.sagarpur@yahoo.com",
//       link: "mailto:sas.sagarpur@yahoo.com",
//     },
//     {
//       icon: Phone,
//       title: "Phone",
//       content: "011-43055353, 8800190517",
//       link: "tel:011-43055353",
//     },
//     {
//       icon: MapPin,
//       title: "Location",
//       content:
//         "16A, RZ, 15B, Gali No. 2, Main, Sagar Pur, New Delhi, Delhi 110046",
//       link: "#map",
//     },
//   ];

//   const socialLinks = [
//     // { icon: Github, link: "#" },
//     // { icon: Linkedin, link: "#" },
//     // { icon: Twitter, link: "#" },
//     { icon: Facebook, link: "#" },
//     { icon: Youtube, link: "#" },
//     { icon: Instagram, link: "#" },
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-purple-800 relative overflow-hidden">
//       {/* Animated Background Elements */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
//         <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
//       </div>

//       <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: -30 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-center mb-16"
//         >
//           <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-4">
//             Get In{" "}
//             <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
//               Touch
//             </span>
//           </h1>
//           <p className="text-lg text-purple-200 max-w-2xl mx-auto">
//             Let's discuss your project and bring your ideas to life. I'm always
//             excited to work on new challenges.
//           </p>
//         </motion.div>

//         {/* Main Content Grid */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
//           {/* Left Side - Contact Info */}
//           <motion.div
//             initial={{ opacity: 0, x: -50 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ delay: 0.2 }}
//             className="space-y-8"
//           >
//             <div>
//               <h2 className="text-3xl font-bold text-white mb-4">
//                 Let's Connect
//               </h2>
//               <p className="text-purple-200 leading-relaxed">
//                 Ready to start your next project? Drop me a line and let's
//                 create something amazing together.
//               </p>
//             </div>

//             {/* Contact Cards */}
//             <div className="space-y-4">
//               {contactInfo.map((info, index) => {
//                 const Icon = info.icon;
//                 return (
//                   <motion.a
//                     key={index}
//                     href={info.link}
//                     initial={{ opacity: 0, x: -30 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ delay: 0.3 + index * 0.1 }}
//                     whileHover={{ x: 10 }}
//                     className="flex items-center gap-4 p-5 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 hover:border-purple-400/50 transition-all duration-300 group"
//                   >
//                     <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
//                       <Icon className="w-7 h-7 text-white" />
//                     </div>
//                     <div className="flex-1">
//                       <p className="text-sm text-purple-300 font-medium">
//                         {info.title}
//                       </p>
//                       <p className="text-white font-medium break-all">
//                         {info.content}
//                       </p>
//                     </div>
//                   </motion.a>
//                 );
//               })}
//             </div>

//             {/* Social Links */}
//             <div>
//               <h3 className="text-white font-bold mb-4">Follow Me</h3>
//               <div className="flex gap-4">
//                 {socialLinks.map((social, index) => {
//                   const Icon = social.icon;
//                   return (
//                     <motion.a
//                       key={index}
//                       href={social.link}
//                       whileHover={{ y: -5, scale: 1.1 }}
//                       whileTap={{ scale: 0.95 }}
//                       className="w-12 h-12 rounded-xl bg-white/5 backdrop-blur-lg border border-white/10 hover:border-purple-400/50 flex items-center justify-center text-purple-300 hover:text-white transition-all duration-300"
//                     >
//                       <Icon className="w-5 h-5" />
//                     </motion.a>
//                   );
//                 })}
//               </div>
//             </div>
//           </motion.div>

//           {/* Right Side - Contact Form */}
//           <motion.div
//             initial={{ opacity: 0, x: 50 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ delay: 0.2 }}
//             className="bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-white/10"
//           >
//             <h2 className="text-3xl font-bold text-white mb-6">Send Message</h2>

//             <form onSubmit={handleSubmit} className="space-y-5">
//               {/* Name and Email Row */}
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 {/* Name Field */}
//                 <div className="relative">
//                   <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
//                     <User className="w-5 h-5 text-purple-400" />
//                   </div>
//                   <input
//                     type="text"
//                     name="name"
//                     value={formData.name}
//                     onChange={handleChange}
//                     placeholder="Your Name"
//                     required
//                     className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-purple-300/50 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-400/20 transition-all duration-300"
//                   />
//                 </div>

//                 {/* Email Field */}
//                 <div className="relative">
//                   <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
//                     <Mail className="w-5 h-5 text-purple-400" />
//                   </div>
//                   <input
//                     type="email"
//                     name="email"
//                     value={formData.email}
//                     onChange={handleChange}
//                     placeholder="Your Email"
//                     required
//                     className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-purple-300/50 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-400/20 transition-all duration-300"
//                   />
//                 </div>
//               </div>

//               {/* Subject Field */}
//               <div className="relative">
//                 <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
//                   <MessageSquare className="w-5 h-5 text-purple-400" />
//                 </div>
//                 <input
//                   type="text"
//                   name="subject"
//                   value={formData.subject}
//                   onChange={handleChange}
//                   placeholder="Subject"
//                   required
//                   className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-purple-300/50 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-400/20 transition-all duration-300"
//                 />
//               </div>

//               {/* Message Field */}
//               <div className="relative">
//                 <div className="absolute top-4 left-4 pointer-events-none">
//                   <MessageSquare className="w-5 h-5 text-purple-400" />
//                 </div>
//                 <textarea
//                   name="message"
//                   value={formData.message}
//                   onChange={handleChange}
//                   placeholder="Your Message"
//                   required
//                   rows="5"
//                   className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-purple-300/50 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-400/20 transition-all duration-300 resize-none"
//                 ></textarea>
//               </div>

//               {/* Submit Button */}
//               <motion.button
//                 type="submit"
//                 whileHover={{ scale: 1.02 }}
//                 whileTap={{ scale: 0.98 }}
//                 className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
//               >
//                 <Send className="w-5 h-5" />
//                 Send Message
//               </motion.button>
//             </form>
//           </motion.div>
//         </div>

//         {/* Map Section */}
//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.4 }}
//           id="map"
//           className="bg-white/5 backdrop-blur-lg rounded-3xl overflow-hidden border border-white/10"
//         >
//           <div className="h-[400px] lg:h-[500px]">
//             <iframe
//               src="https://www.google.com/maps/embed/v1/place?key=AIzaSyCt1265A4qvZy9HKUeA8J15AOC4SrCyZe4&q=Saraswati Aanchal School, 16A/15B, Street Number 2, Main Sagar Pur, New Delhi-110046"
//               width="100%"
//               height="100%"
//               style={{ border: 0 }}
//               allowFullScreen=""
//               loading="lazy"
//               referrerPolicy="no-referrer-when-downgrade"
//               title="Saraswati Aanchal School Location"
//               className="grayscale hover:grayscale-0 transition-all duration-500"
//             ></iframe>
//           </div>
//         </motion.div>
//       </div>
//     </div>
//   );
// };

// export default ContactPageSection;

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { useState } from "react";

import { toast } from "sonner";

export default function Contact() {
  const [formData, setFormData] = useState({
    Name: "",
    Email: "",
    Phone: "",
    Message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axiosInstance.post("/api/contact", formData);

      if (res.data.success) {
        toast.success(
          "We appreciate you contacting us. Our support team will get back to you within 24 working hours to assist you further.",
          {
            duration: 5000,
          },
        );

        setFormData({
          Name: "",
          Email: "",
          Phone: "",
          Message: "",
        });
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-gradient-to-b from-slate-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
            Contact Us
          </h1>
          <p className="text-gray-600 max-w-xl">
            Paragraph related here comes.
          </p>
        </motion.div>

        {/* CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* CONTACT FORM */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Send us a message
            </h2>

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 sm:grid-cols-2 gap-5"
            >
              <Input
                label="Full Name"
                placeholder="Jane Doe"
                name="Name"
                value={formData.Name}
                onChange={handleChange}
              />
              <Input
                label="Email"
                placeholder="you@school.edu"
                name="Email"
                value={formData.Email}
                onChange={handleChange}
              />
              <Input
                label="Phone"
                placeholder="+91 7048944596"
                name="Phone"
                value={formData.Phone}
                onChange={handleChange}
              />

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  rows="4"
                  name="Message"
                  value={formData.Message}
                  onChange={handleChange}
                  placeholder="How can we help?"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-700 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2 pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-lg bg-gradient-to-r from-indigo-500 to-blue-500 py-3 text-white font-semibold hover:opacity-90 transition"
                >
                  {loading ? "Sending..." : "Submit"}
                </button>
              </div>
            </form>
          </motion.div>

          {/* CONTACT INFO */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 flex flex-col gap-6"
          >
            <h2 className="text-xl font-semibold text-gray-900">
              Get in touch
            </h2>

            <InfoItem
              icon={<Mail size={18} />}
              text="sales@smartcloudschool.com"
            />
            <InfoItem
              icon={<Mail size={18} />}
              text="contact@smartcloudschool.com"
            />
            <InfoItem icon={<Phone size={18} />} text="+91 7048944596" />
            <InfoItem
              icon={<MapPin size={18} />}
              text="OFFICE, 174, Dabri - Palam Rd, opp. SHIV VANI SCHOOL, Block A 1, Vijay Enclave, Mahavir Enclave, New Delhi, Delhi, 110045"
            />
            <InfoItem
              icon={<Clock size={18} />}
              text="Mon–Sat, 9:30 AM – 6:30 PM IST"
            />

            <div className="mt-4 overflow-hidden rounded-xl border">
              <iframe
                title="map"
                src="https://maps.google.com/maps?q=Mahavir%20Enclave%20Delhi&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="w-full h-56 border-0"
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ================== SMALL COMPONENTS ================== */

function Input({ label, placeholder, name, value, onChange }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <input
        type="text"
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-700 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
      />
    </div>
  );
}

function InfoItem({ icon, text }) {
  return (
    <div className="flex items-start gap-3 text-gray-700">
      <div className="mt-1 text-indigo-600">{icon}</div>
      <p className="text-sm leading-relaxed">{text}</p>
    </div>
  );
}

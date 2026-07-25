import React, { useState } from "react";
import { motion } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import img1 from "../assets/picture1-100x196.jpeg";
import img2 from "../assets/picture2-100x89.jpg";
const ParentsTestimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Sh. Rahul Kumar",
      relation: "F/O Rishit Kumar (Class VI)",
      image: img1,
      testimonial: [
        "I would like to take this opportunity to thank all the teachers of Saraswati Aanchal School, Sagarpur branch for the efforts they are putting together to teach our children.",
        "I really appreciate that their focus is not just on finishing the syllabus but also ensuring that each & every child is learning properly. The kids are also enjoying Co-Curriculum activities which are taking place along with the academic subjects. The School is also making sure that students do Yoga, Dance, Art & Craft & sports activities etc. to reduce their stress levels. This is really commendable.",
        "During Lockdown, it was a difficult time for all of us, but the school ensured that learning doesn't stop. Once again thanks to the team SAS.",
        "The secret of success of an institution lies in a good leadership and Administration. So, A special thanks to Principal Mrs. Geeta Tanwar Ma'am & the Sr. co-ordinator Mrs. Madhumita Ma'am for taking care of all our needs as a parents. I have only one suggestion that the school's UDTE App should be kept updated.",
      ],
    },
    {
      id: 2,
      name: "Sh. Amit Thakur",
      relation: "F/O Shanaya Thakur (Class 1st)",
      image: img2,
      testimonial: [
        "As the name bears historical witness, SAS truly signifies wealth of knowledge and acts as an extraordinary growth catalyst. My experience at SAS has been exceptional. The teachers are truly investing in my children's education and their growth with their innovative ways of learning.",
        "Adjustments are made as needed to meet the pre-requisites of the students. Their leveled learning has enabled my children to gain confidence in their learning abilities.",
        "The administration is open-minded and thinks outside of the box to make a successful educational experience for the students. SAS is profoundly known for teaching value lessons, communication and extra-curricular activities.",
        "Worth recommend to all those parents who believe in quality learning and significant growth for their children.",
      ],
    },
  ];

  const handlePrevious = () => {
    setCurrentTestimonial((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1,
    );
  };

  const handleNext = () => {
    setCurrentTestimonial((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1,
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-200 via-yellow-300 to-amber-300 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-blue-900 mb-4 drop-shadow-lg">
            Parents Testimonials
          </h1>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "10rem" }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1.5 bg-gradient-to-r from-blue-600 via-blue-800 to-blue-900 mx-auto rounded-full"
          />

          {/* Decorative Stars */}
          <div className="flex justify-center gap-2 mt-6">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <Star className="w-6 h-6 text-amber-500 fill-amber-500" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Testimonials Container */}
        <div className="relative">
          {/* Navigation Buttons */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handlePrevious}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:-translate-x-12 z-10 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white shadow-xl flex items-center justify-center text-blue-900 hover:bg-blue-50 transition-colors duration-300"
          >
            <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-12 z-10 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white shadow-xl flex items-center justify-center text-blue-900 hover:bg-blue-50 transition-colors duration-300"
          >
            <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7" />
          </motion.button>

          {/* Testimonial Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="relative"
              >
                {/* Card */}
                <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 relative overflow-hidden min-h-[500px] sm:min-h-[550px] flex flex-col">
                  {/* Quote Icon */}
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.5, type: "spring" }}
                    className="absolute top-4 right-4 sm:top-6 sm:right-6 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center opacity-50"
                  >
                    <Quote className="w-8 h-8 sm:w-10 sm:h-10 text-blue-600" />
                  </motion.div>

                  {/* Testimonial Text */}
                  <div className="flex-1 mb-6">
                    {testimonial.testimonial.map((paragraph, idx) => (
                      <motion.p
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 + idx * 0.1 }}
                        className="text-gray-700 leading-relaxed mb-4 text-sm sm:text-base"
                      >
                        {paragraph}
                      </motion.p>
                    ))}
                  </div>

                  {/* Author Info */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                    className="flex items-center gap-4 pt-4 border-t-2 border-blue-100 mt-auto"
                  >
                    {/* Avatar */}
                    <div className="relative">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden ring-4 ring-blue-200 shadow-lg">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gradient-to-br from-green-400 to-green-600 border-2 border-white flex items-center justify-center">
                        <svg
                          className="w-3 h-3 sm:w-4 sm:h-4 text-white"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    </div>

                    {/* Name and Relation */}
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-blue-900">
                        {testimonial.name}
                      </h3>
                      <p className="text-sm sm:text-base text-gray-600">
                        {testimonial.relation}
                      </p>
                    </div>
                  </motion.div>

                  {/* Decorative corner elements */}
                  <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-blue-100/50 to-transparent rounded-br-full" />
                  <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-amber-100/50 to-transparent rounded-tl-full" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.2 }}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentTestimonial === index
                    ? "bg-blue-900 w-8"
                    : "bg-blue-300 hover:bg-blue-400"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-white/70 backdrop-blur-sm px-6 py-4 rounded-full shadow-lg">
            <Quote className="w-5 h-5 text-blue-600" />
            <p className="text-blue-900 font-semibold text-sm sm:text-base">
              Trusted by parents who care about quality education
            </p>
            <Quote className="w-5 h-5 text-blue-600 rotate-180" />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ParentsTestimonials;

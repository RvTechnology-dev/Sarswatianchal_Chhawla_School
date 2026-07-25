import React, { useState } from "react";
import { motion } from "framer-motion";
import { Trophy, BookOpen, Users, Sparkles } from "lucide-react";
import img1 from "../assets/sports-596x395.jpg";
import img2 from "../assets/educational-816x612.jpg";
import img3 from "../assets/social-596x395.jpg";
import img4 from "../assets/other-activities-1075x1201.jpg";
const Activities = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const activities = [
    {
      id: 1,
      title: "Sports",
      image: img1,
      icon: Trophy,
      description: "Physical activities and competitive sports",
      color: "from-blue-400 to-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      id: 2,
      title: "Educational",
      image: img2,
      icon: BookOpen,
      description: "Learning and academic excellence",
      color: "from-green-400 to-green-600",
      bgColor: "bg-green-100",
    },
    {
      id: 3,
      title: "Social",
      image: img3,
      icon: Users,
      description: "Cultural events and celebrations",
      color: "from-purple-400 to-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      id: 4,
      title: "Beyond the Classroom",
      image: img4,
      icon: Sparkles,
      description: "Creative and extracurricular activities",
      color: "from-orange-400 to-orange-600",
      bgColor: "bg-orange-100",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-100 to-red-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-blue-900 mb-4 drop-shadow-lg">
            Activities
          </h1>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "8rem" }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mx-auto rounded-full"
          />
        </motion.div>

        {/* Activity Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {activities.map((activity, index) => {
            const Icon = activity.icon;
            return (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                onMouseEnter={() => setHoveredCard(activity.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className="group relative"
              >
                {/* Card Container */}
                <div className="relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                  {/* Image Container */}
                  <div className="relative h-64 sm:h-72 overflow-hidden">
                    <img
                      src={activity.image}
                      alt={activity.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />

                    {/* Icon Badge */}
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: index * 0.15 + 0.3, type: "spring" }}
                      className={`absolute top-4 right-4 w-12 h-12 rounded-full bg-gradient-to-br ${activity.color} flex items-center justify-center shadow-lg`}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </motion.div>

                    {/* Hover Overlay Effect */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: hoveredCard === activity.id ? 1 : 0 }}
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-center justify-center"
                    >
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{
                          scale: hoveredCard === activity.id ? 1 : 0.8,
                          opacity: hoveredCard === activity.id ? 1 : 0,
                        }}
                        className="text-center px-4"
                      >
                        <p className="text-white text-sm font-medium">
                          {activity.description}
                        </p>
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Title Section */}
                  <div className={`${activity.bgColor} py-5 px-6 relative`}>
                    <h3 className="text-xl sm:text-2xl font-bold text-blue-900 text-center">
                      {activity.title}
                    </h3>

                    {/* Decorative bottom border */}
                    <motion.div
                      initial={{ width: "0%" }}
                      animate={{
                        width: hoveredCard === activity.id ? "100%" : "40%",
                      }}
                      className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 h-1 bg-gradient-to-r ${activity.color} rounded-full transition-all duration-500`}
                    />
                  </div>

                  {/* Card Border Glow Effect */}
                  <div
                    className={`absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-opacity-100 transition-all duration-500 pointer-events-none bg-gradient-to-br ${activity.color} opacity-0 group-hover:opacity-20`}
                  />
                </div>

                {/* Floating particles effect on hover */}
                {hoveredCard === activity.id && (
                  <div className="absolute inset-0 pointer-events-none">
                    {[...Array(6)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ y: 0, opacity: 1 }}
                        animate={{
                          y: -100,
                          opacity: 0,
                          x: Math.random() * 40 - 20,
                        }}
                        transition={{
                          duration: 1.5,
                          delay: i * 0.1,
                          repeat: Infinity,
                        }}
                        className={`absolute bottom-0 left-1/2 w-2 h-2 rounded-full bg-gradient-to-br ${activity.color}`}
                        style={{
                          left: `${20 + i * 12}%`,
                        }}
                      />
                    ))}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Decorative Element */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center space-x-2 bg-white/50 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg">
            <Sparkles className="w-5 h-5 text-purple-600" />
            <p className="text-blue-900 font-semibold">
              Empowering Students Through Diverse Activities
            </p>
            <Sparkles className="w-5 h-5 text-purple-600" />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Activities;

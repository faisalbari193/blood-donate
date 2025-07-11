import React from "react";
import { Heart, Users, Clock, Shield } from "lucide-react"; // Icons

const features = [
  {
    icon: <Heart className="text-red-500 w-8 h-8" />,
    title: "Save Lives",
    description:
      "Every donation can save up to 3 lives. Be a hero in someone's story.",
  },
  {
    icon: <Users className="text-red-500 w-8 h-8" />,
    title: "Join Community",
    description:
      "Connect with thousands of donors and volunteers in your area.",
  },
  {
    icon: <Clock className="text-red-500 w-8 h-8" />,
    title: "Quick Process",
    description:
      "Simple registration and donation process that takes just minutes.",
  },
  {
    icon: <Shield className="text-red-500 w-8 h-8" />,
    title: "Safe & Secure",
    description:
      "All donations are processed through certified medical facilities.",
  },
];

const WhyChooseUs = () => {
  return (
    <div className="bg-base-100 py-12 px-4 text-center">
      <h2 className="text-3xl font-bold mb-2 text-neutral">
        Why Choose LifeShare?
      </h2>
      <p className="text-gray-500 max-w-xl mx-auto mb-10">
        We make blood donation simple, safe, and impactful. Join our community
        of life-savers today.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow hover:shadow-lg p-6 transition duration-300 border"
          >
            <div className="bg-red-100 rounded-lg w-12 h-12 flex items-center justify-center mx-auto mb-4">
              {feature.icon}
            </div>
            <h3 className="text-lg font-semibold text-neutral">
              {feature.title}
            </h3>
            <p className="text-sm text-gray-600 mt-2">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhyChooseUs;

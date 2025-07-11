import React, { useEffect, useState } from "react";

const carouselItems = [
  {
    id: 1,
    title: "Donate Blood, Save Lives",
    subtitle: "Your blood donation can save up to three lives.",
    bg: "from-red-600 to-red-800",
  },
  {
    id: 2,
    title: "Be a Hero Today",
    subtitle: "Join thousands of lifesavers across the country.",
    bg: "from-rose-700 to-red-900",
  },
  {
    id: 3,
    title: "Every Drop Counts",
    subtitle: "Help hospitals maintain a stable blood supply.",
    bg: "from-red-700 to-pink-800",
  },
];

const Banner = () => {
  const [current, setCurrent] = useState(0);

  // Update current index every 5 seconds to slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % carouselItems.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`bg-gradient-to-r ${carouselItems[current].bg} text-white py-20 px-4 text-center transition-colors duration-700`}
    >
      <h1 className="text-3xl md:text-6xl font-bold mb-6 min-h-[4rem]">
        {carouselItems[current].title}
      </h1>
      <p className="text-lg md:text-xl max-w-2xl mx-auto min-h-[3rem]">
        {carouselItems[current].subtitle}
      </p>
    </div>
  );
};

export default Banner;

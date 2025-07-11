import React from "react";
import CountUp from "react-countup";

const stats = [
  { value: 12000, label: "Lives Saved" },
  { value: 5000, label: "Active Donors" },
  { value: 150, label: "Blood Banks" },
  { value: 50, label: "Cities Covered" },
];

const StatsCounter = () => {
  return (
    <div className="bg-white py-10 mt-4">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="p-4">
              <h2 className="text-3xl font-bold text-red-600">
                <CountUp end={stat.value} duration={2.5} separator="," />+
              </h2>
              <p className="text-gray-600 text-base mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatsCounter;

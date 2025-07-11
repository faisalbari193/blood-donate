import React from "react";
import { BiSolidDonateBlood } from "react-icons/bi";
const Footer = () => {
  return (
    <footer className="p-10 bg-blue-950 text-white">
      <div className="max-w-7xl mx-auto text-center">
        {/* Centered Logo and Description */}
        <div className="flex flex-col items-center justify-center">
          <div className="flex items-center justify-center gap-2">
            <span className="font-bold text-xl flex items-center gap-1">
              Life <BiSolidDonateBlood className="text-red-600" /> Share
            </span>
          </div>
          <p className="mt-4 text-sm max-w-md">
            Connecting blood donors with those in need. Every donation saves
            lives.
          </p>
        </div>
      </div>

      <div className="divider my-6"></div>

      <div className="text-center text-sm">
        © 2024 LifeShare. All rights reserved. Saving lives through blood
        donation.
      </div>
    </footer>
  );
};

export default Footer;

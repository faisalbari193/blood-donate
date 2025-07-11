import React from "react";
import { Phone, Mail, MapPin } from "lucide-react";

const ContactUs = () => {
  return (
    <div className="py-12 px-4 bg-base-100">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* Left - Contact Info */}
        <div>
          <h2 className="text-3xl font-bold mb-4 text-neutral">Contact Us</h2>
          <p className="text-gray-600 mb-6">
            Have questions or need help? We're here to assist you 24/7.
          </p>
          <ul className="space-y-4 text-gray-700">
            <li className="flex items-center space-x-3">
              <Phone className="text-red-500 w-5 h-5" />
              <span>+880 1734-567890</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail className="text-red-500 w-5 h-5" />
              <span>info@lifeshare.com</span>
            </li>
            <li className="flex items-center space-x-3">
              <MapPin className="text-red-500 w-5 h-5" />
              <span>123 Health Street, Dhaka, Bangladesh</span>
            </li>
          </ul>
        </div>

        {/* Right - Contact Form */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-xl font-semibold mb-4">Send us a Message</h3>
          <form className="space-y-4">
            <div>
              <label className="label">
                <span className="label-text">Name</span>
              </label>
              <input
                type="text"
                placeholder="Your name"
                className="input input-bordered w-full"
              />
            </div>
            <div>
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                placeholder="Your email"
                className="input input-bordered w-full"
              />
            </div>
            <div>
              <label className="label">
                <span className="label-text">Message</span>
              </label>
              <textarea
                placeholder="Your message"
                className="textarea textarea-bordered w-full h-28"
              />
            </div>
            <button type="submit" className="btn bg-red-600 w-full text-white">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;

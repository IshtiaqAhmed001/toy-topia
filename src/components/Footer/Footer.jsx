import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-primary text-white py-12 mt-16">
      <div className="container mx-auto w-11/12 grid grid-cols-1 md:grid-cols-5 gap-8">
        {/* About / Logo */}
        <div className="space-y-4 col-span-2">
          <h2 className="text-2xl font-bold">ToyTopia</h2>
          <p className="text-gray-200 w-full md:w-6/7">
            Your one-stop shop for fun and educational toys for kids of all
            ages. Explore our wide range of interactive toys, musical
            instruments, and learning kits designed to spark creativity and joy.
          </p>
        </div>

        {/* Explore / Categories */}
        <div className="space-y-2 col-span-1">
          <h3 className="text-xl font-semibold mb-2">Explore</h3>
          <ul className="space-y-1">
            <li>
              <a href="#" className="hover:underline">
                Musical Toys
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Educational Kits
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Puzzles
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Outdoor Toys
              </a>
            </li>
          </ul>
        </div>

        {/* Customer Support */}
        <div className="space-y-2 col-span-1">
          <h3 className="text-xl font-semibold mb-2">Customer Support</h3>
          <ul className="space-y-1">
            <li>
              <a href="#" className="hover:underline">
                FAQ
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Shipping Info
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Returns & Exchanges
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="space-y-2 col-span-1">
          <h3 className="text-xl font-semibold mb-2">Follow Us</h3>
          <p className="text-gray-200">
            Stay connected with us for the latest updates and promotions.
          </p>
          <div className="flex gap-4 mt-2">
            <a
              href="#"
              target="_blank"
              rel="noreferrer"
              className="hover:text-gray-300"
            >
              <FaFacebookF size={20} />
            </a>
            <a
              href="#"
              target="_blank"
              rel="noreferrer"
              className="hover:text-gray-300"
            >
              <FaInstagram size={20} />
            </a>
            <a
              href="#"
              target="_blank"
              rel="noreferrer"
              className="hover:text-gray-300"
            >
              <FaTwitter size={20} />
            </a>
            <a
              href="#"
              target="_blank"
              rel="noreferrer"
              className="hover:text-gray-300"
            >
              <FaLinkedinIn size={20} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-300 mt-10 pt-6 text-center text-gray-200 text-sm">
        &copy; 2025 ToyTopia. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;

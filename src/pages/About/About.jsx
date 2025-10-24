import React from 'react';
import { FaStar, FaGift, FaSmile, FaGlobe } from "react-icons/fa";


const About = () => {
  document.title = "ToyTopia | About";
    return (
      <div className="w-11/12 mx-auto py-12 space-y-16">
       
        <div className="bg-primary text-white rounded-lg p-10 text-center shadow-lg">
          <h1 className="text-4xl font-bold mb-4">Welcome to ToyTopia!</h1>
          <p className="text-lg md:text-xl">
            The ultimate destination for fun, educational, and creative toys for
            kids of all ages.
          </p>
        </div>

     
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold text-primary">About Us</h2>
          <p className="text-gray-700 text-lg md:text-base">
            At ToyTopia, we believe in sparking creativity, learning, and joy
            through high-quality toys. Our carefully curated collection ensures
            every child finds something exciting, safe, and educational. From
            musical instruments to puzzles and interactive playsets, ToyTopia
            has it all.
          </p>
        </div>

        {/* Our Mission */}
        <div className="bg-base-100 rounded-lg shadow-lg p-8 flex justify-between flex-col md:flex-row gap-8 items-center">
          <div className="">
            <h3 className="text-2xl font-bold mb-4 text-primary">Our Mission</h3>
            <p className="text-gray-700">
              To provide children with engaging, safe, and educational toys that
              inspire creativity and learning while keeping the fun alive.
            </p>
          </div>
          <div className=" text-center">
            <FaSmile size={80} className="text-primary mx-auto" />
          </div>
        </div>

        {/* What We Offer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-base-100 p-6 rounded-lg shadow-lg space-y-4">
            <FaGift size={40} className="text-primary mx-auto" />
            <h4 className="text-xl font-bold">Interactive Toys</h4>
            <p className="text-gray-700">
              Musical sets, playsets, and engaging toys that promote creativity
              and fun.
            </p>
          </div>
          <div className="bg-base-100 p-6 rounded-lg shadow-lg space-y-4">
            <FaStar size={40} className="text-primary mx-auto" />
            <h4 className="text-xl font-bold">Educational Kits</h4>
            <p className="text-gray-700">
              Learning kits, puzzles, and STEM toys designed to make learning
              exciting.
            </p>
          </div>
          <div className="bg-base-100 p-6 rounded-lg shadow-lg space-y-4">
            <FaGlobe size={40} className="text-primary mx-auto" />
            <h4 className="text-xl font-bold">Safe & Certified</h4>
            <p className="text-gray-700">
              All our toys are carefully selected, non-toxic, and meet safety
              standards.
            </p>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="bg-primary text-white rounded-lg p-8 shadow-lg text-center space-y-4">
          <h3 className="text-3xl font-bold">Why Choose ToyTopia?</h3>
          <p className="text-lg">
            We combine quality, safety, and fun in every toy. Our collection is
            designed to delight kids while giving parents peace of mind.
          </p>
        </div>
      </div>
    );
};

export default About;
import React from "react";
import { FaShieldAlt, FaTruck, FaSmile, FaStar } from "react-icons/fa";

const ShopBenefits = () => {
  const benefits = [
    {
      icon: <FaShieldAlt size={40} className="text-primary mx-auto" />,
      title: "Safe & Certified",
      desc: "All toys are non-toxic and meet safety standards.",
    },
    {
      icon: <FaTruck size={40} className="text-primary mx-auto" />,
      title: "Fast Shipping",
      desc: "Quick delivery so your kids can start playing sooner.",
    },
    {
      icon: <FaSmile size={40} className="text-primary mx-auto" />,
      title: "Happy Customers",
      desc: "Thousands of happy kids and parents around the world.",
    },
    {
      icon: <FaStar size={40} className="text-primary mx-auto" />,
      title: "High Quality",
      desc: "Only premium quality toys for long-lasting fun.",
    },
  ];

  return (
    <section className="py-12">
      <h2 className="text-3xl font-semibold text-primary text-center mb-8">
        Why Shop With Us?
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-11/12 mx-auto text-center">
        {benefits.map((item, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
          >
            {item.icon}
            <h3 className="font-semibold text-xl mt-4">{item.title}</h3>
            <p className="text-gray-600 mt-2">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ShopBenefits;

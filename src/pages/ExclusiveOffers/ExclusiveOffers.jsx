import React from "react";
import { FaGift, FaTags, FaStar } from "react-icons/fa";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

const ExclusiveOffers = () => {
  document.title = "ToyTopia | Members Area";

  const offers = [
    {
      id: 1,
      title: "20% Off on All Building Blocks",
      description: "Limited time offer on Lego and Mega Bloks sets.",
      icon: <FaGift className="text-yellow-400 w-10 h-10" />,
      color: "bg-yellow-100",
    },
    {
      id: 2,
      title: "Buy 1 Get 1 Free - Plush Toys",
      description: "Grab a soft friend for yourself and one for a loved one!",
      icon: <FaTags className="text-pink-400 w-10 h-10" />,
      color: "bg-pink-100",
    },
    {
      id: 3,
      title: "Exclusive New Release: SuperCar Racer",
      description: "Be the first to try our latest high-speed toy car.",
      icon: <FaStar className="text-purple-400 w-10 h-10" />,
      color: "bg-purple-100",
    },
  ];

  return (
    <div>
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-purple-600 text-white py-16 text-center rounded-b-3xl shadow-lg">
        <h1 className="text-5xl font-bold mb-4">Members Exclusive Offers</h1>
        <p className="text-lg max-w-xl mx-auto">
          Special deals, discounts, and new arrivals only for our registered
          users. Explore and grab your favorite toys now!
        </p>
      </section>

      {/* Offers Grid */}
      <main className="w-11/12 mx-auto py-20">
        <div className="grid md:grid-cols-3 gap-10">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className={`p-6 rounded-2xl shadow-lg flex flex-col items-center text-center hover:scale-105 transition-transform duration-300 ${offer.color}`}
            >
              <div className="mb-4">{offer.icon}</div>
              <h2 className="text-2xl font-semibold text-gray-800">
                {offer.title}
              </h2>
              <p className="text-gray-700 mt-2">{offer.description}</p>
              <button className="btn btn-primary btn-md mt-6 w-full">
                Grab Offer
              </button>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ExclusiveOffers;

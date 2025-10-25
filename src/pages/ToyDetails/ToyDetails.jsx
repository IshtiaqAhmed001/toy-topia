import React from "react";
import { useLoaderData, useParams } from "react-router";
import {
  FaStar,
  FaDollarSign,
  FaBoxOpen,
  FaEnvelope,
  FaUser,
} from "react-icons/fa";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import { toast } from "react-toastify";

const ToyDetails = () => {
  document.title = "ToyTopia | Details";

  const { id } = useParams();
  const allToys = useLoaderData();
  const toy = allToys.find((toy) => toy.toyId == id);

  const {
    toyName,
    sellerName,
    sellerEmail,
    price,
    rating,
    availableQuantity,
    description,
    pictureURL,
    subCategory,
  } = toy;

  const renderStars = () => {
    const stars = [];
    const fullStars = Math.round(rating);
    for (let i = 0; i < fullStars; i++)
      stars.push(<FaStar key={i} className="text-yellow-400" />);
    for (let i = fullStars; i < 5; i++)
      stars.push(<FaStar key={i} className="text-gray-300" />);
    return stars;
  };

  const handleTryNow = (e) => {
   e.preventDefault();
   const name = e.target.name.value;
   toast.success(`Thank you, ${name}! Your request has been submitted.`);
   e.target.reset();
  };

  return (
    <>
      <Navbar />
      <main className="w-11/12 mx-auto py-10 space-y-10">
        <div className="bg-primary text-white rounded-lg p-10 md:p-20 text-center shadow-lg">
          <h1 className="text-2xl md:text-5xl font-bold">{toyName}</h1>
          <p className="text-lg md:text-xl mt-2">{subCategory}</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-10 items-center my-15">
          <div className="flex-1">
            <img
              src={pictureURL}
              alt={toyName}
              className="w-full h-[350px] md:h-[450px] lg:h-[500px] object-cover rounded-lg shadow-lg"
            />
          </div>

          <div className="flex-1 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-gray-800">
                Product Details
              </h2>

              <div className="flex items-center gap-2">
                {renderStars()}
                <span className="text-gray-600">({rating.toFixed(1)})</span>
              </div>

              <p className="text-3xl font-bold text-primary flex items-center gap-2">
                <FaDollarSign /> {price.toFixed(2)}
              </p>

              <p className="flex items-center gap-2 text-gray-700">
                <FaBoxOpen /> {availableQuantity} in stock
              </p>

              <p className="flex items-center gap-2 text-gray-700">
                <FaBoxOpen /> Category: {subCategory}
              </p>

              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <p className="flex items-center gap-2 text-gray-600">
                  <FaUser /> Seller:{" "}
                  <span className="font-semibold">{sellerName}</span>
                </p>
                <p className="flex items-center gap-2 text-gray-600">
                  <FaEnvelope /> Email:{" "}
                  <span className="font-semibold">{sellerEmail}</span>
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mt-4 mb-2">Description</h3>
                <p className="text-gray-700">{description}</p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4 mt-6">
              <button className="btn btn-primary btn-lg flex-1">Buy Now</button>
              <button className="btn btn-outline btn-lg flex-1">
                Add to Cart
              </button>
            </div>
          </div>
        </div>

       
        <div className="max-w-6xl mx-auto bg-primary text-white p-10 rounded-2xl shadow-xl text-center space-y-6 md:my-20">
          <h2 className="text-3xl font-bold">Try This Toy Now!</h2>
          <p className="text-white/80">
            Enter your name and email to try this toy. We'll send you a
            confirmation right away!
          </p>

          <form
            className="flex flex-col md:flex-row gap-4 justify-center items-center text-primary"
            onSubmit={handleTryNow}
          >
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              className="input input-bordered w-full md:flex-1"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              className="input input-bordered w-full md:flex-1"
              required
            />
            <button
              type="submit"
              className="btn btn-secondary w-full md:w-auto"
            >
              Try Now
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default ToyDetails;

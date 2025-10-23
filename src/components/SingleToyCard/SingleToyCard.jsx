import React from "react";
import { FaStar, FaDollarSign, FaBoxOpen, FaEye } from "react-icons/fa";
import { Link } from "react-router";

const SingleToyCard = ({ toy }) => {
  const {
    toyId,
    toyName,
    pictureURL,
    price,
    rating,
    availableQuantity,
    sellerName,
    subCategory,
  } = toy;
  return (
    <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:cursor-pointer">
      {/* Image */}
      <figure className="px-4 pt-4">
        <img
          src={pictureURL}
          alt={toyName}
          className="rounded-xl h-60 w-full object-cover"
        />
      </figure>

      {/* Content */}
      <div className="card-body">
        <h2 className="card-title text-lg font-semibold text-gray-800">
          {toyName}
        </h2>
        <p className="text-sm text-gray-500">{subCategory}</p>
        <p className="text-sm text-gray-500 italic">{sellerName}</p>

        {/* Price and Rating */}
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center text-primary font-semibold text-lg">
            <FaDollarSign className="mr-1" />
            {price.toFixed(2)}
          </div>

          <div className="flex items-center text-yellow-500 font-medium">
            <FaStar className="mr-1" />
            {rating.toFixed(1)}
          </div>
        </div>

        {/* Availability */}
        <div className="flex items-center text-sm text-gray-600 mt-2">
          <FaBoxOpen className="mr-2 text-gray-500" />
          Available:
          <span className="ml-1 font-medium text-gray-800">
            {availableQuantity}
          </span>
        </div>

        {/* Button */}
        <div className="card-actions justify-end mt-4">
          <Link
            to={`/toys/${toyId}`}
            className="btn btn-soft btn-primary btn-sm flex items-center gap-2"
          >
            <FaEye />
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SingleToyCard;

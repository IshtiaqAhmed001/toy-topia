import React from "react";
import { FaStar } from "react-icons/fa";

const testimonialData = [
  {
    id: 1,
    name: "Samuel M.",
    feedback:
      "My kids love their new Lego set! Great quality and fast shipping.",
    avatar: "https://i.ibb.co/tMpYdKnF/user4.jpg",
  },
  {
    id: 2,
    name: "James T.",
    feedback:
      "ToyTopia always has the best selection. The musical drum set was a hit!",
    avatar: "https://i.ibb.co/XkvK6B7d/user2.jpg",
  },
  {
    id: 3,
    name: "Elon Musk",
    feedback: "Excellent customer service and safe toys. Highly recommend.",
    avatar: "https://i.ibb.co/tPLv59hR/user1.jpg",
  },
  {
    id: 4,
    name: "Lily R.",
    feedback:
      "Fast delivery and amazing variety of toys. My daughter loves her Barbie Dream House!",
    avatar: "https://i.ibb.co/5WR95fPf/001.jpg",
  },
];

const Testimonials = () => {
  return (
    <section className="py-12 w-11/12 mx-auto">
      <h1 className="text-3xl font-semibold text-primary text-center mb-8">
        What Our Customers Say
      </h1>

      <div className="carousel w-full">
        {testimonialData.map((t) => (
          <div
            key={t.id}
            id={`testimonial${t.id}`}
            className="carousel-item w-full flex justify-center"
          >
            <div className="w-full bg-white p-8 rounded-lg shadow-lg text-center">
              <img
                src={t.avatar}
                alt={t.name}
                className="w-20 h-20 rounded-full mx-auto mb-2"
              />

              <p className="font-semibold">{t.name}</p>
      
              <div className="flex justify-center mb-4">
                <FaStar className="text-yellow-400" />
                <FaStar className="text-yellow-400" />
                <FaStar className="text-yellow-400" />
                <FaStar className="text-yellow-400" />
                <FaStar className="text-yellow-400" />
              </div>

              <p className="text-gray-700 mb-4">{t.feedback}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex w-full justify-center gap-2 py-4">
        {testimonialData.map((t) => (
          <a key={t.id} href={`#testimonial${t.id}`} className="btn btn-xs">
            {t.id}
          </a>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;

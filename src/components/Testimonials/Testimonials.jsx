import React from "react";
import "swiper/css";
import "swiper/css/pagination";
import { FaStar } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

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

      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={30}
        slidesPerView={1}
        autoplay={{ delay: 4000 }}
        loop={true}
        pagination={{ clickable: true }}
      >
        {testimonialData.map((t) => (
          <SwiperSlide key={t.id}>
            <div className="w-full md:w-2/3 lg:w-1/2 mx-auto bg-white p-8 rounded-lg shadow-lg text-center">
              <img
                src={t.avatar}
                alt={t.name}
                className="w-20 h-20 rounded-full mx-auto mb-2"
              />
              <p className="font-semibold text-lg">{t.name}</p>
              <div className="flex justify-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700">{t.feedback}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Testimonials;

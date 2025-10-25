import React from "react";
import Slider from "../../components/Slider/Slider";
import PopularToys from "../../components/PopularToys/PopularToys";
import ShopBenefits from "../../components/ShopBenefits/ShopBenefits";
import Testimonials from "../../components/Testimonials/Testimonials";
import { AuthContext } from "../../providers/AuthProvider";

const Home = () => {
  document.title="ToyTopia | Home"
  return (
    <div className="bg-gray-50">
      <Slider></Slider>
      <PopularToys></PopularToys>
      <ShopBenefits></ShopBenefits>
      <Testimonials></Testimonials>
    </div>
  );
};

export default Home;

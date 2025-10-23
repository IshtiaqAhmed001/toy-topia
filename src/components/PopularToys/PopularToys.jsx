import React, { use } from "react";
import SingleToyCard from "../SingleToyCard/SingleToyCard";
import { Link } from "react-router";

const toysDataPromise = fetch("/toysData.json").then((res) => res.json());
const PopularToys = () => {
  const data = use(toysDataPromise);
  const toysData = data.slice(0, 8);

  return (
    <section className="w-11/12 mx-auto">
      <h1 className="font-semibold text-4xl text-center text-primary  my-10">
        Trending Products
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 my-10">
        {toysData.map((toy) => (
          <SingleToyCard key={toy.toyId} toy={toy}></SingleToyCard>
        ))}
      </div>
      <div className="w-fit mx-auto">
        <Link
          to='/toys'
          className="btn btn-primary btn-lg flex items-center gap-2 px-10 md:my-20"
        >
          View More
        </Link>
      </div>
    </section>
  );
};

export default PopularToys;

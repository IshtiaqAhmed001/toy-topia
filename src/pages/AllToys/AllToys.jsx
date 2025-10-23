import React from "react";
import { useLoaderData } from "react-router";
import SingleToyCard from "../../components/SingleToyCard/SingleToyCard";

const AllToys = () => {
  const toysData = useLoaderData();
  console.log(toysData)
  return (
    <div className="w-11/12 mx-auto">
      <h1 className="font-semibold text-4xl text-center  text-primary my-10">
        Explore Toys
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 my-10">
        {toysData.map((toy) => (
          <SingleToyCard key={toy.toyId} toy={toy}></SingleToyCard>
        ))}
      </div>
    </div>
  );
};

export default AllToys;

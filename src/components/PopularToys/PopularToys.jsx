import React, { use } from "react";
import SingleToyCard from "../SingleToyCard/SingleToyCard";


const toysDataPromise = fetch('/toysData.json').then(res=>res.json());
const PopularToys = () => {
const toysData = use(toysDataPromise);

  return (
    <div className="w-11/12 mx-auto">
      <h1 className="font-semibold text-4xl text-center text-[#1e1e1e] my-5">
        Trending Products
      </h1>
     
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-10">
        {
            toysData.map(toy=><SingleToyCard 
                key={toy.toyId}
                toy={toy}></SingleToyCard>)
        }
    </div>
     
    </div>
  );
};

export default PopularToys;

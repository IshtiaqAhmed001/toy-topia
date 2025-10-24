import React from "react";

const Loading = ({ message = "Loading, please wait..." }) => {
  return (
    <div className="w-full h-screen flex flex-col items-center justify-center bg-gray-50">
      <div className="animate-spin border-t-4 border-b-4 rounded-full h-20 w-20 border-primary mb-6"></div>

      <p className="text-primary text-lg font-medium">{message}</p>
    </div>
  );
};

export default Loading;

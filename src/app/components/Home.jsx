import Image from "next/image";
import React from "react";
import avatar from "../../images/avatar.jpeg";

const buttons = [
  "GitHub",
  "Frontend Mentor",
  "LinkedIn",
  "Twitter",
  "Instagram",
];

const Homepage = (props) => {
  return (
    <div className="bg-[#141414] h-screen text-white flex justify-center items-center">
      <div className="bg-[#1f1f1f] rounded-lg p-4">
        <Image src={avatar} alt="" className="w-20 mt-5 mx-auto rounded-full" />
        <h1 className="text-lg text-center my-2">
          <span className="font-semibold">OCHAJE</span>, Emmanuel Adoche.
        </h1>
        <h2 className="text-center font-light text-xs text-[#c8f922] my-2">
          Nigeria, Abuja.
        </h2>
        <h2 className="text-center text-sm">
          "Frontend Developer, Avid Reader"
        </h2>

        <div className="flex flex-col gap-3 my-3">
          {buttons.map((name) => {
            return (
              <button className="text-white rounded-lg bg-[#333333] text-sm px-4 py-2">
                {name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Homepage;

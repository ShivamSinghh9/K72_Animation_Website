import React from "react";
import { Link } from "react-router-dom";

const HomeBottomText = () => {
  return (
    <div className="font-[font500] flex items-center justify-center gap-3 mb-3">
      <div className="border-3 h-24 hover:border-[#d3fd50] hover:text-[#d3fd50] flex items-center px-10 border-white rounded-full uppercase">
        <Link
          to="/projects"
          className="text-[6vw] mt-6"
        >
          Projects
        </Link>
      </div>
      <div className="border-3 h-24 hover:border-[#d3fd50] hover:text-[#d3fd50] px-10 flex items-center border-white rounded-full uppercase">
        <Link
          to="agence"
          className=" text-[6vw] mt-6 "
        >
          Agences
        </Link>
      </div>
    </div>
  );
};

export default HomeBottomText;

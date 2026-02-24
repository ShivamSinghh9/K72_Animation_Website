import React from "react";
import Video from "./Video";
const HomeTopText = () => {
  return (
    <div className="font-[font300] pt-5 text-center">
      <div className="text-[9vw] uppercase leading-[8vw] flex items-center justify-center">
        L'étincelle
      </div>
      <div className="text-[9vw] uppercase leading-[8vw] flex items-center justify-center">
        qui
        <div className="h-[8vw] w-[16vw] rounded-full -mt-5 overflow-hidden">
          <Video />
        </div>
        génère
      </div>
      <div className="text-[9vw] uppercase leading-[8vw] flex items-center justify-center">
        la créativité
      </div>
    </div>
  );
};
export default HomeTopText;

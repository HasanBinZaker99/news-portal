import React from "react";
import Image from "next/image";

const SimpleNewsCard = () => {
  return (
    <div className="group relative">
      <div className="overflow-hidden">
        <div className="h-[250px] sm:h-[470px] w-full">
          <Image
            className=""
            layout="fill"
            src={
              "https://res.cloudinary.com/uykkvb2j/image/upload/v1795714743/news_images/ytqu2aqnvpkl3h8qirku.png"
            }
            alt="No image"
          />
        </div>
      </div>
    </div>
  );
};

export default SimpleNewsCard;

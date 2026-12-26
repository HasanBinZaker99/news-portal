import React from "react";
import Image from "next/image";
import Link from "next/link";
const { convert } = require("html-to-text");

const SimpleDetailsNewCard = ({ news, type }) => {
  return (
    <div className="bg-white shadow">
      <div className="group relative overflow-hidden">
        <div className="w-full h-[250px] group-hover:scale-[1.1] transition-all duration-[1s]">
          {news?.image?.trim() && (
            <Image
              className="object-cover"
              fill
              layout="fill"
              src={news?.image}
              alt="New images"
            />
          )}
        </div>

        <div className="w-full h-full block absolute left-0 top-0 invisible group-hover:visible bg-white cursor-pointer opacity-5 transition-all duration-300"></div>

        <div className="left-5 absolute bottom-4 flex justify-start items-start flex-col text-white font-semibold gap-y-2">
          <div className="px-[6px] py-[2px] rounded-md text-[13px] bg-[#c80000]">
            {news?.category}
          </div>
        </div>
      </div>

      <div className="p-5">
        <Link
          href={`/news/${news?.slug}`}
          className="text-[15px] font-semibold text-[#333333] hover:text-[#c80000]"
        >
          {news?.title}
        </Link>
        <div className="flex gap-x-2 text-xs font-normal text-slate-600">
          <span className="font-semibold">{news?.date}</span>
          <span className="font-semibold">{news?.writerName}</span>
        </div>
        {type === "details_news" && (
          <p className="text-sm text-slate-600 pt-3">
            The news that Margot Robbie and Jacob Elordi are starring in Emerald
            Fennell's take on Emily Brontë's romance has caused a storm – no
            surprise in an age of increased casting scrutiny.
          </p>
        )}
      </div>
    </div>
  );
};

export default SimpleDetailsNewCard;

import React from "react";
import Title from "../Title";
import SimpleDetailsNewCard from "./item/SimpleDetailsNewCard";
import NewsCard from "./item/NewsCard";
// Check whether news exists and contains data

const DetailsNewsCol = ({ news, category }) => {
  if (!Array.isArray(news) || news.length === 0) {
    return null;
  }
  return (
    <div className="w-full flex flex-col gap-[14px] pl-2">
      <Title title={category} />
      <div className="grid grid-cols-1 gap-y-6">
        <SimpleDetailsNewCard news={news[0]} type="details_news" height={300} />
      </div>
      <div className="grid grid-cols-1 gap-y-[8px]">
        {news.map((item, i) => {
          if (i > 0 && i < 4) {
            return <NewsCard item={item} key={i} />;
          }
        })}
      </div>
    </div>
  );
};

export default DetailsNewsCol;

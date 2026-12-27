import HeadLines from "@/components/HeadLines";
import SimpleNewsCard from "@/components/news/item/SimpleNewsCard";
import LatestNews from "@/components/news/LatestNews";
import PopularNews from "@/components/news/PopularNews";
import DetailsNewsRow from "@/components/news/DetailsNewsRow";
import Title from "@/components/Title";
import DetailsNews from "@/components/news/DetailsNews";
import DetailsNewsCol from "@/components/news/DetailsNewsCol";
import NewsCard from "@/components/news/item/NewsCard";
import { base_api_url } from "@/config/config";
export const dynamic = "force-dynamic";

const Home = async () => {
  const news_data = await fetch(`${base_api_url}/api/all/news`, {
    next: {
      revalidate: 5,
    },
  });
  let news = await news_data?.json();
  news = news.news;
  return (
    <div>
      <main className="">
        <HeadLines />
        <div className="bg-slate-100">
          <div className="px-4 md:px-8 py-8">
            <div className="flex flex-wrap">
              <div className="w-full lg:w-6/12">
                <LatestNews
                  type="details_news"
                  category="International"
                  news={news["International"]}
                />
              </div>
              <div className="w-full lg:w-6/12 mt-5 lg:mt-5">
                <div className="flex w-full flex-col gap-y-[14px] pl-0 lg:pl-2">
                  <Title title="Technology" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-[14px]">
                    {news["Technology"].map((item, i) => {
                      if (i < 4) {
                        return <SimpleNewsCard item={item} key={i} />;
                      }
                    })}

                    <div className="w-full lg:w-6/12"></div>
                  </div>
                </div>
              </div>
            </div>

            <PopularNews type="Popular News" />
            {/* 1st Section  */}
            <div className="w-full">
              <div className="flex flex-wrap">
                <div className="w-full lg:w-8/12">
                  <DetailsNewsRow
                    category="Sports"
                    news={news["Sports"]}
                    type="details_news"
                  />
                  <DetailsNews news={news["Health"]} category="Health" />
                </div>

                <div className="w-full lg:w-4/12">
                  <DetailsNewsCol
                    news={news["Education"]}
                    category="Education"
                  />
                </div>
              </div>
            </div>

            {/* 2nd Section  */}
            <div className="w-full">
              <div className="flex flex-wrap">
                <div className="w-full lg:w-4/12">
                  <div className="pl-3">
                    <DetailsNewsCol
                      category="Business"
                      news={news["Business"]}
                    />
                  </div>
                </div>

                <div className="w-full lg:w-8/12">
                  <div className="pl-3">
                    <DetailsNewsRow
                      news={news["Travel"]}
                      category="Travel"
                      type="details_news"
                    />
                    <DetailsNews
                      category="International"
                      news={news["International"]}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 3rd Section  */}
            <div className="w-full">
              <div className="flex flex-wrap">
                <div className="w-full lg:w-8/12">
                  <DetailsNewsRow
                    news={news["Technology"]}
                    category="Technology"
                    type="details_news"
                  />
                </div>

                <div className="w-full lg:w-4/12">
                  <div className="pl-3">
                    <Title title="Recent News" />
                    <div className="grid grid-cols-1 gap-y-[8px] mt-2">
                      {(news?.["Travel"] || []).map((item, i) => (
                        <NewsCard item={item} key={i} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;

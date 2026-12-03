import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import useYoutubeContext from "../hooks/useYoutubeContext";
// components
import Videos from "../components/Videos";
import VideosLoader from "../components/VideosLoader";
// skeleton
import Skeleton from "react-loading-skeleton";
// react-helmet
import { Helmet, HelmetProvider } from "react-helmet-async";

const ChannelDetails = () => {
  const { channelId } = useParams();
  const { fetchData, convertNumber } = useYoutubeContext();
  const [channelDetail, setChannelDetail] = useState(null);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);

    const fetchChannelData = async () => {
      setLoading(true);
      setChannelDetail(null);

      const channelData = await fetchData(channelId, "channels");
      const item = channelData?.items?.[0] || null;
      setChannelDetail(item);

      const actualChannelId = item?.id || channelId;
      const videosData = await fetchData(actualChannelId, "channelVideos");
      setVideos(videosData?.items || []);
      setLoading(false);
    };

    fetchChannelData();
  }, [channelId]);

  const handle =
    channelDetail?.snippet?.customUrl ||
    (channelId?.startsWith("@") ? channelId : "");
  const subscriberCount = channelDetail?.statistics?.subscriberCount;
  const videoCount = channelDetail?.statistics?.videoCount;

  return (
    <HelmetProvider>
      <div className="text-white">
        <Helmet>
          <title>{`${channelDetail?.snippet?.title || "Channel"} - YouTube`}</title>
        </Helmet>

        <div className="flex flex-col md:flex-row items-center py-3 px-2 sm:px-6 md:px-12 lg:px-20">
          {channelDetail?.snippet?.thumbnails?.default?.url ? (
            <img
              src={channelDetail.snippet.thumbnails.default.url}
              alt={channelDetail.snippet.title}
              className="rounded-full h-[100px] w-[100px] md:w-[128px] md:h-[128px]"
            />
          ) : (
            <Skeleton className="rounded-full h-[100px] w-[100px] md:w-[128px] md:h-[128px]" />
          )}

          <div className="flex flex-col items-center md:items-start p-3">
            <h1 className="font-bold text-xl md:text-2xl py-2 md:py-1">
              {channelDetail?.snippet?.title || (
                <Skeleton className="w-[200px]" />
              )}
            </h1>

            <div className="flex flex-col items-center md:items-start text-gray-300 space-y-1 text-[12px] sm:text-[13px] md:text-[15px]">
              <p>
                {handle ? (
                  handle.toLowerCase()
                ) : (
                  <Skeleton className="w-[120px]" />
                )}
              </p>
              <p>
                {subscriberCount !== undefined ? (
                  `${convertNumber(parseInt(subscriberCount, 10))} subscribers`
                ) : (
                  <Skeleton className="w-[100px]" />
                )}
              </p>
              <p>
                {videoCount !== undefined ? (
                  `${convertNumber(parseInt(videoCount, 10))} videos`
                ) : (
                  <Skeleton className="w-[80px]" />
                )}
              </p>
            </div>
          </div>
        </div>
        <hr className="my-5" />
        {loading ? <VideosLoader /> : <Videos videos={videos} />}
      </div>
    </HelmetProvider>
  );
};

export default ChannelDetails;

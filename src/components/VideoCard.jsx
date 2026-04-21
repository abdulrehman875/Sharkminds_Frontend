import React from "react";

const getVideoId = (url) => {
  const regExp = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&]+)/;
  return url.match(regExp)?.[1];
};

const VideoCard = ({ video }) => {
  const handleClick = () => {
    window.open(video.url, "_blank");
  };

  return (
    <div
      onClick={handleClick}
      className="cursor-pointer rounded-xl overflow-hidden shadow-lg shadow-[#84e3f8] 
                 hover:scale-105 hover:shadow-[#84e3f8] transition-all duration-300 bg-white"
    >
      {/* Thumbnail */}
      <div className="relative">
        <img
          src={`https://img.youtube.com/vi/${getVideoId(video.url)}/hqdefault.jpg`}
          alt={video.title}
          className="w-full h-48 object-cover"
        />

        {/* Play Icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-black/60 text-white p-3 rounded-full text-xl">
            ▶
          </div>
        </div>
      </div>

      {/* Title */}
      <div className="p-4 text-center">
        <h3 className="text-sm font-semibold">{video.title}</h3>
      </div>
    </div>
  );
};

export default VideoCard;
import React from "react";
import { TbDownloadFilled } from "react-icons/tb";
import { FiMaximize2 } from "react-icons/fi";


const ImageCard = React.memo(({ image , onOpen}) => {

  const imageDownload = () => {
    window.open(image.download_url, "_blank")
  }

  return (
    <div className="relative w-full aspect-[3/4] overflow-hidden rounded-3xl shadow-lg group cursor-pointer">

      {/* Image */}
      <img
        src={`https://picsum.photos/id/${image.id}/400/600`}
        alt={image.author}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Top Buttons */}
      <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">

        <button 
          onClick={imageDownload}
          className="p-2 rounded-full bg-black/40 backdrop-blur-md text-white hover:bg-white hover:text-black transition">
          <TbDownloadFilled size={22} />
        </button>

      </div>

      {/* Bottom Content */}
      <div className="absolute bottom-0 left-0 right-0 p-4 flex justify-between items-end">

        <div className="min-w-0">
          <h2 className="text-white font-semibold text-lg truncate">
            {image.author}
          </h2>
        </div>

        <button 
          onClick={() => onOpen(image)}
          className="p-2 rounded-full bg-black/40 backdrop-blur-md text-white hover:bg-white hover:text-black transition opacity-0 group-hover:opacity-100">
          <FiMaximize2 size={20} />
        </button>

      </div>

    </div>
  );
});

export default ImageCard;
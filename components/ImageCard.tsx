import Image from "next/image";
import { Dot } from "lucide-react";

export default function ImageCard() {
  const imageDetails = [
    {
      img: "/myxelliaIMG1.jpg",
      status: "MOST CLICKED",
      label: "Urban Prime Plaza Premiere",
      iconCount: 2,
    },
    {
      img: "/myxelliaIMG2.jpg",
      status: "MOST WATCHLISTED",
      label: "Urban Prime Plaza Premiere",
      iconCount: 5,
    },
    {
      img: "/myxelliaIMG3.jpg",
      status: "HOTTEST LISTINGS",
      label: "Urban Prime Plaza Premiere",
      iconCount: 5,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto mt-8 px-4 mb-6">
      <div className="flex flex-col  md:flex-row md:flex-wrap md:justify-center gap-6">
        {imageDetails.map((item, index) => (
          <div
            key={index}
            className="relative w-full h-[250px] sm:h-[300px] md:w-[320px] lg:w-[400px] rounded-lg overflow-hidden shadow-lg"
          >
            {/* Background image */}
            <Image
              src={item.img}
              alt={item.label}
              fill
              priority={index === 0} // load the first image faster
              className="object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-4 text-white">
              <h3 className="text-sm font-light">{item.status}</h3>
              <p className="text-base sm:text-lg font-bold">{item.label}</p>
              <div className="flex items-center gap-1 mt-2">
                {Array.from({ length: item.iconCount }).map((_, i) => (
                  <Dot key={i} className="w-4 h-4 sm:w-5 sm:h-5" />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

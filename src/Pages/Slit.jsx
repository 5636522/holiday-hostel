import { useState } from "react";

const FullPageSlider = () => {
  const images = [
    "slider-1.jpg",
    "slider-2.jpg",
     
  ];

  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden">
  
      <img
        src={images[current]}
        alt="slide"
        className="absolute inset-0 w-full h-full object-cover transition-all duration-20"
      />

       
      <div className="absolute inset-0 bg-black/40" />

     
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-white">
        <h1 className="text-4xl md:text-6xl font-bold justify-start">GUSSS HOSTLE HOLIDAYS HIER</h1>
        <p className="mt-3 text-lg md:text-2xl">Book for rooms online when school is on vacation. </p>
        <button className=" hover:bg-amber-600 mt-20  h-15 w-40">Book now</button>
      </div>

     
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-4 -translate-y-1/2 bg-black/50 text-white px-4 py-2 rounded-full z-10"
      >
        ‹
      </button>
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-4 -translate-y-1/2 bg-black/50 text-white px-4 py-2 rounded-full z-10"
      >
        ›
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-3 z-10">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-4 h-4 rounded-full ${
              index === current ? "bg-white" : "bg-gray-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default FullPageSlider;
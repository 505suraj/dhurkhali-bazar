"use client";

import { useEffect, useState } from "react";

const slides = [
  "/images/banner/banner1.jpg",
  "/images/banner/banner2.jpg",
  "/images/banner/banner3.jpg",
];

export default function ImageSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-[420px] overflow-hidden">
      <img
        src={slides[current]}
        alt="Banner"
        className="w-full h-full object-cover transition-all duration-700"
      />

      <button
        onClick={() =>
          setCurrent((current - 1 + slides.length) % slides.length)
        }
        className="absolute left-5 top-1/2 -translate-y-1/2 bg-white/80 px-4 py-2 rounded-full"
      >
        ❮
      </button>

      <button
        onClick={() =>
          setCurrent((current + 1) % slides.length)
        }
        className="absolute right-5 top-1/2 -translate-y-1/2 bg-white/80 px-4 py-2 rounded-full"
      >
        ❯
      </button>
    </section>
  );
}
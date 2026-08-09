import { useState } from "react";

import { useEffect } from "react";

export default function Carousel({ images }) {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    if (!images?.length) return;

    const intervalId = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(intervalId);
  }, [images]);

  const slideShow = images.map((img, index) => (
    <img
      src={img.img}
      alt={img.title}
      key={img.id}
      className="slide"
      style={{ display: index === slideIndex ? "block" : "none" }}
    />
  ));

  return <div className="slide-show">{slideShow}</div>;
}

"use client";

import Carousel from "react-bootstrap/Carousel";
import ScrollDown from "./ScrollDown";

const slides = [
  { src: "/img/carousal/slide2.webp", alt: "First slide" },
  { src: "/img/carousal/slide3.webp", alt: "Second slide" },
  { src: "/img/carousal/slide1.webp", alt: "Third slide" },
];

export default function MyCarousel() {
  return (
    <div id="home">
      <Carousel controls={false} indicators interval={2500} pause={false}>
        {slides.map((slide) => (
          <Carousel.Item key={slide.src}>
            {/* Full-bleed 100vh cover kept as a plain <img> so .custom-img object-fit applies */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="d-block w-100 custom-img"
              src={slide.src}
              alt={slide.alt}
            />
          </Carousel.Item>
        ))}
      </Carousel>
      <ScrollDown />
    </div>
  );
}

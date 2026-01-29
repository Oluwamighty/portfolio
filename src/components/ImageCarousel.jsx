import { useEffect, useRef } from "react";
import carouselData from "../data/CarouselData";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

export default function ImageCarousel({ interval = 3000 }) {
  const carouselRef = useRef(null);

  useEffect(() => {
    const bootstrap = window.bootstrap;

    if (!bootstrap || !carouselRef.current) return;

    const carousel = new bootstrap.Carousel(carouselRef.current, {
      interval,
      ride: "carousel",
      pause: "hover",
      wrap: true
    });

    return () => {
      carousel.dispose();
    };
  }, [interval]);

  return (
    <div
      ref={carouselRef}
      id="carouselExampleSlidesOnly"
      className="carousel slide"
    >
      <div className="carousel-inner">
        {carouselData.map((item, index) => (
          <div
            key={item.id}
            className={`carousel-item ${index === 0 ? "active" : ""}`}
          >
            <img
              src={item.src}
              className="d-block w-100"
              alt={item.alt}
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

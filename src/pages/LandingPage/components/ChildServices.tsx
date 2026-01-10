import type React from "react";
import { useEffect, useRef, useState } from "react";
import StudentServicesInfo from "../../../../actions/StudentServices";

const ChildServices: React.FC = () => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const scrollBarRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [startScrollLeft, setStartScrollLeft] = useState(0);

  const startAutoScroll = () => {
    if (!carouselRef.current) return;

    intervalRef.current = setInterval(() => {
      if (carouselRef.current) {
        const { scrollLeft, offsetWidth, scrollWidth } = carouselRef.current;
        const maxScroll = scrollWidth - offsetWidth;

        if (scrollLeft >= maxScroll - 1) {
          carouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          carouselRef.current.scrollBy({
            left: offsetWidth / 2,
            behavior: "smooth",
          });
        }
      }
    }, 3000);
  };

  const stopAutoScroll = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true);
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;

    if (carouselRef.current) {
      setStartX(clientX);
      setStartScrollLeft(carouselRef.current.scrollLeft);
    }
  };

  const handleDragMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging || !carouselRef.current) return;

    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const walk = (clientX - startX) * 2;
    carouselRef.current.scrollLeft = startScrollLeft - walk;
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    const carousel = carouselRef.current;
    const scrollBar = scrollBarRef.current;

    const updateScrollBar = () => {
      if (carousel && scrollBar) {
        const scrollPercentage =
          (carousel.scrollLeft /
            (carousel.scrollWidth - carousel.clientWidth)) *
          100;
        scrollBar.style.width = `${scrollPercentage}%`;
      }
    };

    startAutoScroll();

    if (carousel) {
      carousel.addEventListener("scroll", updateScrollBar);
    }

    return () => {
      stopAutoScroll();
      if (carousel) {
        carousel.removeEventListener("scroll", updateScrollBar);
      }
    };
  }, []);

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50 rounded-l-full rounded-r-full">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Everything Your Child Needs to Excel
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Comprehensive tools and support to ensure academic success at every
            step of the learning journey.
          </p>
        </div>

        {/* Scrollable Cards Container */}
        <div className="relative">
          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory cursor-grab active:cursor-grabbing pb-8"
            onMouseEnter={stopAutoScroll}
            onMouseLeave={startAutoScroll}
            onMouseDown={handleDragStart}
            onMouseUp={handleDragEnd}
            onMouseMove={handleDragMove}
            onTouchStart={handleDragStart}
            onTouchEnd={handleDragEnd}
            onTouchMove={handleDragMove}
            style={{
              userSelect: isDragging ? "none" : "auto",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {StudentServicesInfo.map((service) => (
              <div
                key={service.id}
                className={`${service.bgColor} snap-start flex-shrink-0 w-80 sm:w-96 rounded-3xl p-8 shadow-lg ${service.bgColor.replace("100", "200")} transition-all duration-300 hover:shadow-xl hover:-translate-y-1`}
              >
                {/* Icon with Image */}
                <div className="relative mb-6">
                  <div
                    className={`${service.iconBgColor} w-16 h-16 rounded-full flex items-center justify-center border-4 border-white shadow-lg`}
                  >
                    <span className="text-3xl">{service.icon}</span>
                  </div>
                  {/* Decorative Dot */}
                  <div
                    className={`absolute left-1 -bottom-3 w-3 h-3 ${service.iconBgColor} rounded-full`}
                  ></div>
                </div>

                {/* Title */}
                <h3 className={`text-2xl font-bold ${service.textColor} mb-4`}>
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-700 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          {/* Scroll Indicator */}
          <div className="w-full flex justify-center mt-6">
            <div className="relative w-full max-w-md h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                ref={scrollBarRef}
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-300 ease-out"
              ></div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};

export default ChildServices;

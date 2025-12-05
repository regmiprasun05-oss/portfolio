import type { ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useCallback, useState, useEffect } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

interface Skill {
  name: string;
  icon: ReactNode;
}

interface Props {
  skills: Skill[];
  animationClass?: string; // optional animation class for scroll animation
}

const SkillsCarousel: React.FC<Props> = ({ skills, animationClass }) => {
  // Embla carousel setup
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      skipSnaps: false,
    },
    [
      Autoplay({
        delay: 2000,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ]
  );

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  // Update button state
  const scrollUpdate = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    scrollUpdate();
    emblaApi.on("select", scrollUpdate);
    emblaApi.on("reInit", scrollUpdate);
  }, [emblaApi, scrollUpdate]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <div className={`${animationClass ? animationClass : ""} w-full relative`}>
      {/* Carousel viewport */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-12 py-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="flex-shrink-0 min-w-[180px] sm:min-w-[220px] md:min-w-[260px] 
                         mx-2 bg-gray-900 p-8 rounded-xl border border-gray-700 shadow-lg
                         hover:scale-105 transition-transform duration-300 flex flex-col items-center justify-center"
            >
              {skill.icon}
              <p className="text-white font-semibold mt-4 text-lg">{skill.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Left / Right buttons */}
      <button
        onClick={scrollPrev}
        disabled={!canScrollPrev}
        className="absolute left-0 top-1/2 -translate-y-1/2 p-3 bg-gray-700 text-white rounded-full hover:bg-gray-600 transition"
      >
        <FaArrowLeft />
      </button>

      <button
        onClick={scrollNext}
        disabled={!canScrollNext}
        className="absolute right-0 top-1/2 -translate-y-1/2 p-3 bg-gray-700 text-white rounded-full hover:bg-gray-600 transition"
      >
        <FaArrowRight />
      </button>
    </div>
  );
};

export default SkillsCarousel;

import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";

export function useScrollAnimation<T extends HTMLElement = HTMLDivElement>(
  animationClass: string
) {
  const ref: RefObject<T | null> = useRef<T>(null);
  const [className, setClassName] = useState("");

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setClassName(animationClass);     // add animation once
          observer.disconnect();             // stop observing → prevents repeat
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [animationClass]);

  return { ref, className };
}

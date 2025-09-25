/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react";

function AnimationWrapper({
  children,
  animation = "fadeInUp",
  delay = 0,
  duration = 600,
  className = "",
  triggerOnce = true,
  threshold = 0.1,
}) {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true);
          }, delay);

          if (triggerOnce) {
            observer.unobserve(entry.target);
          }
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      { threshold }
    );

    const currentElement = elementRef.current;
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, [delay, triggerOnce, threshold]);

  const animationClasses = {
    fadeInUp: "animate-fade-in-up",
    fadeIn: "animate-fade-in",
    slideInRight: "animate-slide-in-right",
    slideInLeft: "animate-slide-in-left",
    scaleIn: "animate-scale-in",
    bounceIn: "animate-bounce-in",
  };

  return (
    <div
      ref={elementRef}
      className={`
        ${isVisible ? animationClasses[animation] : "opacity-0"}
        transition-all
        ${className}
      `.trim()}
      style={{ transitionDuration: `${duration}ms` }}
    >
      {children}
    </div>
  );
}

export default AnimationWrapper;

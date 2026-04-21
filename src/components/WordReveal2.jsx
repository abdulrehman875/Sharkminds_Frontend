import { useEffect, useRef, useState } from "react";

const WordReveal2 = ({ text, delay = 0 }) => {
  const ref = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect(); // 👈 stop observing forever
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} className="flex flex-wrap">
      {active &&
        text.split(" ").map((word, index) => (
          <span
            key={index}
            className="opacity-0 animate-wordFade"
            style={{
              animationDelay: `${delay + index * 0.15}s`,
              animationFillMode: "forwards",
            }}
          >
            {word}&nbsp;
          </span>
        ))}
    </span>
  );
};

export default WordReveal2;

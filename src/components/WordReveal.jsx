import { useEffect, useRef, useState } from "react";

const WordReveal = ({ text, delay = 0 }) => {
  const ref = useRef(null);
  const [active, setActive] = useState(false);
  const [key, setKey] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          setKey(prev => prev + 1); // force re-animation
        } else {
          setActive(false);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} className="inline-flex flex-wrap">
      {active &&
        text.split(" ").map((word, index) => (
          <span
            key={`${key}-${index}`}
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

export default WordReveal;

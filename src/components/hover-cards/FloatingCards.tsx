import { useState, useRef } from "react";
import { AnimatePresence } from "motion/react";
import Text from "./Text";
import Card from "./Card";
import hoverCardsMedia from "./hover-cards.json";

type MovieKey = keyof typeof hoverCardsMedia;

const MOVIES = [
  { id: "interstellar" as MovieKey, title: "Interstellar" },
  { id: "lotr" as MovieKey, title: "The Lord of the Rings" },
  { id: "secret_life" as MovieKey, title: "The Secret Life of Walter Mitty" },
];

const FloatingCards = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hoverText, setHoverText] = useState<MovieKey | null>(null);
  const textRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (textRef.current) {
      const rect = textRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setMousePosition({ x, y });
    }
  };

  const handleTextHover = (e: React.MouseEvent<HTMLElement>) => {
    setHoverText(e.currentTarget.id as MovieKey);
  };

  const currentCards = hoverText ? hoverCardsMedia[hoverText]?.cards : null;

  return (
    <>
      <div
        className="relative p-8 "
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
      >
        <div className="max-w-4xl mx-auto pt-20">
          {MOVIES.map((movie) => (
            <Text
              key={movie.id}
              value={movie.title}
              textId={movie.id}
              textRef={textRef}
              handleMouseMove={handleMouseMove}
              handleTextHover={handleTextHover}
            />
          ))}

          <AnimatePresence>
            {isVisible && currentCards && (
              <>
                {currentCards.map((card, index) => (
                  <Card
                    key={index}
                    card={card}
                    mousePosition={mousePosition}
                    index={index}
                  />
                ))}
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
};

export default FloatingCards;

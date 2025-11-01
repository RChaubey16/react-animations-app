import { motion } from "motion/react";

const ANIMATION_CONFIG = {
  spring: {
    type: "spring",
    stiffness: 120,
    damping: 10,
  },
  exit: {
    duration: 0.15,
  },
  defaultPosition: { x: 250, y: 140 },
} as const;

interface CardData {
  url: string;
  x: number;
  y: number;
  rotate: number;
  classes: string;
}

interface MousePosition {
  x: number;
  y: number;
}

interface CardProps {
  card: CardData;
  mousePosition: MousePosition;
  index: number;
}

const Card = ({ card, mousePosition, index }: CardProps) => {
  const { x: defaultX, y: defaultY } = ANIMATION_CONFIG.defaultPosition;

  return (
    <motion.div
      key={index}
      initial={{
        opacity: 0,
        scale: 0.5,
        x: mousePosition.x - defaultX,
        y: mousePosition.y - defaultY,
      }}
      animate={{
        opacity: 1,
        scale: 1,
        x: mousePosition.x - card.x,
        y: mousePosition.y - card.y,
        rotate: card.rotate,
        transition: ANIMATION_CONFIG.spring,
      }}
      exit={{
        opacity: 0,
        scale: 0.5,
        x: mousePosition.x - defaultX,
        y: mousePosition.y - defaultY,
      }}
      transition={ANIMATION_CONFIG.exit}
      className={`absolute w-68 h-48 shadow-xl pointer-events-none ${card.classes}`}
    >
      <img
        src={card.url}
        alt=""
        className="w-full h-full object-cover rounded-md"
      />
    </motion.div>
  );
};

export default Card;

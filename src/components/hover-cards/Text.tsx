import { type RefObject, type MouseEvent } from "react";

interface TextProps {
  value: string;
  textId: string;
  textRef: RefObject<HTMLDivElement | HTMLHeadingElement | null>
  handleMouseMove: (event: MouseEvent<HTMLHeadingElement>) => void;
  handleTextHover: (event: MouseEvent<HTMLHeadingElement>) => void;
}

const Text = ({
  value,
  textId,
  textRef,
  handleMouseMove,
  handleTextHover,
}: TextProps) => {
  return (
    <h3
      ref={textRef}
      className="mb-14 cursor-pointer hover-text"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleTextHover}
      id={textId}
    >
      {value}
    </h3>
  );
};

export default Text;

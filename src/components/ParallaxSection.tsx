import { type ReactNode } from "react";

interface Props {
  bgImage: string;
  overlay?: string;
  className?: string;
  children: ReactNode;
  id?: string;
}

export function ParallaxSection({ bgImage, overlay = "linear-gradient(180deg, oklch(0.18 0.08 260 / 0.7), oklch(0.18 0.08 260 / 0.85))", className = "", children, id }: Props) {
  return (
    <section
      id={id}
      className={`relative parallax-bg ${className}`}
      style={{ backgroundImage: `${overlay}, url(${bgImage})` }}
    >
      {children}
    </section>
  );
}

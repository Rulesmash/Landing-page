import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

type StarBorderProps<T extends ElementType = "button"> = {
  as?: T;
  className?: string;
  innerClassName?: string;
  color?: string;
  speed?: string;
  thickness?: number;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

export function StarBorder<T extends ElementType = "button">({
  as,
  className = "",
  innerClassName = "",
  color = "#FF4D42",
  speed = "5s",
  thickness = 1.5,
  children,
  ...rest
}: StarBorderProps<T>) {
  const Component = as ?? "button";

  return (
    <Component
      className={`star-border-container ${className}`.trim()}
      style={{ padding: `${thickness}px` }}
      {...rest}
    >
      <span
        className="star-border-glow star-border-glow-bottom"
        aria-hidden="true"
        style={{
          background: `radial-gradient(circle, ${color}, transparent 15%)`,
          animationDuration: speed,
        }}
      />
      <span
        className="star-border-glow star-border-glow-top"
        aria-hidden="true"
        style={{
          background: `radial-gradient(circle, ${color}, transparent 15%)`,
          animationDuration: speed,
        }}
      />
      <span className={`star-border-inner ${innerClassName}`.trim()}>{children}</span>
    </Component>
  );
}

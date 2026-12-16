import type { CSSProperties } from "react";
import type { JSX } from "react/jsx-runtime";

export const RadialProgress = ({
  className,
  value,
  size,
}: {
  className: string;
  value: number;
  size: number;
}): JSX.Element => {
  const style = {
    "--value": `${value}`,
    "--size": `${size}px`,
    "--thickness": "7px",
  } as CSSProperties;

  return (
    <div
      className={`radial-progress ${className}`}
      style={style}
      aria-valuenow={value}
      role="progressbar"
    />
  );
};

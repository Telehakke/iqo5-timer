import type { JSX } from "react/jsx-runtime";

export const LinearProgress = ({ value }: { value: number }): JSX.Element => {
  return <progress className="progress progress-primary bg-base-300 h-1" value={value} max="100" />;
};

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { JSX } from "react/jsx-runtime";

export const Range = ({
  label,
  disabled,
  min,
  max,
  step,
  defaultValue,
  onChange,
}: {
  label: (value: number) => ReactNode;
  disabled: boolean;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  onChange: (value: number) => void;
}): JSX.Element => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [value, setValue] = useState(defaultValue);

  useEffect(() => {
    const input = inputRef.current;
    if (input == null) return;

    const handleChange = (): void => {
      onChange(input.valueAsNumber);
    };
    input.addEventListener("change", handleChange);
    return (): void => {
      input.removeEventListener("change", handleChange);
    };
  }, [onChange]);

  return (
    <div className="flex flex-col gap-2">
      <div className="text-xs">{label(value)}</div>
      <input
        className="range range-primary w-full"
        type="range"
        disabled={disabled}
        min={min}
        max={max}
        step={step}
        defaultValue={defaultValue}
        onInput={(ev) => setValue(ev.currentTarget.valueAsNumber)}
        ref={inputRef}
      />
    </div>
  );
};

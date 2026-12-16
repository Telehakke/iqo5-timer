import { useState, type JSX, type ReactNode } from "react";
import { GhostButton } from "./Button";

export const Collapse = ({
  label,
  children,
}: {
  label: ReactNode;
  children: ReactNode;
}): JSX.Element => {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col items-start gap-4">
      <GhostButton onClick={() => setOpen((v) => !v)}>{label}</GhostButton>
      <div className="collapse overflow-hidden">
        <input className="hidden" type="checkbox" checked={open} readOnly />
        <div className="collapse-content p-0" key={`${open}`}>
          {children}
        </div>
      </div>
    </div>
  );
};

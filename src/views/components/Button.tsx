import type { ReactNode } from "react";
import type { JSX } from "react/jsx-runtime";

export const OutlineButton = ({
  label,
  onClick,
  children,
}: {
  label: ReactNode;
  onClick: () => void;
  children: ReactNode;
}): JSX.Element => {
  return (
    <div className="flex flex-col gap-2">
      <button className="btn btn-outline px-8" onClick={onClick}>
        {children}
      </button>
      <p className="text-center text-xs">{label}</p>
    </div>
  );
};

export const GhostButton = ({
  onClick,
  children,
}: {
  onClick: () => void;
  children: ReactNode;
}): JSX.Element => {
  return (
    <button className="btn btn-ghost" onClick={onClick}>
      {children}
    </button>
  );
};

export const GhostSuccessButton = ({
  disabled,
  onClick,
  children,
}: {
  disabled: boolean;
  onClick: () => void;
  children: ReactNode;
}): JSX.Element => {
  return (
    <button
      className={`btn btn-ghost btn-success ${disabled ? "btn-disabled" : ""}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export const GhostWarningButton = ({
  disabled,
  onClick,
  children,
}: {
  disabled: boolean;
  onClick: () => void;
  children: ReactNode;
}): JSX.Element => {
  return (
    <button
      className={`btn btn-ghost btn-warning ${disabled ? "btn-disabled" : ""}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

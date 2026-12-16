import { SettingsIcon } from "lucide-react";
import type { JSX } from "react/jsx-runtime";
import { Collapse } from "../components/Collapse";
import { MaxMsecRange } from "./MaxMsecRange";
import { MaxPuffRange } from "./MaxPuffRange";

export const Settings = (): JSX.Element => {
  return (
    <Collapse label={<SettingsIcon />}>
      <div className="flex flex-col gap-2">
        <MaxMsecRange />
        <MaxPuffRange />
      </div>
    </Collapse>
  );
};

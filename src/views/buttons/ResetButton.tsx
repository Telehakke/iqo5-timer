import { atom, useSetAtom } from "jotai";
import { RotateCcw } from "lucide-react";
import type { JSX } from "react/jsx-runtime";
import { countdownTimerAtom, timerDataAtom, timerStateAtom, userSettingsAtom } from "../../atoms";
import { createTimerData } from "../../models/timerData";
import { createCurrentMsec } from "../../models/valueObjects/currentMsec";
import { OutlineButton } from "../components/Button";

export const ResetButton = (): JSX.Element => {
  const handleClick = useSetAtom(handleClickAtom);

  return (
    <OutlineButton label="Reset" onClick={handleClick}>
      <RotateCcw />
    </OutlineButton>
  );
};

/* -------------------------------------------------------------------------- */

const handleClickAtom = atom(null, (get, set) => {
  set(timerStateAtom, "standby");
  const { maxMsec, maxPuff } = get(userSettingsAtom);
  set(timerDataAtom, createTimerData(maxMsec, createCurrentMsec(0, maxMsec), maxPuff));
  get(countdownTimerAtom).end();
});

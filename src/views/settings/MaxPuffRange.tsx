import { atom, useAtomValue, useSetAtom } from "jotai";
import { selectAtom } from "jotai/utils";
import type { JSX } from "react/jsx-runtime";
import { timerDataAtom, timerStateAtom, userSettingsAtom } from "../../atoms";
import { createTimerData } from "../../models/timerData";
import { setMaxPuff, UserSettingsRepository } from "../../models/userSettings";
import { createCurrentMsec } from "../../models/valueObjects/currentMsec";
import { createMaxPuff, MAX_PUFF_MAX, MAX_PUFF_MIN } from "../../models/valueObjects/maxPuff";
import { Range } from "../components/Range";

const maxPuffAtom = selectAtom(userSettingsAtom, (v) => v.maxPuff);

export const MaxPuffRange = (): JSX.Element => {
  const maxPuff = useAtomValue(maxPuffAtom);
  const timerState = useAtomValue(timerStateAtom);
  const handleChange = useSetAtom(handleChangeAtom);

  return (
    <Range
      label={(v) => `パフ数: ${v}`}
      disabled={timerState !== "standby"}
      min={MAX_PUFF_MIN}
      max={MAX_PUFF_MAX}
      step={1}
      defaultValue={maxPuff}
      onChange={handleChange}
    />
  );
};

/* -------------------------------------------------------------------------- */

const handleChangeAtom = atom(null, (get, set, value: number) => {
  const { maxMsec } = get(userSettingsAtom);
  const currentMsec = createCurrentMsec(0, maxMsec);
  const maxPuff = createMaxPuff(value);
  const timerData = createTimerData(maxMsec, currentMsec, maxPuff);
  set(userSettingsAtom, (v) => setMaxPuff(v, maxPuff, new UserSettingsRepository()));
  set(timerDataAtom, timerData);
});

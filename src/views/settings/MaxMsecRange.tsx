import { atom, useAtomValue, useSetAtom } from "jotai";
import { selectAtom } from "jotai/utils";
import type { JSX } from "react/jsx-runtime";
import { timerDataAtom, timerStateAtom, userSettingsAtom } from "../../atoms";
import { createTimerData } from "../../models/timerData";
import { setMaxMsec, UserSettingsRepository } from "../../models/userSettings";
import { createCurrentMsec } from "../../models/valueObjects/currentMsec";
import { createMaxMsec, MAX_MSEC_MAX, MAX_MSEC_MIN } from "../../models/valueObjects/maxMsec";
import { Range } from "../components/Range";

const maxMsecAtom = selectAtom(userSettingsAtom, (v) => v.maxMsec);

export const MaxMsecRange = (): JSX.Element => {
  const maxMsec = useAtomValue(maxMsecAtom);
  const timerState = useAtomValue(timerStateAtom);
  const handleChange = useSetAtom(handleChangeAtom);

  return (
    <Range
      label={(v) => `時間: ${formatMmSs(v)}`}
      disabled={timerState !== "standby"}
      min={MAX_MSEC_MIN}
      max={MAX_MSEC_MAX}
      step={10000}
      defaultValue={maxMsec}
      onChange={handleChange}
    />
  );
};

/* -------------------------------------------------------------------------- */

const formatMmSs = (value: number): string => {
  const minute = `${Math.floor(value / 60000)}`.padStart(2, "0");
  const second = `${Math.floor((value / 1000) % 60)}`.padStart(2, "0");
  return `${minute}:${second}`;
};

const handleChangeAtom = atom(null, (get, set, value: number) => {
  const maxMsec = createMaxMsec(value);
  const currentMsec = createCurrentMsec(0, maxMsec);
  const { maxPuff } = get(userSettingsAtom);
  const timerData = createTimerData(maxMsec, currentMsec, maxPuff);
  set(userSettingsAtom, (v) => setMaxMsec(v, maxMsec, new UserSettingsRepository()));
  set(timerDataAtom, timerData);
});

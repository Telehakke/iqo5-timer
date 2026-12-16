import { useAtomValue } from "jotai";
import { selectAtom } from "jotai/utils";
import type { JSX } from "react/jsx-runtime";
import { prevTimerDataAtom, timerDataAtom } from "../../atoms";
import { RadialProgress } from "../components/RadialProgress";

export const IntervalIndicator = (): JSX.Element => {
  return (
    <div className="relative">
      <IntervalTimeProgress />
      <IntervalRemainingTime />
    </div>
  );
};

/* -------------------------------------------------------------------------- */

const prevIntervalTimeProgressAtom = selectAtom(prevTimerDataAtom, (v) => v.intervalTimeProgress);
const intervalTimeProgressAtom = selectAtom(timerDataAtom, (v) => v.intervalTimeProgress);

const IntervalTimeProgress = (): JSX.Element => {
  const prevIntervalTimeProgress = useAtomValue(prevIntervalTimeProgressAtom);
  const intervalTimeProgress = useAtomValue(intervalTimeProgressAtom);
  const enableAnimation = intervalTimeProgress >= prevIntervalTimeProgress;

  return (
    <RadialProgress
      className={`text-primary radial-progress-soft-flat ${enableAnimation ? "duration-100" : "duration-0"}`}
      value={intervalTimeProgress}
      size={160}
    />
  );
};

/* -------------------------------------------------------------------------- */

const intervalRemainingTimeAtom = selectAtom(timerDataAtom, (v) => v.intervalRemainingTime);

const IntervalRemainingTime = (): JSX.Element => {
  const intervalRemainingTime = useAtomValue(intervalRemainingTimeAtom);
  const [minute, second] = intervalRemainingTime.split(".");

  return (
    <div className="absolute top-1/2 left-1/2 -translate-1/2 text-6xl">
      {minute}
      <span className="text-base-300 absolute bottom-0.5 text-lg">{second}</span>
    </div>
  );
};

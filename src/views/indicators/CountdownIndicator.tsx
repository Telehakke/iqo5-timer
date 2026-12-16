import { useAtomValue } from "jotai";
import { selectAtom } from "jotai/utils";
import type { JSX } from "react/jsx-runtime";
import { timerDataAtom } from "../../atoms";
import { RadialProgress } from "../components/RadialProgress";

export const CountdownIndicator = (): JSX.Element => {
  return (
    <div className="relative">
      <CountdownProgress />
      <RemainingTime />
    </div>
  );
};

/* -------------------------------------------------------------------------- */

const countdownProgressAtom = selectAtom(timerDataAtom, (v) => v.countdownProgress);

const CountdownProgress = (): JSX.Element => {
  const countdownProgress = useAtomValue(countdownProgressAtom);

  return (
    <RadialProgress
      className="text-success radial-progress-flat duration-100"
      value={countdownProgress}
      size={168}
    />
  );
};

/* -------------------------------------------------------------------------- */

const remainingTimeAtom = selectAtom(timerDataAtom, (v) => v.remainingTime);

const RemainingTime = (): JSX.Element => {
  const remainingTime = useAtomValue(remainingTimeAtom);

  return <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-lg">{remainingTime}</p>;
};

import { atom, useAtom, useAtomValue, useSetAtom } from "jotai";
import { Pause, StepForward, Timer } from "lucide-react";
import type { JSX } from "react/jsx-runtime";
import {
  countdownTimerAtom,
  prevTimerDataAtom,
  timerDataAtom,
  timerStateAtom,
  userSettingsAtom,
} from "../../atoms";
import { createTimerData } from "../../models/timerData";
import { createCurrentMsec } from "../../models/valueObjects/currentMsec";
import { OutlineButton } from "../components/Button";

export const ControlButton = (): JSX.Element => {
  return (
    <>
      <StartButton />
      <PauseButton />
      <ResumeButton />
    </>
  );
};

/* -------------------------------------------------------------------------- */

const StartButton = (): JSX.Element | null => {
  const [timerState, setTimerState] = useAtom(timerStateAtom);
  const startCountdown = useSetAtom(startCountdownAtom);

  const handleClick = (): void => {
    setTimerState("start");
    startCountdown();
  };

  if (timerState !== "standby") return null;
  return (
    <OutlineButton label="Start" onClick={handleClick}>
      <Timer />
    </OutlineButton>
  );
};

/* -------------------------------------------------------------------------- */

const PauseButton = (): JSX.Element | null => {
  const [timerState, setTimerState] = useAtom(timerStateAtom);
  const countdownTimer = useAtomValue(countdownTimerAtom);

  const handleClick = (): void => {
    setTimerState("pause");
    countdownTimer.pause();
  };

  if (timerState !== "start") return null;
  return (
    <OutlineButton label="Pause" onClick={handleClick}>
      <Pause />
    </OutlineButton>
  );
};

/* -------------------------------------------------------------------------- */

const ResumeButton = (): JSX.Element | null => {
  const [timerState, setTimerState] = useAtom(timerStateAtom);
  const startCountdown = useSetAtom(startCountdownAtom);

  const handleClick = (): void => {
    setTimerState("start");
    startCountdown();
  };

  if (timerState !== "pause") return null;
  return (
    <OutlineButton label="Resume" onClick={handleClick}>
      <StepForward />
    </OutlineButton>
  );
};

/* -------------------------------------------------------------------------- */

const startCountdownAtom = atom(null, (get, set) => {
  const timerData = get(timerDataAtom);
  const countdownTimer = get(countdownTimerAtom);
  countdownTimer.start(timerData, (newTimerData) => {
    if (newTimerData.currentMsec >= newTimerData.maxMsec) {
      countdownTimer.end();
      const { maxMsec, maxPuff } = get(userSettingsAtom);
      set(timerDataAtom, createTimerData(maxMsec, createCurrentMsec(0, maxMsec), maxPuff));
      set(timerStateAtom, "standby");
      return;
    }
    set(timerDataAtom, (prev) => {
      set(prevTimerDataAtom, prev);
      return newTimerData;
    });
  });
});

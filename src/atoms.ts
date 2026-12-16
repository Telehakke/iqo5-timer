import { atom } from "jotai";
import { CountdownTimer } from "./models/countdownTimer";
import { createTimerData } from "./models/timerData";
import type { TimerState } from "./models/timerState";
import { createUserSettings } from "./models/userSettings";
import { createCurrentMsec } from "./models/valueObjects/currentMsec";
import { createMaxMsec } from "./models/valueObjects/maxMsec";
import { createMaxPuff } from "./models/valueObjects/maxPuff";

export const userSettingsAtom = atom(createUserSettings());

export const prevTimerDataAtom = atom(
  createTimerData(createMaxMsec(), createCurrentMsec(0, createMaxMsec()), createMaxPuff()),
);

export const timerDataAtom = atom(
  createTimerData(createMaxMsec(), createCurrentMsec(0, createMaxMsec()), createMaxPuff()),
);

export const timerStateAtom = atom<TimerState>("standby");

export const countdownTimerAtom = atom(() => new CountdownTimer());

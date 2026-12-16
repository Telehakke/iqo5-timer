import { type CurrentMsec } from "./valueObjects/currentMsec";
import { type MaxMsec } from "./valueObjects/maxMsec";
import { type MaxPuff } from "./valueObjects/maxPuff";

export type TimerData = Readonly<{
  maxMsec: MaxMsec;
  currentMsec: CurrentMsec;
  remainingTime: string;
  countdownProgress: number;
  intervalRemainingTime: string;
  intervalTimeProgress: number;
  maxPuff: MaxPuff;
  puffCount: number;
  puffCountProgress: number;
}>;

export const createTimerData = (
  maxMsec: MaxMsec,
  currentMsec: CurrentMsec,
  maxPuff: MaxPuff,
): TimerData => {
  return {
    maxMsec,
    currentMsec,
    remainingTime: calculateRemainingTime(maxMsec, currentMsec),
    countdownProgress: calculateCountdownProgress(maxMsec, currentMsec),
    intervalRemainingTime: calculateIntervalRemainingTime(maxMsec, currentMsec, maxPuff),
    intervalTimeProgress: calculateIntervalTimeProgress(maxMsec, currentMsec, maxPuff),
    maxPuff,
    puffCount: calculatePuffCount(maxMsec, currentMsec, maxPuff),
    puffCountProgress: calculatePuffCountProgress(maxMsec, currentMsec, maxPuff),
  };
};

/** 残り時間を算出する */
export const calculateRemainingTime = (maxMsec: MaxMsec, currentMsec: CurrentMsec): string => {
  let remainingTime = maxMsec - currentMsec;
  const minute = Math.floor(remainingTime / 60000);
  const second = Math.floor((remainingTime / 1000) % 60);
  return `${minute}:${second.toString().padStart(2, "0")}`;
};

/** カウントダウンの進捗(0から100の範囲)を算出する */
export const calculateCountdownProgress = (maxMsec: MaxMsec, currentMsec: CurrentMsec): number => {
  return (currentMsec / maxMsec) * 100;
};

/** インターバルの残り時間を算出する */
export const calculateIntervalRemainingTime = (
  maxMsec: MaxMsec,
  currentMsec: CurrentMsec,
  maxPuff: MaxPuff,
): string => {
  const intervalMaxMsec = maxMsec / maxPuff;
  const remainingTime = intervalMaxMsec - (currentMsec % intervalMaxMsec);
  const second = Math.floor((remainingTime / 100) % 60000) / 10;
  return second.toFixed(1).padStart(4, "0");
};

/** インターバルの進捗(0から100未満の範囲)を算出する */
export const calculateIntervalTimeProgress = (
  maxMsec: MaxMsec,
  currentMsec: CurrentMsec,
  maxPuff: MaxPuff,
): number => {
  const intervalMaxMsec = maxMsec / maxPuff;
  const elapsedTime = currentMsec % intervalMaxMsec;
  return (elapsedTime / intervalMaxMsec) * 100;
};

/** パフ数を算出する */
export const calculatePuffCount = (
  maxMsec: MaxMsec,
  currentMsec: CurrentMsec,
  maxPuff: MaxPuff,
): number => {
  if (currentMsec === 0) return 0;
  const intervalMaxMsec = maxMsec / maxPuff;
  const puffCount = Math.floor(currentMsec / intervalMaxMsec) + 1;
  return Math.min(puffCount, maxPuff);
};

/** パフ数の進捗を(0から100の範囲)算出する */
export const calculatePuffCountProgress = (
  maxMsec: MaxMsec,
  currentMsec: CurrentMsec,
  maxPuff: MaxPuff,
): number => {
  if (currentMsec <= 0) return 0;
  const intervalMaxMsec = maxMsec / maxPuff;
  const puffCount = Math.floor(currentMsec / intervalMaxMsec) + 1;
  return (Math.min(puffCount, maxPuff) / maxPuff) * 100;
};

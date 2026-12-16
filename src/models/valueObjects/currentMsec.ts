import { isNumber } from "../../utils/isNumber";
import type { MaxMsec } from "./maxMsec";

declare const CurrentMsecBrand: unique symbol;

export type CurrentMsec = number & { [CurrentMsecBrand]: unknown };

/* -------------------------------------------------------------------------- */

export const CURRENT_MSEC_MIN = 0;

export const createCurrentMsec = (value: number, maxMsec: MaxMsec): CurrentMsec => {
  if (!isNumber(value)) return create(CURRENT_MSEC_MIN);
  return create(Math.max(Math.min(value, maxMsec), CURRENT_MSEC_MIN));
};

const create = (value: number): CurrentMsec => {
  return value as CurrentMsec;
};

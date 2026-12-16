import { isNumber } from "../../utils/isNumber";

declare const MaxMsecBrand: unique symbol;

export type MaxMsec = number & { [MaxMsecBrand]: unknown };

/* -------------------------------------------------------------------------- */

export const MAX_MSEC_MIN = 1 * 60 * 1000;
export const MAX_MSEC_MAX = 10 * 60 * 1000;
const MAX_MSEC_DEFAULT = 6 * 60 * 1000;

export const createMaxMsec = (value?: unknown): MaxMsec => {
  if (!isNumber(value)) return create(MAX_MSEC_DEFAULT);
  return create(Math.max(Math.min(value, MAX_MSEC_MAX), MAX_MSEC_MIN));
};

const create = (value: number): MaxMsec => {
  return value as MaxMsec;
};

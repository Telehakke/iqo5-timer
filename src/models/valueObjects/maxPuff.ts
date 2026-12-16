import { isNumber } from "../../utils/isNumber";

declare const MaxPuffBrand: unique symbol;

export type MaxPuff = number & { [MaxPuffBrand]: unknown };

/* -------------------------------------------------------------------------- */

export const MAX_PUFF_MIN = 1;
export const MAX_PUFF_MAX = 20;
const MAX_PUFF_DEFAULT = 14;

export const createMaxPuff = (value?: unknown): MaxPuff => {
  if (!isNumber(value)) return create(MAX_PUFF_DEFAULT);
  return create(Math.max(Math.min(value, MAX_PUFF_MAX), MAX_PUFF_MIN));
};

const create = (value: number): MaxPuff => {
  return value as MaxPuff;
};

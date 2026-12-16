import { describe, expect, it } from "vite-plus/test";
import {
  calculateCountdownProgress,
  calculateIntervalRemainingTime,
  calculateIntervalTimeProgress,
  calculatePuffCount,
  calculatePuffCountProgress,
  calculateRemainingTime,
} from "./timerData";
import { createCurrentMsec } from "./valueObjects/currentMsec";
import { createMaxMsec } from "./valueObjects/maxMsec";
import { createMaxPuff } from "./valueObjects/maxPuff";

const maxMsec = createMaxMsec(60000); // 1分
const maxPuff = createMaxPuff(6); // インターバルは10秒

describe("calculateRemainingTime", () => {
  // 正常系
  it("0ミリ秒経過で残り時間は1:00", () => {
    const currentMsec = createCurrentMsec(0, maxMsec);
    expect(calculateRemainingTime(maxMsec, currentMsec)).toBe("1:00");
  });

  it("1ミリ秒経過で残り時間は0:59", () => {
    const currentMsec = createCurrentMsec(1, maxMsec);
    expect(calculateRemainingTime(maxMsec, currentMsec)).toBe("0:59");
  });

  it("999ミリ秒経過で残り時間は0:59", () => {
    const currentMsec = createCurrentMsec(999, maxMsec);
    expect(calculateRemainingTime(maxMsec, currentMsec)).toBe("0:59");
  });

  it("1000ミリ秒経過で残り時間は0:59", () => {
    const currentMsec = createCurrentMsec(1000, maxMsec);
    expect(calculateRemainingTime(maxMsec, currentMsec)).toBe("0:59");
  });

  it("最大ミリ秒経過で残り時間は0:00", () => {
    const currentMsec = createCurrentMsec(maxMsec + 1, maxMsec);
    expect(calculateRemainingTime(maxMsec, currentMsec)).toBe("0:00");
  });

  // 異常系
  it("マイナス値を与えたとしても残り時間は1:00", () => {
    const currentMsec = createCurrentMsec(-1, maxMsec);
    expect(calculateRemainingTime(maxMsec, currentMsec)).toBe("1:00");
  });

  it("最大ミリ秒を超えたとしても残り時間は0:00", () => {
    const currentMsec = createCurrentMsec(maxMsec + 1, maxMsec);
    expect(calculateRemainingTime(maxMsec, currentMsec)).toBe("0:00");
  });
});

describe("calculateCountdownProgress", () => {
  // 正常系
  it("0ミリ秒経過で進捗は0", () => {
    const currentMsec = createCurrentMsec(0, maxMsec);
    expect(calculateCountdownProgress(maxMsec, currentMsec)).toBe(0);
  });

  it("半分の時間が経過で進捗は50", () => {
    const currentMsec = createCurrentMsec(maxMsec / 2, maxMsec);
    expect(calculateCountdownProgress(maxMsec, currentMsec)).toBe(50);
  });

  it("最大ミリ秒経過で進捗は100", () => {
    const currentMsec = createCurrentMsec(maxMsec, maxMsec);
    expect(calculateCountdownProgress(maxMsec, currentMsec)).toBe(100);
  });

  // 異常系
  it("マイナス値を与えたとしても進捗は0", () => {
    const currentMsec = createCurrentMsec(-1, maxMsec);
    expect(calculateCountdownProgress(maxMsec, currentMsec)).toBe(0);
  });

  // 異常系
  it("最大ミリ秒を超えたとしても進捗は100", () => {
    const currentMsec = createCurrentMsec(maxMsec + 1, maxMsec);
    expect(calculateCountdownProgress(maxMsec, currentMsec)).toBe(100);
  });
});

describe("calculateIntervalRemainingTime", () => {
  it("0ミリ秒経過で残り時間は10.0秒", () => {
    const currentMsec = createCurrentMsec(0, maxMsec);
    expect(calculateIntervalRemainingTime(maxMsec, currentMsec, maxPuff)).toBe("10.0");
  });

  it("100ミリ秒経過で残り時間は09.9秒", () => {
    const currentMsec = createCurrentMsec(100, maxMsec);
    expect(calculateIntervalRemainingTime(maxMsec, currentMsec, maxPuff)).toBe("09.9");
  });

  it("インターバルが終了する直前で残り時間は00.0秒", () => {
    const currentMsec = createCurrentMsec(9999, maxMsec);
    expect(calculateIntervalRemainingTime(maxMsec, currentMsec, maxPuff)).toBe("00.0");
  });

  it("次のインターバル突入で残り時間は10.0秒", () => {
    const currentMsec = createCurrentMsec(10000, maxMsec);
    expect(calculateIntervalRemainingTime(maxMsec, currentMsec, maxPuff)).toBe("10.0");
  });
});

describe("calculateIntervalTimeProgress", () => {
  // 正常系
  it("0ミリ秒経過で進捗は0", () => {
    const currentMsec = createCurrentMsec(0, maxMsec);
    expect(calculateIntervalTimeProgress(maxMsec, currentMsec, maxPuff)).toBe(0);
  });

  it("インターバルの半分の時間が経過で進捗は50", () => {
    const currentMsec = createCurrentMsec(5000, maxMsec);
    expect(calculateIntervalTimeProgress(maxMsec, currentMsec, maxPuff)).toBe(50);
  });

  it("次のインターバル突入で進捗は0", () => {
    const currentMsec = createCurrentMsec(10000, maxMsec);
    expect(calculateIntervalTimeProgress(maxMsec, currentMsec, maxPuff)).toBe(0);
  });

  // 異常系
  it("マイナス値を与えたとしても進捗は0", () => {
    const currentMsec = createCurrentMsec(-1, maxMsec);
    expect(calculateIntervalTimeProgress(maxMsec, currentMsec, maxPuff)).toBe(0);
  });
});

describe("calculatePuffCount", () => {
  // 正常系
  it("0ミリ秒経過でパフ数は0", () => {
    const currentMsec = createCurrentMsec(0, maxMsec);
    expect(calculatePuffCount(maxMsec, currentMsec, maxPuff)).toBe(0);
  });

  it("1ミリ秒経過でパフ数は1", () => {
    const currentMsec = createCurrentMsec(1, maxMsec);
    expect(calculatePuffCount(maxMsec, currentMsec, maxPuff)).toBe(1);
  });

  it("インターバルが終了する直前でパフ数は1", () => {
    const currentMsec = createCurrentMsec(9999, maxMsec);
    expect(calculatePuffCount(maxMsec, currentMsec, maxPuff)).toBe(1);
  });

  it("次のインターバル突入でパフ数は2", () => {
    const currentMsec = createCurrentMsec(10000, maxMsec);
    expect(calculatePuffCount(maxMsec, currentMsec, maxPuff)).toBe(2);
  });

  // 異常系
  it("最大パフ数をこえたとしてもパフ数は最大値", () => {
    const currentMsec = createCurrentMsec(maxMsec + 1, maxMsec);
    expect(calculatePuffCount(maxMsec, currentMsec, maxPuff)).toBe(6);
  });
});

describe("calculatePuffCountProgress", () => {
  // 正常系
  it("パフ数0であれば進捗は0", () => {
    const currentMsec = createCurrentMsec(0, maxMsec);
    expect(calculatePuffCountProgress(maxMsec, currentMsec, maxPuff)).toBe(0);
  });

  it("パフ数1であれば進捗は6分の1(約16.6%)", () => {
    const currentMsec = createCurrentMsec(1, maxMsec);
    expect(calculatePuffCountProgress(maxMsec, currentMsec, maxPuff)).toBe(16.666666666666664);
  });

  it("最大パフ数であれば進捗は100", () => {
    const currentMsec = createCurrentMsec(maxMsec, maxMsec);
    expect(calculatePuffCountProgress(maxMsec, currentMsec, maxPuff)).toBe(100);
  });

  // 異常系
  it("マイナス値を与えたとしても進捗は100", () => {
    const currentMsec = createCurrentMsec(-1, maxMsec);
    expect(calculatePuffCountProgress(maxMsec, currentMsec, maxPuff)).toBe(0);
  });

  it("最大パフ数を超えたとしても進捗は100", () => {
    const currentMsec = createCurrentMsec(maxMsec + 1, maxMsec);
    expect(calculatePuffCountProgress(maxMsec, currentMsec, maxPuff)).toBe(100);
  });
});

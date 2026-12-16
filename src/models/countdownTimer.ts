import { createTimerData, type TimerData } from "./timerData";
import { createCurrentMsec } from "./valueObjects/currentMsec";

export class CountdownTimer {
  private timerId: number | undefined = undefined;
  private prevTime = 0;
  private elapsedTime = 0;

  /** カウントダウンを開始 */
  start(timerData: TimerData, callback: (timerData: TimerData) => void): void {
    this.prevTime = new Date().getTime();
    this.timerId = window.setInterval(() => {
      const currentTime = new Date().getTime();
      this.elapsedTime += currentTime - this.prevTime;
      this.prevTime = currentTime;
      callback(
        createTimerData(
          timerData.maxMsec,
          createCurrentMsec(this.elapsedTime, timerData.maxMsec),
          timerData.maxPuff,
        ),
      );
    }, 100);
  }

  /** カウントダウンを一時停止 */
  pause(): void {
    window.clearInterval(this.timerId);
  }

  /** カウントダウンを停止 */
  end(): void {
    window.clearInterval(this.timerId);
    this.prevTime = 0;
    this.elapsedTime = 0;
  }
}

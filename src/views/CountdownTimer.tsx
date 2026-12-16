import { useRef } from "react";
import type { JSX } from "react/jsx-runtime";
import alarm from "../assets/alarm.mp3";
import { Fonts } from "../utils/fonts";
import { ControlButton } from "./buttons/ControlButton";
import { ResetButton } from "./buttons/ResetButton";
import { SoundToggleButton } from "./buttons/SoundToggleButton";
import { CountdownIndicator } from "./indicators/CountdownIndicator";
import { IntervalIndicator } from "./indicators/IntervalIndicator";
import { PuffIndicator } from "./indicators/PuffIndicator";
import { Settings } from "./settings/Settings";

export const CountdownTimer = ({ className }: { className: string }): JSX.Element => {
  const audio = useRef<HTMLAudioElement | null>(null);

  return (
    <div className={`flex flex-col gap-4 ${className}`}>
      <div className="flex flex-col gap-2">
        <div className={`relative mx-auto w-max ${Fonts.shareTechMonoRegular}`}>
          <CountdownIndicator />
          <div className="absolute top-1/2 left-1/2 -translate-1/2">
            <IntervalIndicator />
          </div>
        </div>
        <div className="">
          <PuffIndicator audio={audio} />
        </div>
      </div>
      <div className="flex items-start justify-between">
        <div className="flex gap-4">
          <ControlButton />
          <ResetButton />
        </div>
        <SoundToggleButton />
      </div>
      <Settings />
      <audio src={alarm} ref={audio} />
    </div>
  );
};

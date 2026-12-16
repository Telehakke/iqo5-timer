import { useAtomValue } from "jotai";
import { selectAtom } from "jotai/utils";
import { useEffect, type RefObject } from "react";
import type { JSX } from "react/jsx-runtime";
import { prevTimerDataAtom, timerDataAtom, userSettingsAtom } from "../../atoms";
import { LinearProgress } from "../components/LinearProgress";

type Audio = RefObject<HTMLAudioElement | null>;

export const PuffIndicator = ({ audio }: { audio: Audio }): JSX.Element => {
  return (
    <div className="flex flex-col gap-1">
      <PuffCount audio={audio} />
      <PuffCountProgress />
    </div>
  );
};

/* -------------------------------------------------------------------------- */

const prevPuffCountAtom = selectAtom(prevTimerDataAtom, (v) => v.puffCount);
const puffCountAtom = selectAtom(timerDataAtom, (v) => v.puffCount);
const maxPuffAtom = selectAtom(timerDataAtom, (v) => v.maxPuff);
const onSoundAtom = selectAtom(userSettingsAtom, (v) => v.onSound);

const PuffCount = ({ audio }: { audio: Audio }): JSX.Element => {
  const prevPuffCount = useAtomValue(prevPuffCountAtom);
  const puffCount = useAtomValue(puffCountAtom);
  const maxPuff = useAtomValue(maxPuffAtom);
  const onSound = useAtomValue(onSoundAtom);

  useEffect(() => {
    if (onSound && prevPuffCount < puffCount) void audio.current?.play();
  }, [audio, onSound, prevPuffCount, puffCount]);

  return <p className="text-xs">{`${puffCount}/${maxPuff} puff`}</p>;
};

/* -------------------------------------------------------------------------- */

const puffCountProgressAtom = selectAtom(timerDataAtom, (v) => v.puffCountProgress);

const PuffCountProgress = (): JSX.Element => {
  const puffCountProgress = useAtomValue(puffCountProgressAtom);

  return <LinearProgress value={puffCountProgress} />;
};

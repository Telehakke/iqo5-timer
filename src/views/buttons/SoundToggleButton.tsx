import { useAtomValue, useSetAtom } from "jotai";
import { selectAtom } from "jotai/utils";
import { Volume2, VolumeX } from "lucide-react";
import type { JSX } from "react/jsx-runtime";
import { timerStateAtom, userSettingsAtom } from "../../atoms";
import { setOnSound, UserSettingsRepository } from "../../models/userSettings";
import { GhostSuccessButton, GhostWarningButton } from "../components/Button";

export const SoundToggleButton = (): JSX.Element => {
  return (
    <>
      <MuteButton />
      <UnmuteButton />
    </>
  );
};

/* -------------------------------------------------------------------------- */

const onSoundAtom = selectAtom(userSettingsAtom, (v) => v.onSound);

const MuteButton = (): JSX.Element | null => {
  const setUserSettings = useSetAtom(userSettingsAtom);
  const timerState = useAtomValue(timerStateAtom);
  const onSound = useAtomValue(onSoundAtom);

  const handleClick = (): void => {
    setUserSettings((v) => setOnSound(v, true, new UserSettingsRepository()));
  };

  if (onSound) return null;
  return (
    <GhostWarningButton disabled={timerState !== "standby"} onClick={handleClick}>
      <VolumeX />
    </GhostWarningButton>
  );
};

/* -------------------------------------------------------------------------- */

const UnmuteButton = (): JSX.Element | null => {
  const setUserSettings = useSetAtom(userSettingsAtom);
  const timerState = useAtomValue(timerStateAtom);
  const onSound = useAtomValue(onSoundAtom);

  const handleClick = (): void => {
    setUserSettings((v) => setOnSound(v, false, new UserSettingsRepository()));
  };

  if (!onSound) return null;
  return (
    <GhostSuccessButton disabled={timerState !== "standby"} onClick={handleClick}>
      <Volume2 />
    </GhostSuccessButton>
  );
};

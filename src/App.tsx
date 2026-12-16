import { atom, useSetAtom } from "jotai";
import { useEffect } from "react";
import type { JSX } from "react/jsx-runtime";
import githubMarkWhiteSVG from "./assets/github-mark-white.svg";
import githubMarkSVG from "./assets/github-mark.svg";
import { timerDataAtom, userSettingsAtom } from "./atoms";
import { createTimerData } from "./models/timerData";
import { UserSettingsRepository } from "./models/userSettings";
import { createCurrentMsec } from "./models/valueObjects/currentMsec";
import { Fonts } from "./utils/fonts";
import { CountdownTimer } from "./views/CountdownTimer";

export const App = (): JSX.Element => {
  const initialize = useSetAtom(initializeAtom);

  useEffect(() => {
    initialize();
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={`mx-auto flex min-h-dvh max-w-md flex-col gap-4 p-4 ${Fonts.michromaRegular}`}>
      <Header />
      <CountdownTimer className="flex-1" />
      <Footer />
    </div>
  );
};

/* -------------------------------------------------------------------------- */

const Header = (): JSX.Element => {
  return (
    <h1 className="text-center text-4xl">
      <span className="bg-linear-to-r from-cyan-500 via-blue-500 to-purple-500 bg-clip-text text-transparent">
        IQO5 Timer
      </span>
    </h1>
  );
};

/* -------------------------------------------------------------------------- */

const Footer = (): JSX.Element => {
  return (
    <div className="flex items-center justify-center gap-4">
      <div className="flex items-center gap-2">
        <a className="flex-none" href="https://github.com/Telehakke/iqo5-timer" target="_blank">
          <picture className="hover:opacity-70">
            <source srcSet={githubMarkWhiteSVG} media="(prefers-color-scheme: dark)" />
            <img src={githubMarkSVG} className="h-6 w-6" />
          </picture>
        </a>
        <small>© 2024-2026 Telehakke</small>
      </div>
      <a
        className="text-sm text-nowrap underline"
        href="https://github.com/Telehakke/iqo5-timer/blob/main/docs/licenses.md"
        target="_blank"
      >
        OSSライセンス
      </a>
    </div>
  );
};

/* -------------------------------------------------------------------------- */

const initializeAtom = atom(null, (_, set) => {
  const repository = new UserSettingsRepository();
  const userSettings = repository.load();
  const timerData = createTimerData(
    userSettings.maxMsec,
    createCurrentMsec(0, userSettings.maxMsec),
    userSettings.maxPuff,
  );
  set(userSettingsAtom, userSettings);
  set(timerDataAtom, timerData);
});

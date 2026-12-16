import { isNotNull } from "../utils/isNotNull";
import { createMaxMsec, type MaxMsec } from "./valueObjects/maxMsec";
import { createMaxPuff, type MaxPuff } from "./valueObjects/maxPuff";

type UserSettings = Readonly<{
  maxMsec: MaxMsec;
  maxPuff: MaxPuff;
  onSound: boolean;
}>;

export const createUserSettings = (value?: unknown): UserSettings => {
  if (!isNotNull(value)) {
    return { maxMsec: createMaxMsec(), maxPuff: createMaxPuff(), onSound: true };
  }

  const v = value as UserSettings;
  return {
    maxMsec: createMaxMsec(v.maxMsec),
    maxPuff: createMaxPuff(v.maxPuff),
    onSound: v.onSound,
  };
};

export class UserSettingsRepository {
  private readonly KEY = "iqo5Timer";

  load(): UserSettings {
    const data = window.localStorage.getItem(this.KEY);
    if (data == null) return createUserSettings();
    return createUserSettings(JSON.parse(data));
  }

  save(userSettings: UserSettings): void {
    window.localStorage.setItem(this.KEY, JSON.stringify(userSettings));
  }
}

export const setMaxMsec = (
  input: UserSettings,
  maxMsec: MaxMsec,
  repository: UserSettingsRepository,
): UserSettings => {
  const userSettings: UserSettings = { ...input, maxMsec };
  repository.save(userSettings);
  return userSettings;
};

export const setMaxPuff = (
  input: UserSettings,
  maxPuff: MaxPuff,
  repository: UserSettingsRepository,
): UserSettings => {
  const userSettings: UserSettings = { ...input, maxPuff };
  repository.save(userSettings);
  return userSettings;
};

export const setOnSound = (
  input: UserSettings,
  onSound: boolean,
  repository: UserSettingsRepository,
): UserSettings => {
  const userSettings: UserSettings = { ...input, onSound };
  repository.save(userSettings);
  return userSettings;
};

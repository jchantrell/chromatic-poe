import { isDefined } from "@app/lib/utils";
import { resolveDefaultSoundDisplayName } from "./sounds";

export type RgbColor = { r: number; g: number; b: number; a: number };
export type ColorAction = RgbColor & { enabled: boolean };

/**
 * PoE default styling applied when a rule doesn't explicitly set colors.
 * Used as fallback in previews and serialization omission logic.
 */
export const DEFAULT_STYLE = {
  text: { r: 200, g: 200, b: 200, a: 240 },
  background: { r: 19, g: 14, b: 6, a: 240 },
};

export enum Color {
  Red = "Red",
  Green = "Green",
  Blue = "Blue",
  Brown = "Brown",
  White = "White",
  Yellow = "Yellow",
  Cyan = "Cyan",
  Grey = "Grey",
  Orange = "Orange",
  Pink = "Pink",
  Purple = "Purple",
}

export const colors = {
  [Color.Red]: "#f80c1e",
  [Color.Brown]: "#8d1801",
  [Color.Orange]: "#e97000",
  [Color.Yellow]: "#be9a30",
  [Color.Green]: "#1e9912",
  [Color.Cyan]: "#0ca1b9",
  [Color.Blue]: "#114dab",
  [Color.Purple]: "#5d0f8c",
  [Color.Pink]: "#dc62cb",
  [Color.Grey]: "#1d1d1d",
  [Color.White]: "#a8babd",
};

export type Actions = {
  fontSize?: number;
  text?: ColorAction;
  border?: ColorAction;
  background?: ColorAction;
  dropSound?: { enabled: boolean; toggle: boolean; ifAlertSound?: boolean };
  icon?: { size: IconSize; shape: Shape; color: Color; enabled: boolean };
  beam?: { temp: boolean; color: Color; enabled: boolean };
  sound?: {
    path: { value: string; path?: string; type: "custom" | "default" };
    volume: number;
    enabled: boolean;
    positional?: boolean;
    optional?: boolean;
  };
  /** Action lines kept verbatim, e.g. disabling forms like "PlayEffect None". */
  passthrough?: string[];
};

export enum IconSize {
  Large = "Large",
  Medium = "Medium",
  Small = "Small",
}

export enum Shape {
  Circle = "Circle",
  Diamond = "Diamond",
  Hexagon = "Hexagon",
  Square = "Square",
  Star = "Star",
  Triangle = "Triangle",
  Cross = "Cross",
  Moon = "Moon",
  Raindrop = "Raindrop",
  Kite = "Kite",
  Pentagon = "Pentagon",
  UpsideDownHouse = "UpsideDownHouse",
}

export enum Beam {
  Perm = "",
  Temp = "Temp",
}

function getIconSize(size: IconSize) {
  if (size === IconSize.Small) {
    return 2;
  }
  if (size === IconSize.Medium) {
    return 1;
  }
  if (size === IconSize.Large) {
    return 0;
  }
  return 2;
}

function round(value: number) {
  return Math.round(value);
}
export function setBorderColor(color: RgbColor) {
  return `SetBorderColor ${round(color.r)} ${round(color.g)} ${round(color.b)}${isDefined(color.a) ? ` ${Math.floor(color.a)}` : ""}`;
}
export function setTextColor(color: RgbColor) {
  return `SetTextColor ${round(color.r)} ${round(color.g)} ${round(color.b)}${isDefined(color.a) ? ` ${Math.floor(color.a)}` : ""}`;
}
export function setBackgroundColor(color: RgbColor) {
  return `SetBackgroundColor ${round(color.r)} ${round(color.g)} ${round(color.b)}${isDefined(color.a) ? ` ${Math.floor(color.a)}` : ""}`;
}
export function setFontSize(size: number) {
  return `SetFontSize ${size}`;
}
export function dropSound(enable: boolean, ifAlertSound?: boolean) {
  return `${enable ? "EnableDropSound" : "DisableDropSound"}${ifAlertSound ? "IfAlertSound" : ""}`;
}
export function alertSound(sound: NonNullable<Actions["sound"]>) {
  const volume = Number.isFinite(sound.volume) ? ` ${sound.volume}` : "";
  if (sound.path.type === "default") {
    const keyword = sound.positional
      ? "PlayAlertSoundPositional"
      : "PlayAlertSound";
    return `${keyword} ${resolveDefaultSoundDisplayName(sound.path.value)}${volume}`;
  }
  const keyword = sound.optional
    ? "CustomAlertSoundOptional"
    : "CustomAlertSound";
  return `${keyword} "${sound.path.path}"${volume}`;
}
export function minimapIcon(size: IconSize, color: Color, shape: Shape) {
  return `MinimapIcon ${getIconSize(size)} ${color} ${shape}`;
}
export function playEffect(color: Color, temporary?: boolean) {
  return `PlayEffect ${color}${temporary ? " Temp" : ""}`;
}

const PASSTHROUGH_KEYS = {
  icon: /^MinimapIcon\b/,
  beam: /^PlayEffect\b/,
  sound: /^(PlayAlertSound|CustomAlertSound)/,
} as const;

export function serializeActions(actions: Actions) {
  const enabled = (["icon", "beam", "sound"] as const).filter(
    (key) => actions[key]?.enabled,
  );
  const strs = (actions.passthrough ?? []).filter(
    (line) => !enabled.some((key) => PASSTHROUGH_KEYS[key].test(line)),
  );

  if (actions.fontSize) {
    strs.push(setFontSize(actions.fontSize));
  }
  if (actions.text?.enabled) {
    strs.push(setTextColor(actions.text));
  }
  if (actions.border?.enabled) {
    strs.push(setBorderColor(actions.border));
  }
  if (actions.background?.enabled) {
    strs.push(setBackgroundColor(actions.background));
  }
  if (actions.icon?.enabled) {
    strs.push(
      minimapIcon(actions.icon.size, actions.icon.color, actions.icon.shape),
    );
  }
  if (actions.dropSound?.enabled) {
    strs.push(
      dropSound(actions.dropSound.toggle, actions.dropSound.ifAlertSound),
    );
  }
  if (actions.sound?.enabled && actions.sound.path.value !== "") {
    strs.push(alertSound(actions.sound));
  }
  if (actions.beam?.enabled) {
    strs.push(playEffect(actions.beam.color, actions.beam.temp));
  }

  return strs;
}

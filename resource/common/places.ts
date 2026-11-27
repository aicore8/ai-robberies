import { bool, int, str, type Vec4 } from "@aicore8/lib/shared";
import { optional4, point, type Point } from "./point";

export interface Place {
  id: string;
  label: string;
  coords: Point;
  /** Officers on duty needed before anything here can be robbed. */
  minPolice: number;
  /** Minutes a robbed target stays empty (and an opened door open). */
  cooldown: number;
  /** Percent chance the first target of a visit alerts the police. */
  alertChance: number;
  /** Server hours (0-23, both included) when it can be robbed; equal = always (kora_robberies). */
  openFrom: number;
  openTo: number;
  /** Percent chance a robbed register leaves a note with this place's safe code (kora_robberies' sticky note). */
  noteChance: number;
  blip: boolean;
  /** Houses: where a robber appears inside after breaking in (the exit prompt is there too); null for other places. */
  interior: Vec4 | null;
}

/** One place record (`panel.records` / `world.records`). */
export function readPlace(id: string, v: Record<string, unknown>): Place {
  return {
    id,
    label: str(v.label, id, 48),
    coords: point(v.coords),
    minPolice: int(v.minPolice, 0, 0, 32),
    cooldown: int(v.cooldown, 30, 1, 1440),
    alertChance: int(v.alertChance, 100, 0, 100),
    openFrom: int(v.openFrom, 0, 0, 23),
    openTo: int(v.openTo, 0, 0, 23),
    noteChance: int(v.noteChance, 0, 0, 100),
    blip: bool(v.blip, false),
    interior: optional4(v.interior),
  };
}

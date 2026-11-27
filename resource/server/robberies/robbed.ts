import { GlobalGroup, stateBoolean } from "@aicore8/lib/server";
import { ROBBED_PREFIX } from "common/robbery";

export const robbed = new GlobalGroup(ROBBED_PREFIX, stateBoolean);

/** ai-smallresources' readable note: a register's safe code note is one with `robberyPlace` in its metadata. */
export const NOTE_ITEM = "note";

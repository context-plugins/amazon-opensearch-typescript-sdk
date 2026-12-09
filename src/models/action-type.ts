import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of Auto-Tune action. */
export const ActionType = {
  JvmHeapSizeTuning: "JVM_HEAP_SIZE_TUNING",
  JvmYoungGenTuning: "JVM_YOUNG_GEN_TUNING",
} as const;
export type ActionType = (typeof ActionType)[keyof typeof ActionType] | (string & {});

export const actionTypeSchema: EnumSchema<ActionType> = s.enumOf<ActionType>(ActionType);

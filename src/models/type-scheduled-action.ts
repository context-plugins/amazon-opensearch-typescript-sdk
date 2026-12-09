import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of action that will be taken on the domain. */
export const TypeScheduledAction = {
  ServiceSoftwareUpdate: "SERVICE_SOFTWARE_UPDATE",
  JvmHeapSizeTuning: "JVM_HEAP_SIZE_TUNING",
  JvmYoungGenTuning: "JVM_YOUNG_GEN_TUNING",
} as const;
export type TypeScheduledAction =
  | (typeof TypeScheduledAction)[keyof typeof TypeScheduledAction]
  | (string & {});

export const typeScheduledActionSchema: EnumSchema<TypeScheduledAction> =
  s.enumOf<TypeScheduledAction>(TypeScheduledAction);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type CapabilityBaseResponseConfig = {
  aiConfig?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capabilityBaseResponseConfigSchema: Schema<CapabilityBaseResponseConfig> =
  s.object<CapabilityBaseResponseConfig>(
    {
      aiConfig: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );

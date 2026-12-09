import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aimlOptionsOutputSchema, type AimlOptionsOutput } from "./aiml-options-output.js";
import { optionStatusSchema, type OptionStatus } from "./option-status.js";

export type AimlOptionsStatus = {
  options?: AimlOptionsOutput;
  status?: OptionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aimlOptionsStatusSchema: Schema<AimlOptionsStatus> = s.object<AimlOptionsStatus>(
  {
    options: s.optional(s.lazy(() => aimlOptionsOutputSchema)),
    status: s.optional(s.lazy(() => optionStatusSchema)),
    _keysMap: {
      options: "Options",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);

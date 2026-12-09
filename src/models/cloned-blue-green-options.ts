import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { retentionOptionsSchema, type RetentionOptions } from "./retention-options.js";

export type ClonedBlueGreenOptions = {
  /** Exactly one member is set. */
  retentionOptions?: RetentionOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clonedBlueGreenOptionsSchema: Schema<ClonedBlueGreenOptions> = s.object<ClonedBlueGreenOptions>(
  {
    retentionOptions: s.optional(s.lazy(() => retentionOptionsSchema)),
    _keysMap: {
      retentionOptions: "RetentionOptions",
    },
  },
  { additionalProperties: s.json() },
);

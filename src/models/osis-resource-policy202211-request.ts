import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OsisResourcePolicy202211Request = {
  /** The resource-based policy document in JSON format. */
  policy: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const osisResourcePolicy202211RequestSchema: Schema<OsisResourcePolicy202211Request> =
  s.object<OsisResourcePolicy202211Request>(
    {
      policy: s.string(),
      _keysMap: {
        policy: "Policy",
      },
    },
    { additionalProperties: s.json() },
  );

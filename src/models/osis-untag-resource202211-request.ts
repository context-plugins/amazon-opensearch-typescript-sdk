import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OsisUntagResource202211Request = {
  /** The tag keys to remove. */
  tagKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const osisUntagResource202211RequestSchema: Schema<OsisUntagResource202211Request> =
  s.object<OsisUntagResource202211Request>(
    {
      tagKeys: s.array(s.string()),
      _keysMap: {
        tagKeys: "TagKeys",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { osisTagSchema, type OsisTag } from "./osis-tag.js";

export type OsisTagResource202211Request = {
  /** The list of key-value tags to add to the pipeline. */
  tags: OsisTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const osisTagResource202211RequestSchema: Schema<OsisTagResource202211Request> =
  s.object<OsisTagResource202211Request>(
    {
      tags: s.array(s.lazy(() => osisTagSchema)),
      _keysMap: {
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );

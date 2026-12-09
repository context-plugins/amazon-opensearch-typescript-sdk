import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { osisTagSchema, type OsisTag } from "./osis-tag.js";

export type OsisListTagsForResourceResponse = {
  /** A list of tags associated with the given pipeline. */
  tags?: OsisTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const osisListTagsForResourceResponseSchema: Schema<OsisListTagsForResourceResponse> =
  s.object<OsisListTagsForResourceResponse>(
    {
      tags: s.optional(s.array(s.lazy(() => osisTagSchema))),
      _keysMap: {
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );

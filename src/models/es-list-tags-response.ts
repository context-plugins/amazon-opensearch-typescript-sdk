import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { esTagSchema, type EsTag } from "./es-tag.js";

export type EsListTagsResponse = {
  /** List of Tag for the requested Elasticsearch domain. */
  tagList?: EsTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esListTagsResponseSchema: Schema<EsListTagsResponse> = s.object<EsListTagsResponse>(
  {
    tagList: s.optional(s.array(s.lazy(() => esTagSchema))),
    _keysMap: {
      tagList: "TagList",
    },
  },
  { additionalProperties: s.json() },
);

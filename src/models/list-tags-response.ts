import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ListTagsResponse = {
  /** List of resource tags associated with the specified domain, data source, or application. */
  tagList?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsResponseSchema: Schema<ListTagsResponse> = s.object<ListTagsResponse>(
  {
    tagList: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      tagList: "TagList",
    },
  },
  { additionalProperties: s.json() },
);

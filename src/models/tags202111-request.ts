import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type Tags202111Request = {
  /**
   * Amazon Resource Name (ARN) for the OpenSearch Service domain, data source, or application to
   * which you want to attach resource tags.
   */
  arn: string;
  /** List of resource tags. */
  tagList: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tags202111RequestSchema: Schema<Tags202111Request> = s.object<Tags202111Request>(
  {
    arn: s.string(),
    tagList: s.array(s.lazy(() => tagSchema)),
    _keysMap: {
      arn: "ARN",
      tagList: "TagList",
    },
  },
  { additionalProperties: s.json() },
);

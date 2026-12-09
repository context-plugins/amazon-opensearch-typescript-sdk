import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { esTagSchema, type EsTag } from "./es-tag.js";

export type Tags201511Request = {
  /** Specify the ARN for which you want to add the tags. */
  arn: string;
  /** List of Tag that need to be added for the Elasticsearch domain. */
  tagList: EsTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tags201511RequestSchema: Schema<Tags201511Request> = s.object<Tags201511Request>(
  {
    arn: s.string(),
    tagList: s.array(s.lazy(() => esTagSchema)),
    _keysMap: {
      arn: "ARN",
      tagList: "TagList",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TagsRemoval201511Request = {
  /**
   * Specifies the ARN for the Elasticsearch domain from which you want to delete the specified
   * tags.
   */
  arn: string;
  /** Specifies the TagKey list which you want to remove from the Elasticsearch domain. */
  tagKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagsRemoval201511RequestSchema: Schema<TagsRemoval201511Request> =
  s.object<TagsRemoval201511Request>(
    {
      arn: s.string(),
      tagKeys: s.array(s.string()),
      _keysMap: {
        arn: "ARN",
        tagKeys: "TagKeys",
      },
    },
    { additionalProperties: s.json() },
  );

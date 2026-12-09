import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TagsRemoval202111Request = {
  /**
   * The Amazon Resource Name (ARN) of the domain, data source, or application from which you want
   * to delete the specified tags.
   */
  arn: string;
  /** The list of tag keys to remove from the domain, data source, or application. */
  tagKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagsRemoval202111RequestSchema: Schema<TagsRemoval202111Request> =
  s.object<TagsRemoval202111Request>(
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

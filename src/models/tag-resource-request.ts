import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aossTagSchema, type AossTag } from "./aoss-tag.js";

export type TagResourceRequest = {
  /**
   * The Amazon Resource Name (ARN) of the resource. The resource must be active (not in the
   * DELETING state), and must be owned by the account ID included in the request.
   */
  resourceArn: string;
  /**
   * A list of tags (key-value pairs) to add to the resource. All tag keys in the request must be
   * unique.
   */
  tags: AossTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagResourceRequestSchema: Schema<TagResourceRequest> = s.object<TagResourceRequest>(
  {
    resourceArn: s.string(),
    tags: s.array(s.lazy(() => aossTagSchema)),
  },
  { additionalProperties: s.json() },
);

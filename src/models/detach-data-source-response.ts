import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetachDataSourceResponse = {
  /** The unique identifier of the OpenSearch application. */
  id?: string;
  arn?: string;
  dataSourceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detachDataSourceResponseSchema: Schema<DetachDataSourceResponse> =
  s.object<DetachDataSourceResponse>(
    {
      id: s.optional(s.string()),
      arn: s.optional(s.string()),
      dataSourceArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

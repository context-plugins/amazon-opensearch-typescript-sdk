import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetResourcePolicyResponse = {
  /** The Amazon Resource Name (ARN) of the resource. */
  resourceArn?: string;
  /** The resource-based policy document in JSON format. */
  policy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getResourcePolicyResponseSchema: Schema<GetResourcePolicyResponse> =
  s.object<GetResourcePolicyResponse>(
    {
      resourceArn: s.optional(s.string()),
      policy: s.optional(s.string()),
      _keysMap: {
        resourceArn: "ResourceArn",
        policy: "Policy",
      },
    },
    { additionalProperties: s.json() },
  );

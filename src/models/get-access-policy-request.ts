import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetAccessPolicyRequest = {
  /** Tye type of policy. Currently, the only supported value is data. */
  type: string;
  /** The name of the access policy. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAccessPolicyRequestSchema: Schema<GetAccessPolicyRequest> = s.object<GetAccessPolicyRequest>(
  {
    type: s.string(),
    name: s.string(),
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LifecyclePolicyIdentifier = {
  /** The type of lifecycle policy. */
  type: string;
  /** The name of the lifecycle policy. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecyclePolicyIdentifierSchema: Schema<LifecyclePolicyIdentifier> =
  s.object<LifecyclePolicyIdentifier>(
    {
      type: s.string(),
      name: s.string(),
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LifecyclePolicyResourceIdentifier = {
  /** The type of lifecycle policy. */
  type: string;
  /** The name of the OpenSearch Serverless ilndex resource. */
  resource: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecyclePolicyResourceIdentifierSchema: Schema<LifecyclePolicyResourceIdentifier> =
  s.object<LifecyclePolicyResourceIdentifier>(
    {
      type: s.string(),
      resource: s.string(),
    },
    { additionalProperties: s.json() },
  );

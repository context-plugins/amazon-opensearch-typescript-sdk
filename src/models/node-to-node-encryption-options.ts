import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NodeToNodeEncryptionOptions = {
  /** True to enable node-to-node encryption. */
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nodeToNodeEncryptionOptionsSchema: Schema<NodeToNodeEncryptionOptions> =
  s.object<NodeToNodeEncryptionOptions>(
    {
      enabled: s.optional(s.boolean()),
      _keysMap: {
        enabled: "Enabled",
      },
    },
    { additionalProperties: s.json() },
  );

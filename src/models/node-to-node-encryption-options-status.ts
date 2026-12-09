import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nodeToNodeEncryptionOptionsSchema,
  type NodeToNodeEncryptionOptions,
} from "./node-to-node-encryption-options.js";
import { optionStatusSchema, type OptionStatus } from "./option-status.js";

export type NodeToNodeEncryptionOptionsStatus = {
  options: NodeToNodeEncryptionOptions;
  status: OptionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nodeToNodeEncryptionOptionsStatusSchema: Schema<NodeToNodeEncryptionOptionsStatus> =
  s.object<NodeToNodeEncryptionOptionsStatus>(
    {
      options: nodeToNodeEncryptionOptionsSchema,
      status: optionStatusSchema,
      _keysMap: {
        options: "Options",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );

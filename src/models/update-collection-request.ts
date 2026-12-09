import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionConfigSchema, type EncryptionConfig } from "./encryption-config.js";
import { vectorOptionsSchema, type VectorOptions } from "./vector-options.js";

export type UpdateCollectionRequest = {
  /** The unique identifier of the collection. */
  id: string;
  /** A description of the collection. */
  description?: string;
  vectorOptions?: VectorOptions;
  /**
   * Indicates whether to enable or disable deletion protection for the collection. When set to
   * ENABLED, the collection cannot be deleted.
   */
  deletionProtection?: string;
  encryptionConfig?: EncryptionConfig;
  /** Unique, case-sensitive identifier to ensure idempotency of the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCollectionRequestSchema: Schema<UpdateCollectionRequest> =
  s.object<UpdateCollectionRequest>(
    {
      id: s.string(),
      description: s.optional(s.string()),
      vectorOptions: s.optional(s.lazy(() => vectorOptionsSchema)),
      deletionProtection: s.optional(s.string()),
      encryptionConfig: s.optional(s.lazy(() => encryptionConfigSchema)),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

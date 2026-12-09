import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aossTagSchema, type AossTag } from "./aoss-tag.js";
import { encryptionConfigSchema, type EncryptionConfig } from "./encryption-config.js";
import { vectorOptionsSchema, type VectorOptions } from "./vector-options.js";

export type CreateCollectionRequest = {
  /** Name of the collection. */
  name: string;
  /** The type of collection. */
  type?: string;
  /** Description of the collection. */
  description?: string;
  /**
   * An arbitrary set of tags (key–value pairs) to associate with the OpenSearch Serverless
   * collection.
   */
  tags?: AossTag[];
  /** Indicates whether standby replicas should be used for a collection. */
  standbyReplicas?: string;
  vectorOptions?: VectorOptions;
  /** The name of the collection group to associate with the collection. */
  collectionGroupName?: string;
  encryptionConfig?: EncryptionConfig;
  /**
   * Indicates whether to enable deletion protection for the collection. When set to ENABLED, the
   * collection cannot be deleted.
   */
  deletionProtection?: string;
  /** Unique, case-sensitive identifier to ensure idempotency of the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCollectionRequestSchema: Schema<CreateCollectionRequest> =
  s.object<CreateCollectionRequest>(
    {
      name: s.string(),
      type: s.optional(s.string()),
      description: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => aossTagSchema))),
      standbyReplicas: s.optional(s.string()),
      vectorOptions: s.optional(s.lazy(() => vectorOptionsSchema)),
      collectionGroupName: s.optional(s.string()),
      encryptionConfig: s.optional(s.lazy(() => encryptionConfigSchema)),
      deletionProtection: s.optional(s.string()),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

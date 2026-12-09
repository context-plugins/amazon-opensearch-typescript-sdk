import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vectorOptionsSchema, type VectorOptions } from "./vector-options.js";

export type CreateCollectionDetail = {
  /** The unique identifier of the collection. */
  id?: string;
  /** The name of the collection. */
  name?: string;
  /** The current status of the collection. */
  status?: string;
  /** The type of collection. */
  type?: string;
  /** A description of the collection. */
  description?: string;
  /** The Amazon Resource Name (ARN) of the collection. */
  arn?: string;
  /** The Amazon Resource Name (ARN) of the KMS key with which to encrypt the collection. */
  kmsKeyArn?: string;
  /** Creates details about an OpenSearch Serverless collection. */
  standbyReplicas?: string;
  /** Indicates whether deletion protection is ENABLED or DISABLED for the collection. */
  deletionProtection?: string;
  vectorOptions?: VectorOptions;
  /** The Epoch time when the collection was created. */
  createdDate?: number;
  /** The date and time when the collection was last modified. */
  lastModifiedDate?: number;
  /** The name of the collection group that contains this collection. */
  collectionGroupName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCollectionDetailSchema: Schema<CreateCollectionDetail> = s.object<CreateCollectionDetail>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    status: s.optional(s.string()),
    type: s.optional(s.string()),
    description: s.optional(s.string()),
    arn: s.optional(s.string()),
    kmsKeyArn: s.optional(s.string()),
    standbyReplicas: s.optional(s.string()),
    deletionProtection: s.optional(s.string()),
    vectorOptions: s.optional(s.lazy(() => vectorOptionsSchema)),
    createdDate: s.optional(s.int()),
    lastModifiedDate: s.optional(s.int()),
    collectionGroupName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

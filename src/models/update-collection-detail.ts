import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vectorOptionsSchema, type VectorOptions } from "./vector-options.js";

export type UpdateCollectionDetail = {
  /** The unique identifier of the collection. */
  id?: string;
  /** The name of the collection. */
  name?: string;
  /** The current status of the collection. */
  status?: string;
  /** The collection type. */
  type?: string;
  /** The description of the collection. */
  description?: string;
  vectorOptions?: VectorOptions;
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services Key Management Service (Amazon Web
   * Services KMS) key used to encrypt the collection.
   */
  kmsKeyArn?: string;
  /** The Amazon Resource Name (ARN) of the collection. */
  arn?: string;
  /** The date and time when the collection was created. */
  createdDate?: number;
  /** The date and time when the collection was last modified. */
  lastModifiedDate?: number;
  /** Indicates whether deletion protection is ENABLED or DISABLED for the collection. */
  deletionProtection?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCollectionDetailSchema: Schema<UpdateCollectionDetail> = s.object<UpdateCollectionDetail>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    status: s.optional(s.string()),
    type: s.optional(s.string()),
    description: s.optional(s.string()),
    vectorOptions: s.optional(s.lazy(() => vectorOptionsSchema)),
    kmsKeyArn: s.optional(s.string()),
    arn: s.optional(s.string()),
    createdDate: s.optional(s.int()),
    lastModifiedDate: s.optional(s.int()),
    deletionProtection: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

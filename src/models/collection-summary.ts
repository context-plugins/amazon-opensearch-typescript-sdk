import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CollectionSummary = {
  /** The unique identifier of the collection. */
  id?: string;
  /** The name of the collection. */
  name?: string;
  /** The current status of the collection. */
  status?: string;
  /** The Amazon Resource Name (ARN) of the collection. */
  arn?: string;
  /**
   * The ARN of the Amazon Web Services Key Management Service key used to encrypt the collection.
   */
  kmsKeyArn?: string;
  /** The name of the collection group that contains this collection. */
  collectionGroupName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collectionSummarySchema: Schema<CollectionSummary> = s.object<CollectionSummary>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    status: s.optional(s.string()),
    arn: s.optional(s.string()),
    kmsKeyArn: s.optional(s.string()),
    collectionGroupName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

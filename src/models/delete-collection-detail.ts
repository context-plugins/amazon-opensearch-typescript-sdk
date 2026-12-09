import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteCollectionDetail = {
  /** The unique identifier of the collection. */
  id?: string;
  /** The name of the collection. */
  name?: string;
  /** The current status of the collection. */
  status?: string;
  /** Indicates whether deletion protection is ENABLED or DISABLED for the collection. */
  deletionProtection?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteCollectionDetailSchema: Schema<DeleteCollectionDetail> = s.object<DeleteCollectionDetail>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    status: s.optional(s.string()),
    deletionProtection: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CollectionFilters = {
  /** The name of the collection. */
  name?: string;
  /** The current status of the collection. */
  status?: string;
  /** The name of the collection group to filter by. */
  collectionGroupName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collectionFiltersSchema: Schema<CollectionFilters> = s.object<CollectionFilters>(
  {
    name: s.optional(s.string()),
    status: s.optional(s.string()),
    collectionGroupName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

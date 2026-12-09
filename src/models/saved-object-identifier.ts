import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SavedObjectIdentifier = {
  /**
   * The type of the saved object, such as dashboard, visualization, index-pattern, search, or
   * query.
   */
  type: string;
  /** The unique identifier of the saved object. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savedObjectIdentifierSchema: Schema<SavedObjectIdentifier> = s.object<SavedObjectIdentifier>(
  {
    type: s.string(),
    id: s.string(),
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { savedObjectIdentifierSchema, type SavedObjectIdentifier } from "./saved-object-identifier.js";

export type ExportOptions = {
  /**
   * A list of saved object types to include in the migration. Valid values include dashboard,
   * visualization, index-pattern, search, and query.
   */
  types?: string[];
  /** A list of specific saved objects to include in the migration, identified by type and ID. */
  objects?: SavedObjectIdentifier[];
  /** Specifies whether to include all objects referenced by the exported objects, recursively. */
  includeReferencesDeep?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportOptionsSchema: Schema<ExportOptions> = s.object<ExportOptions>(
  {
    types: s.optional(s.array(s.string())),
    objects: s.optional(s.array(s.lazy(() => savedObjectIdentifierSchema))),
    includeReferencesDeep: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);

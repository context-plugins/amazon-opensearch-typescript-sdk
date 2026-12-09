import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { migrationSummarySchema, type MigrationSummary } from "./migration-summary.js";

export type ListMigrationsResponse = {
  /** A list of migration job summaries for the specified application. */
  migrations?: MigrationSummary[];
  /** The pagination token to use in a subsequent call to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listMigrationsResponseSchema: Schema<ListMigrationsResponse> = s.object<ListMigrationsResponse>(
  {
    migrations: s.optional(s.array(s.lazy(() => migrationSummarySchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

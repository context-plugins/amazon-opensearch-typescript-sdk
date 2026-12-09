import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { migrationOptionsSchema, type MigrationOptions } from "./migration-options.js";

export type OpensearchAppMigrations202111Request = {
  /** The unique identifier of the OpenSearch application to migrate saved objects into. */
  applicationId: string;
  migrationOptions: MigrationOptions;
  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than one
   * time. If this token matches a previous request, Amazon OpenSearch Service ignores the request
   * but does not return an error.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchAppMigrations202111RequestSchema: Schema<OpensearchAppMigrations202111Request> =
  s.object<OpensearchAppMigrations202111Request>(
    {
      applicationId: s.string(),
      migrationOptions: migrationOptionsSchema,
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

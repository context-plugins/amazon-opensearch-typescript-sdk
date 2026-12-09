import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainConfigSchema, type DomainConfig } from "./domain-config.js";
import { dryRunProgressStatusSchema, type DryRunProgressStatus } from "./dry-run-progress-status.js";
import { dryRunResultsSchema, type DryRunResults } from "./dry-run-results.js";

export type UpdateDomainConfigResponse = {
  domainConfig: DomainConfig;
  dryRunResults?: DryRunResults;
  dryRunProgressStatus?: DryRunProgressStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDomainConfigResponseSchema: Schema<UpdateDomainConfigResponse> =
  s.object<UpdateDomainConfigResponse>(
    {
      domainConfig: domainConfigSchema,
      dryRunResults: s.optional(s.lazy(() => dryRunResultsSchema)),
      dryRunProgressStatus: s.optional(s.lazy(() => dryRunProgressStatusSchema)),
      _keysMap: {
        domainConfig: "DomainConfig",
        dryRunResults: "DryRunResults",
        dryRunProgressStatus: "DryRunProgressStatus",
      },
    },
    { additionalProperties: s.json() },
  );

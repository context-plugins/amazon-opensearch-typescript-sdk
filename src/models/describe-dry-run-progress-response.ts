import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainStatusSchema, type DomainStatus } from "./domain-status.js";
import { dryRunProgressStatusSchema, type DryRunProgressStatus } from "./dry-run-progress-status.js";
import { dryRunResultsSchema, type DryRunResults } from "./dry-run-results.js";

export type DescribeDryRunProgressResponse = {
  dryRunProgressStatus?: DryRunProgressStatus;
  dryRunConfig?: DomainStatus;
  dryRunResults?: DryRunResults;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDryRunProgressResponseSchema: Schema<DescribeDryRunProgressResponse> =
  s.object<DescribeDryRunProgressResponse>(
    {
      dryRunProgressStatus: s.optional(s.lazy(() => dryRunProgressStatusSchema)),
      dryRunConfig: s.optional(s.lazy(() => domainStatusSchema)),
      dryRunResults: s.optional(s.lazy(() => dryRunResultsSchema)),
      _keysMap: {
        dryRunProgressStatus: "DryRunProgressStatus",
        dryRunConfig: "DryRunConfig",
        dryRunResults: "DryRunResults",
      },
    },
    { additionalProperties: s.json() },
  );

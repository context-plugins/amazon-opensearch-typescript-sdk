import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { esUpgradeHistorySchema, type EsUpgradeHistory } from "./es-upgrade-history.js";

export type EsGetUpgradeHistoryResponse = {
  /**
   * A list of UpgradeHistory objects corresponding to each Upgrade or Upgrade Eligibility Check
   * performed on a domain returned as part of GetUpgradeHistoryResponse object.
   */
  upgradeHistories?: EsUpgradeHistory[];
  /** Pagination token that needs to be supplied to the next call to get the next page of results */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esGetUpgradeHistoryResponseSchema: Schema<EsGetUpgradeHistoryResponse> =
  s.object<EsGetUpgradeHistoryResponse>(
    {
      upgradeHistories: s.optional(s.array(s.lazy(() => esUpgradeHistorySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        upgradeHistories: "UpgradeHistories",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );

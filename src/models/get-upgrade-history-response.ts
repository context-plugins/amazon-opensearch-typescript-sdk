import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { upgradeHistorySchema, type UpgradeHistory } from "./upgrade-history.js";

export type GetUpgradeHistoryResponse = {
  /**
   * A list of objects corresponding to each upgrade or upgrade eligibility check performed on a
   * domain.
   */
  upgradeHistories?: UpgradeHistory[];
  /**
   * When nextToken is returned, there are more results available. The value of nextToken is a
   * unique pagination token for each page. Send the request again using the returned token to
   * retrieve the next page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getUpgradeHistoryResponseSchema: Schema<GetUpgradeHistoryResponse> =
  s.object<GetUpgradeHistoryResponse>(
    {
      upgradeHistories: s.optional(s.array(s.lazy(() => upgradeHistorySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        upgradeHistories: "UpgradeHistories",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );

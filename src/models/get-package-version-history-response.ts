import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { packageVersionHistorySchema, type PackageVersionHistory } from "./package-version-history.js";

export type GetPackageVersionHistoryResponse = {
  /** The unique identifier of the package. */
  packageId?: string;
  /** A list of package versions, along with their creation time and commit message. */
  packageVersionHistoryList?: PackageVersionHistory[];
  /**
   * When nextToken is returned, there are more results available. The value of nextToken is a
   * unique pagination token for each page. Send the request again using the returned token to
   * retrieve the next page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPackageVersionHistoryResponseSchema: Schema<GetPackageVersionHistoryResponse> =
  s.object<GetPackageVersionHistoryResponse>(
    {
      packageId: s.optional(s.string()),
      packageVersionHistoryList: s.optional(s.array(s.lazy(() => packageVersionHistorySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        packageId: "PackageID",
        packageVersionHistoryList: "PackageVersionHistoryList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );

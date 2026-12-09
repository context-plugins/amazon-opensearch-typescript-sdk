import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { esPackageVersionHistorySchema, type EsPackageVersionHistory } from "./es-package-version-history.js";

export type EsGetPackageVersionHistoryResponse = {
  packageId?: string;
  /** List of PackageVersionHistory objects. */
  packageVersionHistoryList?: EsPackageVersionHistory[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esGetPackageVersionHistoryResponseSchema: Schema<EsGetPackageVersionHistoryResponse> =
  s.object<EsGetPackageVersionHistoryResponse>(
    {
      packageId: s.optional(s.string()),
      packageVersionHistoryList: s.optional(s.array(s.lazy(() => esPackageVersionHistorySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        packageId: "PackageID",
        packageVersionHistoryList: "PackageVersionHistoryList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );

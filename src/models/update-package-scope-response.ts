import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operationSchema, type Operation } from "./operation.js";

export type UpdatePackageScopeResponse = {
  /** ID of the package whose scope was updated. */
  packageId?: string;
  /** The operation that was performed on the package scope. */
  operation?: Operation;
  /** List of users who have access to the package after the scope update. */
  packageUserList?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePackageScopeResponseSchema: Schema<UpdatePackageScopeResponse> =
  s.object<UpdatePackageScopeResponse>(
    {
      packageId: s.optional(s.string()),
      operation: s.optional(s.lazy(() => operationSchema)),
      packageUserList: s.optional(s.array(s.string())),
      _keysMap: {
        packageId: "PackageID",
        operation: "Operation",
        packageUserList: "PackageUserList",
      },
    },
    { additionalProperties: s.json() },
  );

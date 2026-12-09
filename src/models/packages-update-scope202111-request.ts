import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  operationPackagesUpdateScope202111RequestSchema,
  type OperationPackagesUpdateScope202111Request,
} from "./operation-packages-update-scope202111-request.js";

export type PackagesUpdateScope202111Request = {
  /** ID of the package whose scope is being updated. */
  packageId: string;
  /** The operation to perform on the package scope (e.g., add/remove/override users). */
  operation: OperationPackagesUpdateScope202111Request;
  /** List of users to be added or removed from the package scope. */
  packageUserList: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const packagesUpdateScope202111RequestSchema: Schema<PackagesUpdateScope202111Request> =
  s.object<PackagesUpdateScope202111Request>(
    {
      packageId: s.string(),
      operation: operationPackagesUpdateScope202111RequestSchema,
      packageUserList: s.array(s.string()),
      _keysMap: {
        packageId: "PackageID",
        operation: "Operation",
        packageUserList: "PackageUserList",
      },
    },
    { additionalProperties: s.json() },
  );

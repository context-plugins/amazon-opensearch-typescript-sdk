import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operation to perform on the package scope (e.g., add/remove/override users). */
export const OperationPackagesUpdateScope202111Request = {
  Add: "ADD",
  Override: "OVERRIDE",
  Remove: "REMOVE",
} as const;
export type OperationPackagesUpdateScope202111Request =
  | (typeof OperationPackagesUpdateScope202111Request)[keyof typeof OperationPackagesUpdateScope202111Request]
  | (string & {});

export const operationPackagesUpdateScope202111RequestSchema: EnumSchema<OperationPackagesUpdateScope202111Request> =
  s.enumOf<OperationPackagesUpdateScope202111Request>(OperationPackagesUpdateScope202111Request);

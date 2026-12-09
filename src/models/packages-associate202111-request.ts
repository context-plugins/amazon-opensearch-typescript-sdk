import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  packageAssociationConfigurationSchema,
  type PackageAssociationConfiguration,
} from "./package-association-configuration.js";

export type PackagesAssociate202111Request = {
  /**
   * A list of package IDs that must be associated with the domain before the package specified in
   * the request can be associated.
   */
  prerequisitePackageIdList?: string[];
  associationConfiguration?: PackageAssociationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const packagesAssociate202111RequestSchema: Schema<PackagesAssociate202111Request> =
  s.object<PackagesAssociate202111Request>(
    {
      prerequisitePackageIdList: s.optional(s.array(s.string())),
      associationConfiguration: s.optional(s.lazy(() => packageAssociationConfigurationSchema)),
      _keysMap: {
        prerequisitePackageIdList: "PrerequisitePackageIDList",
        associationConfiguration: "AssociationConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  packageAssociationConfigurationSchema,
  type PackageAssociationConfiguration,
} from "./package-association-configuration.js";

export type PackageDetailsForAssociation = {
  /** Internal ID of the package that you want to associate with a domain. */
  packageId: string;
  /**
   * List of package IDs that must be linked to the domain before or simultaneously with the package
   * association.
   */
  prerequisitePackageIdList?: string[];
  associationConfiguration?: PackageAssociationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const packageDetailsForAssociationSchema: Schema<PackageDetailsForAssociation> =
  s.object<PackageDetailsForAssociation>(
    {
      packageId: s.string(),
      prerequisitePackageIdList: s.optional(s.array(s.string())),
      associationConfiguration: s.optional(s.lazy(() => packageAssociationConfigurationSchema)),
      _keysMap: {
        packageId: "PackageID",
        prerequisitePackageIdList: "PrerequisitePackageIDList",
        associationConfiguration: "AssociationConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );

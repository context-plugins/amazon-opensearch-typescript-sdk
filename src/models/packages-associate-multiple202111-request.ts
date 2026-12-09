import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  packageDetailsForAssociationSchema,
  type PackageDetailsForAssociation,
} from "./package-details-for-association.js";

export type PackagesAssociateMultiple202111Request = {
  /** A list of packages and their prerequisites to be associated with a domain. */
  packageList: PackageDetailsForAssociation[];
  domainName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const packagesAssociateMultiple202111RequestSchema: Schema<PackagesAssociateMultiple202111Request> =
  s.object<PackagesAssociateMultiple202111Request>(
    {
      packageList: s.array(s.lazy(() => packageDetailsForAssociationSchema)),
      domainName: s.string(),
      _keysMap: {
        packageList: "PackageList",
        domainName: "DomainName",
      },
    },
    { additionalProperties: s.json() },
  );

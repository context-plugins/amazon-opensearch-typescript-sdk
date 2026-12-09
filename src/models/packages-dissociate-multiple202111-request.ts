import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PackagesDissociateMultiple202111Request = {
  /** A list of package IDs to be dissociated from a domain. */
  packageList: string[];
  domainName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const packagesDissociateMultiple202111RequestSchema: Schema<PackagesDissociateMultiple202111Request> =
  s.object<PackagesDissociateMultiple202111Request>(
    {
      packageList: s.array(s.string()),
      domainName: s.string(),
      _keysMap: {
        packageList: "PackageList",
        domainName: "DomainName",
      },
    },
    { additionalProperties: s.json() },
  );

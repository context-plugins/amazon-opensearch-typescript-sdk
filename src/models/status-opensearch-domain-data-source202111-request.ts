import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the data source update. */
export const StatusOpensearchDomainDataSource202111Request = {
  Active: "ACTIVE",
  Disabled: "DISABLED",
} as const;
export type StatusOpensearchDomainDataSource202111Request =
  | (typeof StatusOpensearchDomainDataSource202111Request)[keyof typeof StatusOpensearchDomainDataSource202111Request]
  | (string & {});

export const statusOpensearchDomainDataSource202111RequestSchema: EnumSchema<StatusOpensearchDomainDataSource202111Request> =
  s.enumOf<StatusOpensearchDomainDataSource202111Request>(StatusOpensearchDomainDataSource202111Request);

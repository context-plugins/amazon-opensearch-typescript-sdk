import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Amazon Web Services service SP to grant access to. */
export const Service = {
  ApplicationOpensearchserviceAmazonawsCom: "application.opensearchservice.amazonaws.com",
} as const;
export type Service = (typeof Service)[keyof typeof Service] | (string & {});

export const serviceSchema: EnumSchema<Service> = s.enumOf<Service>(Service);

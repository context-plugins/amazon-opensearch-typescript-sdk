import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of IP addresses supported by the endpoint for the domain. */
export const IpAddressTypeAmazonOpenSearchServiceOpenSearchApi = {
  Ipv4: "ipv4",
  Dualstack: "dualstack",
} as const;
export type IpAddressTypeAmazonOpenSearchServiceOpenSearchApi =
  | (typeof IpAddressTypeAmazonOpenSearchServiceOpenSearchApi)[keyof typeof IpAddressTypeAmazonOpenSearchServiceOpenSearchApi]
  | (string & {});

export const ipAddressTypeAmazonOpenSearchServiceOpenSearchApiSchema: EnumSchema<IpAddressTypeAmazonOpenSearchServiceOpenSearchApi> =
  s.enumOf<IpAddressTypeAmazonOpenSearchServiceOpenSearchApi>(
    IpAddressTypeAmazonOpenSearchServiceOpenSearchApi,
  );

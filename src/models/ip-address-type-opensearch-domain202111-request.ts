import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify either dual stack or IPv4 as your IP address type. Dual stack allows you to share domain
 * resources across IPv4 and IPv6 address types, and is the recommended option. If you set your IP
 * address type to dual stack, you can't change your address type later.
 */
export const IpAddressTypeOpensearchDomain202111Request = {
  Ipv4: "ipv4",
  Dualstack: "dualstack",
} as const;
export type IpAddressTypeOpensearchDomain202111Request =
  | (typeof IpAddressTypeOpensearchDomain202111Request)[keyof typeof IpAddressTypeOpensearchDomain202111Request]
  | (string & {});

export const ipAddressTypeOpensearchDomain202111RequestSchema: EnumSchema<IpAddressTypeOpensearchDomain202111Request> =
  s.enumOf<IpAddressTypeOpensearchDomain202111Request>(IpAddressTypeOpensearchDomain202111Request);

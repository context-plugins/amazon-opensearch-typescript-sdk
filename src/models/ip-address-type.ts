import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify either dual stack or IPv4 as your IP address type. Dual stack allows you to share domain
 * resources across IPv4 and IPv6 address types, and is the recommended option. If your IP address
 * type is currently set to dual stack, you can't change it.
 */
export const IpAddressType = {
  Ipv4: "ipv4",
  Dualstack: "dualstack",
} as const;
export type IpAddressType = (typeof IpAddressType)[keyof typeof IpAddressType] | (string & {});

export const ipAddressTypeSchema: EnumSchema<IpAddressType> = s.enumOf<IpAddressType>(IpAddressType);

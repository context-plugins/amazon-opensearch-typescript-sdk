import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The IP address options for the domain. */
export const Options = {
  Ipv4: "ipv4",
  Dualstack: "dualstack",
} as const;
export type Options = (typeof Options)[keyof typeof Options] | (string & {});

export const optionsSchema: EnumSchema<Options> = s.enumOf<Options>(Options);

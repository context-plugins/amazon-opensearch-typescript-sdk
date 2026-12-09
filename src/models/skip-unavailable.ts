import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the SkipUnavailable setting for the outbound connection. This feature allows you to
 * specify some clusters as optional and ensure that your cross-cluster queries return partial
 * results despite failures on one or more remote clusters.
 */
export const SkipUnavailable = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type SkipUnavailable = (typeof SkipUnavailable)[keyof typeof SkipUnavailable] | (string & {});

export const skipUnavailableSchema: EnumSchema<SkipUnavailable> = s.enumOf<SkipUnavailable>(SkipUnavailable);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED. */
export const DesiredStateVariantUpvjhq = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type DesiredStateVariantUpvjhq =
  | (typeof DesiredStateVariantUpvjhq)[keyof typeof DesiredStateVariantUpvjhq]
  | (string & {});

export const desiredStateVariantUpvjhqSchema: EnumSchema<DesiredStateVariantUpvjhq> =
  s.enumOf<DesiredStateVariantUpvjhq>(DesiredStateVariantUpvjhq);

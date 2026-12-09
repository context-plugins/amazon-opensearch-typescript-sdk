import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The instance type for the cluster's warm nodes. */
export const WarmType = {
  Ultrawarm1MediumSearch: "ultrawarm1.medium.search",
  Ultrawarm1LargeSearch: "ultrawarm1.large.search",
  Ultrawarm1XlargeSearch: "ultrawarm1.xlarge.search",
} as const;
export type WarmType = (typeof WarmType)[keyof typeof WarmType] | (string & {});

export const warmTypeSchema: EnumSchema<WarmType> = s.enumOf<WarmType>(WarmType);

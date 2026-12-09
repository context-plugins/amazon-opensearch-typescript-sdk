import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The thumbs up or thumbs down feedback for the insight. Possible values are Up and Down. */
export const Thumbs = {
  Up: "Up",
  Down: "Down",
} as const;
export type Thumbs = (typeof Thumbs)[keyof typeof Thumbs] | (string & {});

export const thumbsSchema: EnumSchema<Thumbs> = s.enumOf<Thumbs>(Thumbs);

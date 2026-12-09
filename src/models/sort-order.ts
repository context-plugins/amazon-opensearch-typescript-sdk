import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The sort order for the results. Possible values are ASC (ascending) and DESC (descending). */
export const SortOrder = {
  Asc: "ASC",
  Desc: "DESC",
} as const;
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder] | (string & {});

export const sortOrderSchema: EnumSchema<SortOrder> = s.enumOf<SortOrder>(SortOrder);

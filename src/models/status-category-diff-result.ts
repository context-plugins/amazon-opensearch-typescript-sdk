import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whether the category was compared successfully. compared means the result is complete; error
 * means the category could not be read.
 */
export const StatusCategoryDiffResult = {
  Compared: "compared",
  Error: "error",
} as const;
export type StatusCategoryDiffResult =
  | (typeof StatusCategoryDiffResult)[keyof typeof StatusCategoryDiffResult]
  | (string & {});

export const statusCategoryDiffResultSchema: EnumSchema<StatusCategoryDiffResult> =
  s.enumOf<StatusCategoryDiffResult>(StatusCategoryDiffResult);

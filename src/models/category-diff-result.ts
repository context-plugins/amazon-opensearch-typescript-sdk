import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { diffItemsSchema, type DiffItems } from "./diff-items.js";
import {
  statusCategoryDiffResultSchema,
  type StatusCategoryDiffResult,
} from "./status-category-diff-result.js";

export type CategoryDiffResult = {
  /**
   * Whether the category was compared successfully. compared means the result is complete; error
   * means the category could not be read.
   */
  status?: StatusCategoryDiffResult;
  /** The number of items that are identical on both domains. */
  inSync?: number;
  /** The number of items that exist only on the source domain. */
  sourceOnly?: number;
  /** The number of items that exist only on the target domain. */
  targetOnly?: number;
  /** The number of items that exist on both domains but differ. */
  diverged?: number;
  items?: DiffItems;
  /**
   * Whether Items omits some differences because the category contained more than the response can
   * carry. The counts remain complete when this is true.
   */
  truncated?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const categoryDiffResultSchema: Schema<CategoryDiffResult> = s.object<CategoryDiffResult>(
  {
    status: s.optional(s.lazy(() => statusCategoryDiffResultSchema)),
    inSync: s.optional(s.int()),
    sourceOnly: s.optional(s.int()),
    targetOnly: s.optional(s.int()),
    diverged: s.optional(s.int()),
    items: s.optional(s.lazy(() => diffItemsSchema)),
    truncated: s.optional(s.boolean()),
    _keysMap: {
      status: "Status",
      inSync: "InSync",
      sourceOnly: "SourceOnly",
      targetOnly: "TargetOnly",
      diverged: "Diverged",
      items: "Items",
      truncated: "Truncated",
    },
  },
  { additionalProperties: s.json() },
);

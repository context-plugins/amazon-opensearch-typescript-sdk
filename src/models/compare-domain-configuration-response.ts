import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { categoryDiffResultSchema, type CategoryDiffResult } from "./category-diff-result.js";

export type CompareDomainConfigurationResponse = {
  /** The Amazon Resource Name (ARN) of the domain that was compared from. */
  sourceDomainArn?: string;
  /** The Amazon Resource Name (ARN) of the domain that was compared against. */
  targetDomainArn?: string;
  /** The comparison result for each category you requested, keyed by category name. */
  categories?: Record<string, CategoryDiffResult>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const compareDomainConfigurationResponseSchema: Schema<CompareDomainConfigurationResponse> =
  s.object<CompareDomainConfigurationResponse>(
    {
      sourceDomainArn: s.optional(s.string()),
      targetDomainArn: s.optional(s.string()),
      categories: s.optional(
        s.record(
          s.string(),
          s.lazy(() => categoryDiffResultSchema),
        ),
      ),
      _keysMap: {
        sourceDomainArn: "SourceDomainArn",
        targetDomainArn: "TargetDomainArn",
        categories: "Categories",
      },
    },
    { additionalProperties: s.json() },
  );

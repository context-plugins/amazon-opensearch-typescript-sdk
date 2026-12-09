import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameEsDescribePackagesFilterSchema,
  type NameEsDescribePackagesFilter,
} from "./name-es-describe-packages-filter.js";

export type EsDescribePackagesFilter = {
  /** Any field from PackageDetails. */
  name?: NameEsDescribePackagesFilter;
  /** A non-empty list of values for the specified field. */
  value?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esDescribePackagesFilterSchema: Schema<EsDescribePackagesFilter> =
  s.object<EsDescribePackagesFilter>(
    {
      name: s.optional(s.lazy(() => nameEsDescribePackagesFilterSchema)),
      value: s.optional(s.array(s.string())),
      _keysMap: {
        name: "Name",
        value: "Value",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  changeProgressStatusDetailsSchema,
  type ChangeProgressStatusDetails,
} from "./change-progress-status-details.js";

export type DescribeDomainChangeProgressResponse = {
  changeProgressStatus?: ChangeProgressStatusDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDomainChangeProgressResponseSchema: Schema<DescribeDomainChangeProgressResponse> =
  s.object<DescribeDomainChangeProgressResponse>(
    {
      changeProgressStatus: s.optional(s.lazy(() => changeProgressStatusDetailsSchema)),
      _keysMap: {
        changeProgressStatus: "ChangeProgressStatus",
      },
    },
    { additionalProperties: s.json() },
  );

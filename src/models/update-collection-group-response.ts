import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  updateCollectionGroupDetailSchema,
  type UpdateCollectionGroupDetail,
} from "./update-collection-group-detail.js";

export type UpdateCollectionGroupResponse = {
  updateCollectionGroupDetail?: UpdateCollectionGroupDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCollectionGroupResponseSchema: Schema<UpdateCollectionGroupResponse> =
  s.object<UpdateCollectionGroupResponse>(
    {
      updateCollectionGroupDetail: s.optional(s.lazy(() => updateCollectionGroupDetailSchema)),
    },
    { additionalProperties: s.json() },
  );

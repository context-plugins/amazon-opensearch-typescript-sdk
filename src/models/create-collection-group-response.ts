import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createCollectionGroupDetailSchema,
  type CreateCollectionGroupDetail,
} from "./create-collection-group-detail.js";

export type CreateCollectionGroupResponse = {
  createCollectionGroupDetail?: CreateCollectionGroupDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCollectionGroupResponseSchema: Schema<CreateCollectionGroupResponse> =
  s.object<CreateCollectionGroupResponse>(
    {
      createCollectionGroupDetail: s.optional(s.lazy(() => createCollectionGroupDetailSchema)),
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { updateCollectionDetailSchema, type UpdateCollectionDetail } from "./update-collection-detail.js";

export type UpdateCollectionResponse = {
  updateCollectionDetail?: UpdateCollectionDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCollectionResponseSchema: Schema<UpdateCollectionResponse> =
  s.object<UpdateCollectionResponse>(
    {
      updateCollectionDetail: s.optional(s.lazy(() => updateCollectionDetailSchema)),
    },
    { additionalProperties: s.json() },
  );

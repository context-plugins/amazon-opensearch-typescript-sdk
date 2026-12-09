import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deleteCollectionDetailSchema, type DeleteCollectionDetail } from "./delete-collection-detail.js";

export type DeleteCollectionResponse = {
  deleteCollectionDetail?: DeleteCollectionDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteCollectionResponseSchema: Schema<DeleteCollectionResponse> =
  s.object<DeleteCollectionResponse>(
    {
      deleteCollectionDetail: s.optional(s.lazy(() => deleteCollectionDetailSchema)),
    },
    { additionalProperties: s.json() },
  );

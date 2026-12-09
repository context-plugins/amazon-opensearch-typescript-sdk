import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { createCollectionDetailSchema, type CreateCollectionDetail } from "./create-collection-detail.js";

export type CreateCollectionResponse = {
  createCollectionDetail?: CreateCollectionDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCollectionResponseSchema: Schema<CreateCollectionResponse> =
  s.object<CreateCollectionResponse>(
    {
      createCollectionDetail: s.optional(s.lazy(() => createCollectionDetailSchema)),
    },
    { additionalProperties: s.json() },
  );

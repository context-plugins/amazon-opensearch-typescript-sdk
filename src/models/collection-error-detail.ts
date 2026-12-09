import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CollectionErrorDetail = {
  /**
   * If the request contains collection IDs, the response includes the IDs provided in the request.
   */
  id?: string;
  /**
   * If the request contains collection names, the response includes the names provided in the
   * request.
   */
  name?: string;
  /** A description of the error. For example, The specified Collection is not found. */
  errorMessage?: string;
  /** The error code for the request. For example, NOT_FOUND. */
  errorCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collectionErrorDetailSchema: Schema<CollectionErrorDetail> = s.object<CollectionErrorDetail>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    errorMessage: s.optional(s.string()),
    errorCode: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

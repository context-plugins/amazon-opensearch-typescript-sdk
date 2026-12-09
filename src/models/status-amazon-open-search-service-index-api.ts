import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the index creation operation. */
export const StatusAmazonOpenSearchServiceIndexApi = {
  Created: "CREATED",
  Updated: "UPDATED",
  Deleted: "DELETED",
} as const;
export type StatusAmazonOpenSearchServiceIndexApi =
  | (typeof StatusAmazonOpenSearchServiceIndexApi)[keyof typeof StatusAmazonOpenSearchServiceIndexApi]
  | (string & {});

export const statusAmazonOpenSearchServiceIndexApiSchema: EnumSchema<StatusAmazonOpenSearchServiceIndexApi> =
  s.enumOf<StatusAmazonOpenSearchServiceIndexApi>(StatusAmazonOpenSearchServiceIndexApi);

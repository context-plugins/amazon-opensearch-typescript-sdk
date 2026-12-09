import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of action to reschedule. Can be one of SERVICE_SOFTWARE_UPDATE, JVM_HEAP_SIZE_TUNING, or
 * JVM_YOUNG_GEN_TUNING. To retrieve this value, send a ListScheduledActions request.
 */
export const ActionTypeAmazonOpenSearchServiceOperationsApi = {
  ServiceSoftwareUpdate: "SERVICE_SOFTWARE_UPDATE",
  JvmHeapSizeTuning: "JVM_HEAP_SIZE_TUNING",
  JvmYoungGenTuning: "JVM_YOUNG_GEN_TUNING",
} as const;
export type ActionTypeAmazonOpenSearchServiceOperationsApi =
  | (typeof ActionTypeAmazonOpenSearchServiceOperationsApi)[keyof typeof ActionTypeAmazonOpenSearchServiceOperationsApi]
  | (string & {});

export const actionTypeAmazonOpenSearchServiceOperationsApiSchema: EnumSchema<ActionTypeAmazonOpenSearchServiceOperationsApi> =
  s.enumOf<ActionTypeAmazonOpenSearchServiceOperationsApi>(ActionTypeAmazonOpenSearchServiceOperationsApi);

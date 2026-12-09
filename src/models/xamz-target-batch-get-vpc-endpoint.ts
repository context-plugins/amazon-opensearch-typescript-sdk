import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetBatchGetVpcEndpoint = {
  OpenSearchServerlessBatchGetVpcEndpoint: "OpenSearchServerless.BatchGetVpcEndpoint",
} as const;
export type XAmzTargetBatchGetVpcEndpoint =
  | (typeof XAmzTargetBatchGetVpcEndpoint)[keyof typeof XAmzTargetBatchGetVpcEndpoint]
  | (string & {});

export const xAmzTargetBatchGetVpcEndpointSchema: EnumSchema<XAmzTargetBatchGetVpcEndpoint> =
  s.enumOf<XAmzTargetBatchGetVpcEndpoint>(XAmzTargetBatchGetVpcEndpoint);

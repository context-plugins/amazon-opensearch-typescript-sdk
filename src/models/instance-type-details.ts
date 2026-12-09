import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceTypeInstanceTypeDetailsSchema,
  type InstanceTypeInstanceTypeDetails,
} from "./instance-type-instance-type-details.js";

export type InstanceTypeDetails = {
  /** The instance type. */
  instanceType?: InstanceTypeInstanceTypeDetails;
  /** Whether encryption at rest and node-to-node encryption are supported for the instance type. */
  encryptionEnabled?: boolean;
  /** Whether Amazon Cognito access is supported for the instance type. */
  cognitoEnabled?: boolean;
  /** Whether logging is supported for the instance type. */
  appLogsEnabled?: boolean;
  /** Whether fine-grained access control is supported for the instance type. */
  advancedSecurityEnabled?: boolean;
  /** Whether UltraWarm is supported for the instance type. */
  warmEnabled?: boolean;
  /** Whether the instance acts as a data node, a dedicated master node, or an UltraWarm node. */
  instanceRole?: string[];
  /** The supported Availability Zones for the instance type. */
  availabilityZones?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceTypeDetailsSchema: Schema<InstanceTypeDetails> = s.object<InstanceTypeDetails>(
  {
    instanceType: s.optional(s.lazy(() => instanceTypeInstanceTypeDetailsSchema)),
    encryptionEnabled: s.optional(s.boolean()),
    cognitoEnabled: s.optional(s.boolean()),
    appLogsEnabled: s.optional(s.boolean()),
    advancedSecurityEnabled: s.optional(s.boolean()),
    warmEnabled: s.optional(s.boolean()),
    instanceRole: s.optional(s.array(s.string())),
    availabilityZones: s.optional(s.array(s.string())),
    _keysMap: {
      instanceType: "InstanceType",
      encryptionEnabled: "EncryptionEnabled",
      cognitoEnabled: "CognitoEnabled",
      appLogsEnabled: "AppLogsEnabled",
      advancedSecurityEnabled: "AdvancedSecurityEnabled",
      warmEnabled: "WarmEnabled",
      instanceRole: "InstanceRole",
      availabilityZones: "AvailabilityZones",
    },
  },
  { additionalProperties: s.json() },
);

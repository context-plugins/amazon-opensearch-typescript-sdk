import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { appConfigSchema, type AppConfig } from "./app-config.js";
import { dataSourceSchema, type DataSource } from "./data-source.js";
import {
  iamIdentityCenterOptionsSchema,
  type IamIdentityCenterOptions,
} from "./iam-identity-center-options.js";
import {
  statusGetApplicationResponseSchema,
  type StatusGetApplicationResponse,
} from "./status-get-application-response.js";

export type GetApplicationResponse = {
  /** The unique identifier of the OpenSearch application. */
  id?: string;
  arn?: string;
  /** The name of the OpenSearch application. */
  name?: string;
  /** The endpoint URL of the OpenSearch application. */
  endpoint?: string;
  /**
   * The current status of the OpenSearch application. Possible values: CREATING, UPDATING,
   * DELETING, FAILED, ACTIVE, and DELETED.
   */
  status?: StatusGetApplicationResponse;
  iamIdentityCenterOptions?: IamIdentityCenterOptions;
  /** The data sources associated with the OpenSearch application. */
  dataSources?: DataSource[];
  /** The configuration settings of the OpenSearch application. */
  appConfigs?: AppConfig[];
  /** The timestamp when the OpenSearch application was created. */
  createdAt?: Date;
  /** The timestamp of the last update to the OpenSearch application. */
  lastUpdatedAt?: Date;
  /**
   * The Amazon Resource Name (ARN) of the KMS key used to encrypt the application's data at rest.
   */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getApplicationResponseSchema: Schema<GetApplicationResponse> = s.object<GetApplicationResponse>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    endpoint: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusGetApplicationResponseSchema)),
    iamIdentityCenterOptions: s.optional(s.lazy(() => iamIdentityCenterOptionsSchema)),
    dataSources: s.optional(s.array(s.lazy(() => dataSourceSchema))),
    appConfigs: s.optional(s.array(s.lazy(() => appConfigSchema))),
    createdAt: s.optional(s.dateTime()),
    lastUpdatedAt: s.optional(s.dateTime()),
    kmsKeyArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

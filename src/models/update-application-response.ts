import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { appConfigSchema, type AppConfig } from "./app-config.js";
import { dataSourceSchema, type DataSource } from "./data-source.js";
import {
  iamIdentityCenterOptionsSchema,
  type IamIdentityCenterOptions,
} from "./iam-identity-center-options.js";

export type UpdateApplicationResponse = {
  /** The unique identifier of the updated OpenSearch application. */
  id?: string;
  /** The name of the updated OpenSearch application. */
  name?: string;
  arn?: string;
  /** The data sources associated with the updated OpenSearch application. */
  dataSources?: DataSource[];
  iamIdentityCenterOptions?: IamIdentityCenterOptions;
  /** The configuration settings for the updated OpenSearch application. */
  appConfigs?: AppConfig[];
  /** The timestamp when the OpenSearch application was originally created. */
  createdAt?: Date;
  /** The timestamp when the OpenSearch application was last updated. */
  lastUpdatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateApplicationResponseSchema: Schema<UpdateApplicationResponse> =
  s.object<UpdateApplicationResponse>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      arn: s.optional(s.string()),
      dataSources: s.optional(s.array(s.lazy(() => dataSourceSchema))),
      iamIdentityCenterOptions: s.optional(s.lazy(() => iamIdentityCenterOptionsSchema)),
      appConfigs: s.optional(s.array(s.lazy(() => appConfigSchema))),
      createdAt: s.optional(s.dateTime()),
      lastUpdatedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );

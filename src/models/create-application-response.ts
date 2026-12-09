import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { appConfigSchema, type AppConfig } from "./app-config.js";
import { dataSourceSchema, type DataSource } from "./data-source.js";
import {
  iamIdentityCenterOptionsSchema,
  type IamIdentityCenterOptions,
} from "./iam-identity-center-options.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateApplicationResponse = {
  /** The unique identifier assigned to the OpenSearch application. */
  id?: string;
  /** The name of the OpenSearch application. */
  name?: string;
  arn?: string;
  /** The data sources linked to the OpenSearch application. */
  dataSources?: DataSource[];
  iamIdentityCenterOptions?: IamIdentityCenterOptions;
  /** Configuration settings for the OpenSearch application, including administrative options. */
  appConfigs?: AppConfig[];
  tagList?: Tag[];
  /** The timestamp indicating when the OpenSearch application was created. */
  createdAt?: Date;
  /**
   * The Amazon Resource Name (ARN) of the KMS key used to encrypt the application's data at rest.
   */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createApplicationResponseSchema: Schema<CreateApplicationResponse> =
  s.object<CreateApplicationResponse>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      arn: s.optional(s.string()),
      dataSources: s.optional(s.array(s.lazy(() => dataSourceSchema))),
      iamIdentityCenterOptions: s.optional(s.lazy(() => iamIdentityCenterOptionsSchema)),
      appConfigs: s.optional(s.array(s.lazy(() => appConfigSchema))),
      tagList: s.optional(s.array(s.lazy(() => tagSchema))),
      createdAt: s.optional(s.dateTime()),
      kmsKeyArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

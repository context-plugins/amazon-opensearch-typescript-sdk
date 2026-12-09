import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { appConfigSchema, type AppConfig } from "./app-config.js";
import { dataSourceSchema, type DataSource } from "./data-source.js";
import {
  iamIdentityCenterOptionsInputSchema,
  type IamIdentityCenterOptionsInput,
} from "./iam-identity-center-options-input.js";
import { tagSchema, type Tag } from "./tag.js";

export type OpensearchApplication202111Request = {
  /** Unique, case-sensitive identifier to ensure idempotency of the request. */
  clientToken?: string;
  /**
   * The unique name of the OpenSearch application. Names must be unique within an Amazon Web
   * Services Region for each account.
   */
  name: string;
  /** The data sources to link to the OpenSearch application. */
  dataSources?: DataSource[];
  iamIdentityCenterOptions?: IamIdentityCenterOptionsInput;
  /** Configuration settings for the OpenSearch application, including administrative options. */
  appConfigs?: AppConfig[];
  tagList?: Tag[];
  /**
   * The Amazon Resource Name (ARN) of the KMS key used to encrypt the application's data at rest.
   * If provided, the application uses your customer-managed key for encryption. If omitted, the
   * application uses an AWS-managed key. The KMS key must be in the same region as the application.
   */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchApplication202111RequestSchema: Schema<OpensearchApplication202111Request> =
  s.object<OpensearchApplication202111Request>(
    {
      clientToken: s.optional(s.string()),
      name: s.string(),
      dataSources: s.optional(s.array(s.lazy(() => dataSourceSchema))),
      iamIdentityCenterOptions: s.optional(s.lazy(() => iamIdentityCenterOptionsInputSchema)),
      appConfigs: s.optional(s.array(s.lazy(() => appConfigSchema))),
      tagList: s.optional(s.array(s.lazy(() => tagSchema))),
      kmsKeyArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

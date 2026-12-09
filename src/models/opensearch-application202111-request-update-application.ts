import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { appConfigSchema, type AppConfig } from "./app-config.js";
import { dataSourceSchema, type DataSource } from "./data-source.js";
import {
  iamIdentityCenterOptionsInputSchema,
  type IamIdentityCenterOptionsInput,
} from "./iam-identity-center-options-input.js";

export type OpensearchApplication202111RequestUpdateApplication = {
  /** The data sources to associate with the OpenSearch application. */
  dataSources?: DataSource[];
  /** The configuration settings to modify for the OpenSearch application. */
  appConfigs?: AppConfig[];
  iamIdentityCenterOptions?: IamIdentityCenterOptionsInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchApplication202111RequestUpdateApplicationSchema: Schema<OpensearchApplication202111RequestUpdateApplication> =
  s.object<OpensearchApplication202111RequestUpdateApplication>(
    {
      dataSources: s.optional(s.array(s.lazy(() => dataSourceSchema))),
      appConfigs: s.optional(s.array(s.lazy(() => appConfigSchema))),
      iamIdentityCenterOptions: s.optional(s.lazy(() => iamIdentityCenterOptionsInputSchema)),
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  workspaceConfigurationInputSchema,
  type WorkspaceConfigurationInput,
} from "./workspace-configuration-input.js";

export type OpensearchApplicationAttachDataSource202111Request = {
  dataSourceArn: string;
  /**
   * The identifier of an existing workspace to update with the new data source. Mutually exclusive
   * with workspaceConfiguration.
   */
  workspaceId?: string;
  workspaceConfiguration?: WorkspaceConfigurationInput;
  /**
   * A unique, case-sensitive identifier to ensure idempotency of the request. If you retry a
   * request with the same client token and the same parameters, the retry succeeds without
   * performing any further actions.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchApplicationAttachDataSource202111RequestSchema: Schema<OpensearchApplicationAttachDataSource202111Request> =
  s.object<OpensearchApplicationAttachDataSource202111Request>(
    {
      dataSourceArn: s.string(),
      workspaceId: s.optional(s.string()),
      workspaceConfiguration: s.optional(s.lazy(() => workspaceConfigurationInputSchema)),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

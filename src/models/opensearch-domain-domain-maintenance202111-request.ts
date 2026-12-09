import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionAmazonOpenSearchServiceOperationsApiSchema,
  type ActionAmazonOpenSearchServiceOperationsApi,
} from "./action-amazon-open-search-service-operations-api.js";

export type OpensearchDomainDomainMaintenance202111Request = {
  /** The name of the action. */
  action: ActionAmazonOpenSearchServiceOperationsApi;
  /** The ID of the data node. */
  nodeId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchDomainDomainMaintenance202111RequestSchema: Schema<OpensearchDomainDomainMaintenance202111Request> =
  s.object<OpensearchDomainDomainMaintenance202111Request>(
    {
      action: actionAmazonOpenSearchServiceOperationsApiSchema,
      nodeId: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        nodeId: "NodeId",
      },
    },
    { additionalProperties: s.json() },
  );

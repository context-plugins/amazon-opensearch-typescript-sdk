import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { esOptionStatusSchema, type EsOptionStatus } from "./es-option-status.js";

export type EsAccessPoliciesStatus = {
  /**
   * The access policy configured for the Elasticsearch domain. Access policies may be
   * resource-based, IP-based, or IAM-based. See Configuring Access Policiesfor more information.
   */
  options: string;
  status: EsOptionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esAccessPoliciesStatusSchema: Schema<EsAccessPoliciesStatus> = s.object<EsAccessPoliciesStatus>(
  {
    options: s.string(),
    status: esOptionStatusSchema,
    _keysMap: {
      options: "Options",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);

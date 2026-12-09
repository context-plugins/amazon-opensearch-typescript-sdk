import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainStatusSchema, type DomainStatus } from "./domain-status.js";

export type DescribeDomainsResponse = {
  /** The status of the requested domains. */
  domainStatusList: DomainStatus[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDomainsResponseSchema: Schema<DescribeDomainsResponse> =
  s.object<DescribeDomainsResponse>(
    {
      domainStatusList: s.array(s.lazy(() => domainStatusSchema)),
      _keysMap: {
        domainStatusList: "DomainStatusList",
      },
    },
    { additionalProperties: s.json() },
  );

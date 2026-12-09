import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainNodesStatusSchema, type DomainNodesStatus } from "./domain-nodes-status.js";

export type DescribeDomainNodesResponse = {
  /**
   * Contains nodes information list DomainNodesStatusList with details about the all nodes on the
   * requested domain.
   */
  domainNodesStatusList?: DomainNodesStatus[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDomainNodesResponseSchema: Schema<DescribeDomainNodesResponse> =
  s.object<DescribeDomainNodesResponse>(
    {
      domainNodesStatusList: s.optional(s.array(s.lazy(() => domainNodesStatusSchema))),
      _keysMap: {
        domainNodesStatusList: "DomainNodesStatusList",
      },
    },
    { additionalProperties: s.json() },
  );

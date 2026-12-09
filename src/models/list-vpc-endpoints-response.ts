import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  vpcEndpointSummaryAmazonOpenSearchServiceOpenSearchApiSchema,
  type VpcEndpointSummaryAmazonOpenSearchServiceOpenSearchApi,
} from "./vpc-endpoint-summary-amazon-open-search-service-open-search-api.js";

export type ListVpcEndpointsResponse = {
  /** Information about each endpoint. */
  vpcEndpointSummaryList: VpcEndpointSummaryAmazonOpenSearchServiceOpenSearchApi[];
  /**
   * When nextToken is returned, there are more results available. The value of nextToken is a
   * unique pagination token for each page. Send the request again using the returned token to
   * retrieve the next page.
   */
  nextToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listVpcEndpointsResponseSchema: Schema<ListVpcEndpointsResponse> =
  s.object<ListVpcEndpointsResponse>(
    {
      vpcEndpointSummaryList: s.array(
        s.lazy(() => vpcEndpointSummaryAmazonOpenSearchServiceOpenSearchApiSchema),
      ),
      nextToken: s.string(),
      _keysMap: {
        vpcEndpointSummaryList: "VpcEndpointSummaryList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );

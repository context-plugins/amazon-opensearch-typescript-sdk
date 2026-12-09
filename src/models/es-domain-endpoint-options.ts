import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  tlsSecurityPolicyEsDomainEndpointOptionsSchema,
  type TlsSecurityPolicyEsDomainEndpointOptions,
} from "./tls-security-policy-es-domain-endpoint-options.js";

export type EsDomainEndpointOptions = {
  /** Specify if only HTTPS endpoint should be enabled for the Elasticsearch domain. */
  enforceHttps?: boolean;
  /**
   * Specify the TLS security policy that needs to be applied to the HTTPS endpoint of Elasticsearch
   * domain. It can be one of the following values: Policy-Min-TLS-1-0-2019-07: TLS security policy
   * that supports TLS version 1.0 to TLS version 1.2 Policy-Min-TLS-1-2-2019-07: TLS security
   * policy that supports only TLS version 1.2 Policy-Min-TLS-1-2-PFS-2023-10: TLS security policy
   * that supports TLS version 1.2 to TLS version 1.3 with perfect forward secrecy cipher suites
   * Policy-Min-TLS-1-2-RFC9151-FIPS-2024-08: TLS security policy that supports TLS version 1.3 with
   * FIPS
   */
  tlsSecurityPolicy?: TlsSecurityPolicyEsDomainEndpointOptions;
  /** Specify if custom endpoint should be enabled for the Elasticsearch domain. */
  customEndpointEnabled?: boolean;
  /** Specify the fully qualified domain for your custom endpoint. */
  customEndpoint?: string;
  /** Specify ACM certificate ARN for your custom endpoint. */
  customEndpointCertificateArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esDomainEndpointOptionsSchema: Schema<EsDomainEndpointOptions> =
  s.object<EsDomainEndpointOptions>(
    {
      enforceHttps: s.optional(s.boolean()),
      tlsSecurityPolicy: s.optional(s.lazy(() => tlsSecurityPolicyEsDomainEndpointOptionsSchema)),
      customEndpointEnabled: s.optional(s.boolean()),
      customEndpoint: s.optional(s.string()),
      customEndpointCertificateArn: s.optional(s.string()),
      _keysMap: {
        enforceHttps: "EnforceHTTPS",
        tlsSecurityPolicy: "TLSSecurityPolicy",
        customEndpointEnabled: "CustomEndpointEnabled",
        customEndpoint: "CustomEndpoint",
        customEndpointCertificateArn: "CustomEndpointCertificateArn",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  tlsSecurityPolicyDomainEndpointOptionsSchema,
  type TlsSecurityPolicyDomainEndpointOptions,
} from "./tls-security-policy-domain-endpoint-options.js";

export type DomainEndpointOptionsAmazonOpenSearchServiceEsApi = {
  /** True to require that all traffic to the domain arrive over HTTPS. */
  enforceHttps?: boolean;
  /**
   * Specify the TLS security policy to apply to the HTTPS endpoint of the domain. The policy can be
   * one of the following values: Policy-Min-TLS-1-0-2019-07: TLS security policy that supports TLS
   * version 1.0 to TLS version 1.2 Policy-Min-TLS-1-2-2019-07: TLS security policy that supports
   * only TLS version 1.2 Policy-Min-TLS-1-2-PFS-2023-10: TLS security policy that supports TLS
   * version 1.2 to TLS version 1.3 with perfect forward secrecy cipher suites
   * Policy-Min-TLS-1-2-RFC9151-FIPS-2024-08: TLS security policy that supports TLS version 1.3 with
   * FIPS Policy-Min-TLS-1-2-FIPS-PQ-2026-10: TLS security p
   */
  tlsSecurityPolicy?: TlsSecurityPolicyDomainEndpointOptions;
  /** Whether to enable a custom endpoint for the domain. */
  customEndpointEnabled?: boolean;
  /** The fully qualified URL for the custom endpoint. */
  customEndpoint?: string;
  /**
   * The ARN for your security certificate, managed in Amazon Web Services Certificate Manager
   * (ACM).
   */
  customEndpointCertificateArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainEndpointOptionsAmazonOpenSearchServiceEsApiSchema: Schema<DomainEndpointOptionsAmazonOpenSearchServiceEsApi> =
  s.object<DomainEndpointOptionsAmazonOpenSearchServiceEsApi>(
    {
      enforceHttps: s.optional(s.boolean()),
      tlsSecurityPolicy: s.optional(s.lazy(() => tlsSecurityPolicyDomainEndpointOptionsSchema)),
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

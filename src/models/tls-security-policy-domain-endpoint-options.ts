import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the TLS security policy to apply to the HTTPS endpoint of the domain. The policy can be
 * one of the following values: Policy-Min-TLS-1-0-2019-07: TLS security policy that supports TLS
 * version 1.0 to TLS version 1.2 Policy-Min-TLS-1-2-2019-07: TLS security policy that supports only
 * TLS version 1.2 Policy-Min-TLS-1-2-PFS-2023-10: TLS security policy that supports TLS version 1.2
 * to TLS version 1.3 with perfect forward secrecy cipher suites
 * Policy-Min-TLS-1-2-RFC9151-FIPS-2024-08: TLS security policy that supports TLS version 1.3 with
 * FIPS Policy-Min-TLS-1-2-FIPS-PQ-2026-10: TLS security p
 */
export const TlsSecurityPolicyDomainEndpointOptions = {
  PolicyMinTls10201907: "Policy-Min-TLS-1-0-2019-07",
  PolicyMinTls12201907: "Policy-Min-TLS-1-2-2019-07",
  PolicyMinTls12Pfs202310: "Policy-Min-TLS-1-2-PFS-2023-10",
  PolicyMinTls12Rfc9151Fips202408: "Policy-Min-TLS-1-2-RFC9151-FIPS-2024-08",
  PolicyMinTls12FipsPq202610: "Policy-Min-TLS-1-2-FIPS-PQ-2026-10",
} as const;
export type TlsSecurityPolicyDomainEndpointOptions =
  | (typeof TlsSecurityPolicyDomainEndpointOptions)[keyof typeof TlsSecurityPolicyDomainEndpointOptions]
  | (string & {});

export const tlsSecurityPolicyDomainEndpointOptionsSchema: EnumSchema<TlsSecurityPolicyDomainEndpointOptions> =
  s.enumOf<TlsSecurityPolicyDomainEndpointOptions>(TlsSecurityPolicyDomainEndpointOptions);

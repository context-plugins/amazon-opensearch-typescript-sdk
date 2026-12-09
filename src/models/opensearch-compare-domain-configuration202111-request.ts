import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OpensearchCompareDomainConfiguration202111Request = {
  /** The Amazon Resource Name (ARN) of the domain to compare from. */
  sourceDomainArn: string;
  /** The Amazon Resource Name (ARN) of the domain to compare against. */
  targetDomainArn: string;
  /**
   * The metadata categories to compare. At least one is required, and only the categories you name
   * are read and returned. aliases alerting_monitors cluster_settings component_templates
   * ingest_pipelines ism_policies — index state management policies security_action_groups
   * security_internal_users security_role_mappings security_roles templates — index templates The
   * set of categories grows over time, so this list is not fixed. A category the service does not
   * recognise is rejected with the supported categories named in the error message.
   */
  categories: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchCompareDomainConfiguration202111RequestSchema: Schema<OpensearchCompareDomainConfiguration202111Request> =
  s.object<OpensearchCompareDomainConfiguration202111Request>(
    {
      sourceDomainArn: s.string(),
      targetDomainArn: s.string(),
      categories: s.array(s.string()),
      _keysMap: {
        sourceDomainArn: "SourceDomainArn",
        targetDomainArn: "TargetDomainArn",
        categories: "Categories",
      },
    },
    { additionalProperties: s.json() },
  );

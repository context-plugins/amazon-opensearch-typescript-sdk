import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { AccessPolicy } from "./resources/access-policy.js";
import { Capability } from "./resources/capability.js";
import { CollectionGroup } from "./resources/collection-group.js";
import { Collection } from "./resources/collection.js";
import { Config } from "./resources/config.js";
import { DataSourceApi } from "./resources/data-source-api.js";
import { Domain } from "./resources/domain.js";
import { Es } from "./resources/es.js";
import { Index } from "./resources/index.js";
import { IngestionJob } from "./resources/ingestion-job.js";
import { IngestionStream } from "./resources/ingestion-stream.js";
import { LifecyclePolicy } from "./resources/lifecycle-policy.js";
import { OpenSearch } from "./resources/open-search.js";
import { Operations } from "./resources/operations.js";
import { Osis } from "./resources/osis.js";
import { Packages } from "./resources/packages.js";
import { Replication } from "./resources/replication.js";
import { SecurityConfig } from "./resources/security-config.js";
import { SecurityPolicy } from "./resources/security-policy.js";
import { TagsRemoval } from "./resources/tags-removal.js";
import { Tags } from "./resources/tags.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Amazon OpenSearch Service. 5 operation(s).
 */
export class AmazonOpensearchClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #accessPolicy?: AccessPolicy;
  #capability?: Capability;
  #collection?: Collection;
  #collectionGroup?: CollectionGroup;
  #config?: Config;
  #dataSourceApi?: DataSourceApi;
  #domain?: Domain;
  #es?: Es;
  #index?: Index;
  #ingestionJob?: IngestionJob;
  #ingestionStream?: IngestionStream;
  #lifecyclePolicy?: LifecyclePolicy;
  #openSearch?: OpenSearch;
  #operations?: Operations;
  #osis?: Osis;
  #packages?: Packages;
  #replication?: Replication;
  #securityConfig?: SecurityConfig;
  #securityPolicy?: SecurityPolicy;
  #tags?: Tags;
  #tagsRemoval?: TagsRemoval;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_OPENSEARCH_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonOpensearchClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get accessPolicy(): AccessPolicy {
    return (this.#accessPolicy ??= new AccessPolicy(this.#rawClient, this.#servers, this.#auth));
  }

  get capability(): Capability {
    return (this.#capability ??= new Capability(this.#rawClient, this.#servers, this.#auth));
  }

  get collection(): Collection {
    return (this.#collection ??= new Collection(this.#rawClient, this.#servers, this.#auth));
  }

  get collectionGroup(): CollectionGroup {
    return (this.#collectionGroup ??= new CollectionGroup(this.#rawClient, this.#servers, this.#auth));
  }

  get config(): Config {
    return (this.#config ??= new Config(this.#rawClient, this.#servers, this.#auth));
  }

  get dataSourceApi(): DataSourceApi {
    return (this.#dataSourceApi ??= new DataSourceApi(this.#rawClient, this.#servers, this.#auth));
  }

  get domain(): Domain {
    return (this.#domain ??= new Domain(this.#rawClient, this.#servers, this.#auth));
  }

  get es(): Es {
    return (this.#es ??= new Es(this.#rawClient, this.#servers, this.#auth));
  }

  get index(): Index {
    return (this.#index ??= new Index(this.#rawClient, this.#servers, this.#auth));
  }

  get ingestionJob(): IngestionJob {
    return (this.#ingestionJob ??= new IngestionJob(this.#rawClient, this.#servers, this.#auth));
  }

  get ingestionStream(): IngestionStream {
    return (this.#ingestionStream ??= new IngestionStream(this.#rawClient, this.#servers, this.#auth));
  }

  get lifecyclePolicy(): LifecyclePolicy {
    return (this.#lifecyclePolicy ??= new LifecyclePolicy(this.#rawClient, this.#servers, this.#auth));
  }

  get openSearch(): OpenSearch {
    return (this.#openSearch ??= new OpenSearch(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get osis(): Osis {
    return (this.#osis ??= new Osis(this.#rawClient, this.#servers, this.#auth));
  }

  get packages(): Packages {
    return (this.#packages ??= new Packages(this.#rawClient, this.#servers, this.#auth));
  }

  get replication(): Replication {
    return (this.#replication ??= new Replication(this.#rawClient, this.#servers, this.#auth));
  }

  get securityConfig(): SecurityConfig {
    return (this.#securityConfig ??= new SecurityConfig(this.#rawClient, this.#servers, this.#auth));
  }

  get securityPolicy(): SecurityPolicy {
    return (this.#securityPolicy ??= new SecurityPolicy(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }

  get tagsRemoval(): TagsRemoval {
    return (this.#tagsRemoval ??= new TagsRemoval(this.#rawClient, this.#servers, this.#auth));
  }
}

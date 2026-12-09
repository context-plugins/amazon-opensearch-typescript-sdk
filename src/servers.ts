import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  defaultAmazonOpenSearchServiceCapabilityApi: (subPath: string) => UrlTemplate;
  tertiary: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  default: {
    baseUrl: s.of(s.defaulted(s.string(), "https://aoss.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAmazonOpenSearchServiceCapabilityApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://es.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  tertiary: {
    baseUrl: s.of(s.defaulted(s.string(), "https://osis.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    defaultAmazonOpenSearchServiceCapabilityApi: resolveBaseUrl(
      defaultAmazonOpenSearchServiceCapabilityApiServer(options),
    ),
    tertiary: resolveBaseUrl(tertiaryServer(options)),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    defaultAmazonOpenSearchServiceCapabilityApi: (subPath) => ({
      baseUrl: base.defaultAmazonOpenSearchServiceCapabilityApi,
      subPath,
    }),
    tertiary: (subPath) => ({ baseUrl: base.tertiary, subPath }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl),
    variables: { region: serverSchemas.default.region.decode(options.serverOptions?.default?.region) },
  };
}

function defaultAmazonOpenSearchServiceCapabilityApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAmazonOpenSearchServiceCapabilityApi.baseUrl.decode(
      options.serverOptions?.defaultAmazonOpenSearchServiceCapabilityApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAmazonOpenSearchServiceCapabilityApi.region.decode(
        options.serverOptions?.defaultAmazonOpenSearchServiceCapabilityApi?.region,
      ),
    },
  };
}

function tertiaryServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.tertiary.baseUrl.decode(options.serverOptions?.tertiary?.baseUrl),
    variables: { region: serverSchemas.tertiary.region.decode(options.serverOptions?.tertiary?.region) },
  };
}

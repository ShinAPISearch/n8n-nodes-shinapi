import type {
  IAuthenticateGeneric,
  ICredentialTestRequest,
  ICredentialType,
  Icon,
  INodeProperties,
} from "n8n-workflow";

export const API = "https://api.shinapi.com";

export class ShinApiApi implements ICredentialType {
  name = "shinApiApi";

  displayName = "ShinAPI API";

  icon: Icon = { light: "file:../icons/shinapi.svg", dark: "file:../icons/shinapi.dark.svg" };

  documentationUrl = "https://docs.shinapi.com/reference/keys/";

  properties: INodeProperties[] = [
    {
      displayName: "API Key",
      name: "apiKey",
      type: "string",
      typeOptions: { password: true },
      default: "",
      description:
        "A key made in the ShinAPI console. A test of the key makes one search, charged to its workspace.",
    },
  ];

  authenticate: IAuthenticateGeneric = {
    type: "generic",
    properties: {
      headers: {
        Authorization: "=Bearer {{$credentials.apiKey}}",
      },
    },
  };

  test: ICredentialTestRequest = {
    request: {
      baseURL: API,
      url: "/v1/search",
      method: "POST",
      body: { query: "東京", max_results: 1 },
    },
  };
}

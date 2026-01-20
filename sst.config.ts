/// <reference path="./.sst/platform/config.d.ts" />

export default $config({
  app(input) {
    return {
      name: "mymx-sst",
      removal: input?.stage === "production" ? "retain" : "remove",
      home: "aws",
    };
  },
  async run() {
    const mymxWebhookSecret = new sst.Secret("MymxWebhookSecret");

    const api = new sst.aws.ApiGatewayV2("Api");

    const fn = new sst.aws.Function("ApiHandler", {
      handler: "functions/api.handler",
      runtime: "nodejs22.x",
      link: [mymxWebhookSecret],
    });

    api.route("POST /", fn.arn);

    return {
      url: api.url,
    };
  },
});

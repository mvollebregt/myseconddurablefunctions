import {
  app,
  HttpHandler,
  HttpRequest,
  HttpResponse,
  InvocationContext,
} from "@azure/functions";
import * as df from "durable-functions";
import {
  ActivityHandler,
  OrchestrationContext,
  OrchestrationHandler,
} from "durable-functions";

const omsHttpStart: HttpHandler = async (
  request: HttpRequest,
  context: InvocationContext
): Promise<HttpResponse> => {
  const client = df.getClient(context);
  const body: unknown = await request.text();
  const instanceId: string = await client.startNew("omsOrchestrator", {
    input: body,
  });

  context.log(`------ Started orchestration with ID = '${instanceId}'.`);

  return new HttpResponse({ status: 202, body: "Process started" });
};

app.http("omsHttpStart", {
  route: "verwerkingsopdracht",
  extraInputs: [df.input.durableClient()],
  handler: omsHttpStart,
});

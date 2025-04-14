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

export const splitsVerwerkingsopdracht = "splitsVerwerkingsopdracht";

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

async function splitsVerwerkingsopdrachtFn(input: string): Promise<string> {
  // await delay(2000);
  return `Hello, ${input}`;
}

df.app.activity(splitsVerwerkingsopdracht, {
  handler: splitsVerwerkingsopdrachtFn,
});

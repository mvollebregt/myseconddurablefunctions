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
import { splitsVerwerkingsopdracht } from "./splits-verwerkingsopdracht";

export const printbestandOrchestration = "printbestandOrchestration";

const printbestandOrchestratorFn: OrchestrationHandler = function* (
  context: OrchestrationContext
) {
  context.log("----- printbestand orchestration started");
  yield context.df.callActivity(splitsVerwerkingsopdracht, "Tokyo");
  context.log("Tolkyo");
};

df.app.orchestration(printbestandOrchestration, printbestandOrchestratorFn);

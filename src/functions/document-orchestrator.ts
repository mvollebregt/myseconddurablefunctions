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

export const documentOrchestration = "documentOrchestration";

const documentOrchestratorFn: OrchestrationHandler = function* (
  context: OrchestrationContext
) {
  context.log("----- document orchestration started");
  yield context.df.callActivity(splitsVerwerkingsopdracht, "Tokyo");
  context.log("----- tokyo!");
};

df.app.orchestration(documentOrchestration, documentOrchestratorFn);

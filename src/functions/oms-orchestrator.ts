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
import { documentOrchestration } from "./document-orchestrator";
import { printbestandOrchestration } from "./printbestand-orchestrator";

const omsOrchestrator: OrchestrationHandler = function* (
  context: OrchestrationContext
) {
  context.log("START ORCHESTRATION");
  yield context.df.callActivity(splitsVerwerkingsopdracht, "Tokyo");

  context.log("------- TASKS");
  const tasks = [
    context.df.callSubOrchestrator(documentOrchestration),
    context.df.callSubOrchestrator(documentOrchestration),
    context.df.callSubOrchestrator(printbestandOrchestration),
  ];

  yield context.df.Task.all(tasks);

  context.log("----- done!");
};
df.app.orchestration("omsOrchestrator", omsOrchestrator);

// export default omsOrchestrator;

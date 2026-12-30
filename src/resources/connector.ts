/**
 * n8n through Deskline. One property per resource the Deskline
 * coverage data lists for this connector, each speaking unified
 * dispatch. Bind to an end user with the client's `forConsumer`.
 */
import type { DispatchTransport } from "./dispatch";
import { TriggersResource } from "./triggers";
import { ActionsResource } from "./actions";
import { SearchesResource } from "./searches";
import { WorkflowsResource } from "./workflows";

export class N8nConnector {
  readonly triggers: TriggersResource;
  readonly actions: ActionsResource;
  readonly searches: SearchesResource;
  readonly workflows: WorkflowsResource;

  constructor(transport: DispatchTransport, consumerId?: string) {
    this.triggers = new TriggersResource(transport, consumerId);
    this.actions = new ActionsResource(transport, consumerId);
    this.searches = new SearchesResource(transport, consumerId);
    this.workflows = new WorkflowsResource(transport, consumerId);
  }
}

/** Resources and operations for n8n, from Deskline coverage. */
export const RESOURCES = [
  {
    "resource": "triggers",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "actions",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "searches",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "workflows",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  }
] as const;

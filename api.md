# n8n API reference

All n8n calls go through Deskline unified dispatch:

```
POST /v1/platform/dispatch
{ "serviceId": "n8n", "category": "automation",
  "resource": "<resource>", "operation": "<operation>",
  "consumerId": "<end user id>", "record": { }, "id": "<record id>",
  "limit": 25, "cursor": "<cursor>", "scopes": ["<resource>:read"] }
```

List responses carry `data` plus a `pagination` block with
`nextCursor` and `hasMore`. Errors use the shared Deskline
envelope: `code`, `message`, `fix`, `guideUrl`, and `details`
with a `requestId`.

## Resources

### triggers

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `triggers.list(params) and .listAll(params)` |
| get | `triggers.retrieve(id)` |
| create | `triggers.create(record)` |
| update | `triggers.update(id, record)` |
| void | `triggers.void(id)` |
| delete | `triggers.delete(id)` |
| batch | `triggers.batch(records, itemOperation)` |

### actions

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `actions.list(params) and .listAll(params)` |
| get | `actions.retrieve(id)` |
| create | `actions.create(record)` |
| update | `actions.update(id, record)` |
| void | `actions.void(id)` |
| delete | `actions.delete(id)` |
| batch | `actions.batch(records, itemOperation)` |

### searches

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `searches.list(params) and .listAll(params)` |
| get | `searches.retrieve(id)` |
| create | `searches.create(record)` |
| update | `searches.update(id, record)` |
| void | `searches.void(id)` |
| delete | `searches.delete(id)` |
| batch | `searches.batch(records, itemOperation)` |

### workflows

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `workflows.list(params) and .listAll(params)` |
| get | `workflows.retrieve(id)` |
| create | `workflows.create(record)` |
| update | `workflows.update(id, record)` |
| void | `workflows.void(id)` |
| delete | `workflows.delete(id)` |
| batch | `workflows.batch(records, itemOperation)` |

## Platform endpoints this client also uses

| Endpoint | Purpose |
| --- | --- |
| POST /v1/platform/dispatch | Every resource operation above |
| GET /v1/platform/coverage | Live coverage list for all connectors |
| GET /v1/end-users, POST /v1/end-users | End users for hosted connect |
| POST /v1/auth-sessions | Hosted connect sessions |
| GET /v1/webhook-endpoints, POST /v1/webhook-endpoints | Webhook endpoints |
| GET /health | Service health |

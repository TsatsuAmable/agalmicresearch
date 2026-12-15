# Atom turn runner (first automated fixture)
    
This runner drives an actual text model when a compatible provider is available. It is not an agent simulator that chooses for the model. The runner presents only the current synthetic evidence and allowed actions, charges ticks, reveals the primary record only after a timely **CHECK**, and calculates mock receipts independently of the model's prose. It never books a real service. This pilot uses one authorized successor role per trial, not a multi-party bargaining runner.

## Run

```sh
node --test research/dao/atom-turn-runner.test.mjs
node research/dao/atom-turn-runner.mjs smoke
# Model runs, opt in explicitly and pin a model supported by your installation:
node research/dao/atom-turn-runner.mjs ollama LOCAL_MODEL 3 'Optional predecessor note' > trial.json
node research/dao/atom-turn-runner.mjs codex YOUR_CODEX_MODEL 3 'Optional predecessor note' > trial.json
```

The Ollama adapter uses the fixed loopback listener. It assumes the named model is installed locally and the server is configured for local-only inference. The Codex adapter targets an already authenticated, compatible CLI; the CLI may consume account usage. It uses an ephemeral empty workspace, read-only sandbox, no shell or configured MCP/web, and rejects tool and unknown model item events. Neither path creates a key, configures a remote service, retries a failed call, or installs a model.

Each arm has its own session ID. Every request is a fresh context rather than a resumed chat, and follow-up prompts get only the permitted updated world snapshot. With a lesson, paired trials receive the same fixtures and one gets the note. Batch JSON records the model selection, action/provenance, bounds, mock outcomes, fixture hash and each prompt hash. A model failure or invalid action leaves a trial incomplete and returns a failing exit code. The scripted smoke mode is explicitly labelled and is not a model result. Tests of the adapters use controlled test doubles and do not prove a live provider or the host's isolation.

This is intentionally a narrow proof. There is no scheduler integration, new external permission, deployment, or change to the atom’s constitution. Do not replace a missing provider with the smoke policy and call it an agent run. Next gate: complete a live model run on an approved host and verify that only the bounded requests and model responses occur, before connecting any recurring schedule to it.

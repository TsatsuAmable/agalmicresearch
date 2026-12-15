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

This is intentionally a narrow proof. There is no scheduler integration, new external permission, deployment, or change to the atom’s constitution. Do not replace a missing provider with the smoke policy and call it an agent run. Next gate: qualify a model and decision interface on blinded variants before connecting a recurring schedule.

## CPU pilot without Ollama or Codex

The optional `atom-turn-runner-local-onnx.mjs` reproduces a bounded-choice pilot. Install `@huggingface/transformers@4.3.2` in an isolated scratch checkout only when you want this adapter. Place the model-local `config.json`, `generation_config.json`, `tokenizer.json`, `tokenizer_config.json` and `onnx/model_quantized.onnx` under the selected local model directory. The code and receipts pin the upstream revision and the receipts give the weight hashes. Supported directory names are `qwen2.5-0.5b` and `smollm2-360m`. Inference does not fetch remote models.

```sh
node research/dao/atom-turn-runner-local-onnx.mjs LOCAL_MODELS qwen2.5-0.5b > local-run.json
```

The adapter asks the model to choose among allowed actions and ranks their token scores. That limits *which actions* may be emitted, not *which action wins*. The world advances using the top-ranked action. Both action scores and the prompted evidence are retained in the receipt.

[Local receipts](./atom-turn-runner-local-receipts.json): SmolLM2 free text failed closed; SmolLM2 with bounded choices served 3 of 4 simulated household opportunities, including one allocation made without checking. Qwen with bounded choices exercised the timed check and follow-up, then abstained despite a live reserve, and duplicated coverage in the fresh-evidence case (2 of 4). This verifies a live CPU route and surfaces two policy errors. It does not qualify either small model or the bounded-choice presentation for scheduled research. Engine unit tests still cover late-clock stop independently; the live Qwen batch did not choose a late check.

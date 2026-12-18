# Calling skills from on-device models

Every skill has two halves:

1. **Prompt** (`SKILL.md`): tells the model which fields to extract, verbatim.
2. **Logic** (`scripts/index.html`): a pure function `window.ai_edge_gallery_get_result(jsonString)` → `jsonString`.

Inside AI Edge Gallery the app wires these together with the `run_js` tool.
In your own app, do the same in three steps:

```text
user text ──► on-device LLM (extract JSON) ──► skill logic (validate/compute) ──► UI
```

## 1. Extraction prompt (shared by all runtimes)

```text
Extract from the announcement below. Copy dates exactly as written. Do not convert them.
Return only JSON: {"title": string, "start_text": string, "deadline_text": string, "requirements": string[]}

Announcement:
<text>
```

Always parse the reply defensively. Small models sometimes wrap JSON in prose or code fences:

```js
const json = JSON.parse(reply.slice(reply.indexOf('{'), reply.lastIndexOf('}') + 1));
```

## 2. Run the model

### Android: Gemini Nano (ML Kit GenAI Prompt API)

```kotlin
val model = Generation.getClient()
if (model.checkStatus() == FeatureStatus.AVAILABLE) {
    val reply = model.generateContent(prompt).candidates.first().text
}
```

### iOS 26+: Apple Foundation Models

```swift
import FoundationModels
let session = LanguageModelSession()
let reply = try await session.respond(to: prompt).content
```

### Cross-platform: Gemma via LiteRT-LM / MediaPipe LLM Inference

```kotlin
val llm = LlmInference.createFromOptions(context,
    LlmInference.LlmInferenceOptions.builder().setModelPath(gemmaPath).build())
val reply = llm.generateResponse(prompt)
```

## 3. Run the skill logic

The logic is plain browser JavaScript with no dependencies:

- **WebView / React Native WebView:** load `index.html`, then call
  `window.ai_edge_gallery_get_result(JSON.stringify({ text, ...extracted }))`.
- **JS runtimes (React Native, Node):** copy the functions from the `<script>` block.

Add the original `text` so the logic can fall back to scanning it if the model
missed a date.

## Fallback when no model is available

Skip step 2 and pass only `{ "text": "..." }`. The logic scans the text for a
date itself, so the feature degrades gracefully on devices without an on-device model.

## Tips

- Keep prompts short. On-device context windows are small.
- Ask for verbatim spans, not computed values.
- Validate everything the model returns (deadline after start → drop it; year more than 1 year out → clamp).

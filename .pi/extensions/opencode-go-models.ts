import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import {
	type Api,
	type AssistantMessageEventStream,
	type Context,
	type Model,
	type SimpleStreamOptions,
	streamSimpleAnthropic,
	streamSimpleOpenAICompletions,
} from "@mariozechner/pi-ai";

const OPENCODE_GO_OPENAI_BASE_URL = "https://opencode.ai/zen/go/v1";
const OPENCODE_GO_ANTHROPIC_BASE_URL = "https://opencode.ai/zen/go";

const OPENAI_MODELS = new Set(["glm-5", "kimi-k2.5"]);
const ANTHROPIC_MODELS = new Set(["minimax-m2.5"]);

function streamOpenCodeGo(
	model: Model<Api>,
	context: Context,
	options?: SimpleStreamOptions,
): AssistantMessageEventStream {
	if (OPENAI_MODELS.has(model.id)) {
		return streamSimpleOpenAICompletions(
			{
				...model,
				api: "openai-completions",
				baseUrl: OPENCODE_GO_OPENAI_BASE_URL,
			} as Model<"openai-completions">,
			context,
			options,
		);
	}

	if (ANTHROPIC_MODELS.has(model.id)) {
		return streamSimpleAnthropic(
			{
				...model,
				api: "anthropic-messages",
				baseUrl: OPENCODE_GO_ANTHROPIC_BASE_URL,
			} as Model<"anthropic-messages">,
			context,
			options,
		);
	}

	throw new Error(`Unsupported OpenCode Go model: ${model.id}`);
}

export default function (pi: ExtensionAPI) {
	pi.registerProvider("opencode-go", {
		baseUrl: OPENCODE_GO_OPENAI_BASE_URL,
		apiKey: "OPENCODE_GO_API_KEY",
		api: "opencode-go",
		streamSimple: streamOpenCodeGo,
		models: [
			{
				id: "glm-5",
				name: "GLM-5 (OpenCode Go)",
				reasoning: false,
				input: ["text"],
				cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
				contextWindow: 128000,
				maxTokens: 16384,
				compat: {
					supportsDeveloperRole: false,
					supportsUsageInStreaming: false,
					maxTokensField: "max_tokens",
				},
			},
			{
				id: "kimi-k2.5",
				name: "Kimi K2.5 (OpenCode Go)",
				reasoning: false,
				input: ["text"],
				cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
				contextWindow: 128000,
				maxTokens: 16384,
				compat: {
					supportsDeveloperRole: false,
					supportsUsageInStreaming: false,
					maxTokensField: "max_tokens",
				},
			},
			{
				id: "minimax-m2.5",
				name: "MiniMax M2.5 (OpenCode Go)",
				reasoning: false,
				input: ["text"],
				cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
				contextWindow: 128000,
				maxTokens: 16384,
			},
		],
	});
}

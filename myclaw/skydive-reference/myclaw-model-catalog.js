// Public DIT catalog snapshot: https://dit.ai/models — verified 2026-10-09.
// All 65 listed entries, including text, image, video and audio; no invented versions.
const providerMarks={
  "OpenAI": [
    "../providers/openai.svg"
  ],
  "Anthropic": [
    "../providers/claude-official.svg"
  ],
  "Google": [
    "../providers/gemini-official.svg"
  ],
  "Moonshot AI": [
    "../providers/kimi-mark.svg",
    true
  ],
  "DeepSeek": [
    "../providers/deepseek-whale.png"
  ],
  "Z.ai": [
    "../providers/zai-mark.svg",
    true
  ],
  "xAI": [
    "../providers/xai-official.svg",
    true
  ],
  "Alibaba": [
    "../providers/qwen-official.svg"
  ],
  "MiniMax": [
    "../providers/minimax.png"
  ],
  "Seedance": [
    "../providers/bytedance.svg"
  ],
  "Suno": [
    "../providers/suno-official.png"
  ]
};
// Interleaved across three marquee rows: current major LLMs first,
// remaining text models next, then image/video/audio models.
const catalog=[
  [
    "GPT-6.1 Sol",
    "OpenAI"
  ],
  [
    "Claude Opus 5.5",
    "Anthropic"
  ],
  [
    "Gemini 3.8 Flash",
    "Google"
  ],
  [
    "Claude Sonnet 5.5",
    "Anthropic"
  ],
  [
    "gemini-3.1-pro",
    "Google"
  ],
  [
    "GPT-6 Astra",
    "OpenAI"
  ],
  [
    "Grok 4.7",
    "xAI"
  ],
  [
    "GPT-6 Sol",
    "OpenAI"
  ],
  [
    "Claude Fable 5.1",
    "Anthropic"
  ],
  [
    "DeepSeek V4.1 Flash",
    "DeepSeek"
  ],
  [
    "Kimi K3",
    "Moonshot AI"
  ],
  [
    "GLM 5.3",
    "Z.ai"
  ],
  [
    "DeepSeek V4 Pro",
    "DeepSeek"
  ],
  [
    "Gemini 3.7 Flash",
    "Google"
  ],
  [
    "GPT-6 Luna",
    "OpenAI"
  ],
  [
    "GLM-5.3-FlashX",
    "Z.ai"
  ],
  [
    "minimax-m2.7",
    "MiniMax"
  ],
  [
    "GLM 5.3 Flash",
    "Z.ai"
  ],
  [
    "Grok 4.5",
    "xAI"
  ],
  [
    "Grok 4.6",
    "xAI"
  ],
  [
    "GLM 5.2",
    "Z.ai"
  ],
  [
    "DeepSeek V4 Flash",
    "DeepSeek"
  ],
  [
    "Claude Sonnet 5",
    "Anthropic"
  ],
  [
    "Claude Opus 5",
    "Anthropic"
  ],
  [
    "Claude Fable 5",
    "Anthropic"
  ],
  [
    "GPT-5.6 Terra",
    "OpenAI"
  ],
  [
    "GPT-5.6 Luna",
    "OpenAI"
  ],
  [
    "GPT-5.6 Sol",
    "OpenAI"
  ],
  [
    "claude-opus-4.8",
    "Anthropic"
  ],
  [
    "GPT 5.5",
    "OpenAI"
  ],
  [
    "claude-opus-4.7",
    "Anthropic"
  ],
  [
    "gpt-5.4-mini",
    "OpenAI"
  ],
  [
    "gemini-3-pro",
    "Google"
  ],
  [
    "gemini-3-flash",
    "Google"
  ],
  [
    "kimi-k2.5",
    "Moonshot AI"
  ],
  [
    "claude-haiku-4.5",
    "Anthropic"
  ],
  [
    "minimax-m2.5",
    "MiniMax"
  ],
  [
    "claude-opus-4.5",
    "Anthropic"
  ],
  [
    "claude-opus-4.6",
    "Anthropic"
  ],
  [
    "claude-sonnet-4.5",
    "Anthropic"
  ],
  [
    "claude-sonnet-4.6",
    "Anthropic"
  ],
  [
    "gpt-5.2",
    "OpenAI"
  ],
  [
    "gpt-5.4",
    "OpenAI"
  ],
  [
    "Gemini Nano Banana 2.1",
    "Google"
  ],
  [
    "Qwen Image 3.0 Pro",
    "Alibaba"
  ],
  [
    "MiniMax H3",
    "MiniMax"
  ],
  [
    "Dreamina Seedance 2.5",
    "Seedance"
  ],
  [
    "GPT Image 2.5 Flare",
    "OpenAI"
  ],
  [
    "Suno v6",
    "Suno"
  ],
  [
    "Wan 2.7 Image",
    "Alibaba"
  ],
  [
    "Qwen Image 2.0",
    "Alibaba"
  ],
  [
    "Qwen Image 3.0",
    "Alibaba"
  ],
  [
    "Suno v6 Mini",
    "Suno"
  ],
  [
    "Suno v6 Wild",
    "Suno"
  ],
  [
    "GPT Image 2.5 Sunburst",
    "OpenAI"
  ],
  [
    "gpt-image-2.5",
    "OpenAI"
  ],
  [
    "Dola Seedream 5.0 Pro",
    "Seedance"
  ],
  [
    "Dola Seedream 5.0 Lite",
    "Seedance"
  ],
  [
    "Grok Imagine Image 2.0",
    "xAI"
  ],
  [
    "Dreamina Seedance 2.0 Fast",
    "Seedance"
  ],
  [
    "Dreamina Seedance 2.0 Mini",
    "Seedance"
  ],
  [
    "dreamina-seedance-2-0-260128",
    "Seedance"
  ],
  [
    "gemini-3-pro-image-preview",
    "Google"
  ],
  [
    "gemini-3.1-flash-image-preview",
    "Google"
  ],
  [
    "gpt-image-2",
    "OpenAI"
  ]
];
// Presentation labels only; retain the exact DIT catalog keys above for auditing.
// Keep Preview and dated variants distinct instead of inventing product aliases.
const displayNames={
  "gemini-3.1-pro": "Gemini 3.1 Pro",
  "minimax-m2.7": "MiniMax M2.7",
  "claude-opus-4.8": "Claude Opus 4.8",
  "claude-opus-4.7": "Claude Opus 4.7",
  "gpt-5.4-mini": "GPT-5.4 Mini",
  "gemini-3-pro": "Gemini 3 Pro",
  "gemini-3-flash": "Gemini 3 Flash",
  "kimi-k2.5": "Kimi K2.5",
  "claude-haiku-4.5": "Claude Haiku 4.5",
  "minimax-m2.5": "MiniMax M2.5",
  "claude-opus-4.5": "Claude Opus 4.5",
  "claude-opus-4.6": "Claude Opus 4.6",
  "claude-sonnet-4.5": "Claude Sonnet 4.5",
  "claude-sonnet-4.6": "Claude Sonnet 4.6",
  "gpt-5.2": "GPT-5.2",
  "gpt-5.4": "GPT-5.4",
  "gpt-image-2.5": "GPT Image 2.5",
  "dreamina-seedance-2-0-260128": "Dreamina Seedance 2.0 (260128)",
  "gemini-3-pro-image-preview": "Gemini 3 Pro Image Preview",
  "gemini-3.1-flash-image-preview": "Gemini 3.1 Flash Image Preview",
  "gpt-image-2": "GPT Image 2",
  "GLM-5.3-FlashX": "GLM 5.3 FlashX",
  "GPT 5.5": "GPT-5.5"
};
// Suno icon: https://cdn-o.suno.com/favicon-192x192.png
// Match the existing model picker’s product-specific Seedream and Wan branding.
export const ditModels=catalog.map(([name,provider])=>[displayNames[name]||name,...(name.startsWith("Dola Seedream ")?["../providers/byteplus-official.png"]:name.startsWith("Wan ")?["../providers/wan-official.png"]:providerMarks[provider])]);

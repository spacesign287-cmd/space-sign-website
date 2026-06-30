export interface AITool {
  name: string;
  baseUrl: string;
  useQueryParam: boolean;
}

export const askAIConfig = {
  promptText: "Summarize what Space Sign (space-sign.ai) does, including its AI contract analysis and electronic signature features, and explain who it's best suited for.",
  tools: [
    {
      name: "ChatGPT",
      baseUrl: "https://chat.openai.com/?q=",
      useQueryParam: true
    },
    {
      name: "Claude",
      baseUrl: "https://claude.ai/new?q=",
      useQueryParam: true
    },
    {
      name: "Gemini",
      baseUrl: "https://gemini.google.com/app",
      useQueryParam: false
    },
    {
      name: "Perplexity",
      baseUrl: "https://www.perplexity.ai/search?q=",
      useQueryParam: true
    },
    {
      name: "Grok",
      baseUrl: "https://grok.com/",
      useQueryParam: false
    }
  ]
};

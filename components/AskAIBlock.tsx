'use client';

import React, { useState } from 'react';
import { Copy, Check, MessageSquare, ExternalLink } from 'lucide-react';
import { askAIConfig } from '../data/ask-ai-config';

export default function AskAIBlock() {
  const { promptText, tools } = askAIConfig;
  const [copied, setCopied] = useState(false);
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(promptText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleToolClick = async (name: string, baseUrl: string, useQueryParam: boolean) => {
    // Automatically copy the prompt to clipboard for convenient backup
    try {
      await navigator.clipboard.writeText(promptText);
    } catch (err) {
      console.error('Failed to copy prompt: ', err);
    }

    // Toggle active tooltip feedback
    setActiveTooltip(name);
    setTimeout(() => setActiveTooltip(null), 3000);

    // Build query-param URL if supported
    const targetUrl = useQueryParam 
      ? `${baseUrl}${encodeURIComponent(promptText)}` 
      : baseUrl;

    // Open target tool page in a new window
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 flex justify-center mb-8 md:mb-12">
      {/* Subtle, subordinate bordered callout box */}
      <div className="w-full relative overflow-hidden rounded-xl border border-gray-200/50 bg-gray-50/20 p-4 sm:p-5 shadow-sm hover:border-gray-300 transition-colors">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 text-center lg:text-left">
          {/* Headline & Subtext - styled small & subordinate */}
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-gray-800 flex items-center justify-center lg:justify-start gap-1.5 leading-tight">
              <MessageSquare className="h-4 w-4 text-purple-600" />
              Ask AI About Space Sign
            </h4>
            <p className="text-xs text-gray-500 font-medium">
              Get an instant summary from your favorite AI assistant
            </p>
          </div>

          {/* Action container: Chat buttons + Copy button */}
          <div className="flex flex-wrap items-center justify-center gap-3 w-full lg:w-auto">
            {/* AI Assistant Buttons */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-2 w-full sm:w-auto">
              {tools.map((tool) => (
                <button
                  key={tool.name}
                  onClick={() => handleToolClick(tool.name, tool.baseUrl, tool.useQueryParam)}
                  className="relative flex items-center justify-center gap-1.5 px-3 py-1.5.5 bg-white hover:bg-gray-50 text-gray-700 hover:text-purple-600 font-semibold text-xs rounded-lg border border-gray-200 hover:border-purple-300 shadow-sm transition-all hover:scale-102 active:scale-98 cursor-pointer"
                  title={`Query Space Sign summary in ${tool.name}`}
                >
                  <span className="flex h-1 w-1 rounded-full bg-purple-500"></span>
                  {tool.name}
                  <ExternalLink className="h-3 w-3 opacity-60" />

                  {/* Copy Alert Tooltip */}
                  {activeTooltip === tool.name && (
                    <span className="absolute -top-9 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap bg-gray-900 text-white text-[10px] font-semibold px-2 py-0.5 rounded shadow animate-fade-in-down">
                      Prompt Copied!
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Accent-colored copy button */}
            <button
              onClick={handleCopy}
              className="flex items-center justify-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold text-xs rounded-lg shadow-sm hover:shadow-md transition-all hover:scale-102 active:scale-98 cursor-pointer w-full sm:w-auto"
              title="Copy prompt text manually to clipboard"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Prompt
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

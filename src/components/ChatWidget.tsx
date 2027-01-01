"use client";

import { useState, useRef, useEffect } from "react";

interface ChatWidgetProps {
  apiUrl?: string;
}

/**
 * Global helper to trigger the chat widget open from anywhere
 * (Navbar buttons, Hero section CTA, floating action pills, etc.)
 */
export function openZenivixonChat() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-zenivixon-chat"));
  }
}

export function toggleZenivixonChat() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("toggle-zenivixon-chat"));
  }
}

export default function ChatWidget({ apiUrl }: ChatWidgetProps = {}) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isWakingUp, setIsWakingUp] = useState(false);
  const [sessionId, setSessionId] = useState(() => "session_" + Math.random().toString(36).substring(2, 10));
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([
    {
      role: "assistant",
      content: "Hello! I am the ZENIVIXON AI Consultant. How can I help you automate or grow your business today?",
    },
  ]);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const aiConsultantUrl = apiUrl || process.env.NEXT_PUBLIC_AI_CONSULTANT_URL || "https://zenivixon-ai-consultant.onrender.com";

  // Auto-resize textarea as text wraps or grows, resetting on empty
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      const maxHeight = 128; // Max ~4-5 lines before scrolling
      textarea.style.height = `${Math.min(textarea.scrollHeight, maxHeight)}px`;
    }
  }, [input, isOpen]);

  // Clean up any ongoing fetch on unmount
  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  // Global event listener for external triggers (Navbar, Hero buttons)
  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    const handleToggle = () => setIsOpen((prev) => !prev);
    window.addEventListener("open-zenivixon-chat", handleOpen);
    window.addEventListener("toggle-zenivixon-chat", handleToggle);
    return () => {
      window.removeEventListener("open-zenivixon-chat", handleOpen);
      window.removeEventListener("toggle-zenivixon-chat", handleToggle);
    };
  }, []);

  // Ping consultant backend health endpoint in background to mitigate cold start
  useEffect(() => {
    fetch(`${aiConsultantUrl}/health`).catch(() => {});
  }, [aiConsultantUrl]);

  // নতুন মেসেজ এলে অটো-স্ক্রল করে নিচে চলে যাবে
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const handleResetSession = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setIsLoading(false);
    setInput("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
    setMessages([
      {
        role: "assistant",
        content: "Hello! I am the ZENIVIXON AI Consultant. How can I help you automate or grow your business today?",
      },
    ]);
    setSessionId("session_" + Math.random().toString(36).substring(2, 10));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Send message on Enter without Shift; allow Shift+Enter for newlines
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const sendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
    
    // Add user message to UI
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    
    // Add empty assistant message to UI that we will stream text into
    setMessages((prev) => [...prev, { role: "assistant", content: "" }]);
    setIsLoading(true);
    setIsWakingUp(false);

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;

    let timedOut = false;
    let receivedContent = false;
    const wakeTimer = setTimeout(() => setIsWakingUp(true), 5000);
    const timeoutId = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 35000);

    try {
      const response = await fetch(`${aiConsultantUrl}/api/chat/stream`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage, session_id: sessionId }),
        signal: controller.signal,
      });

      clearTimeout(wakeTimer);
      clearTimeout(timeoutId);
      setIsWakingUp(false);

      if (!response.ok) {
        throw new Error(`Network response was not ok (${response.status})`);
      }

      setIsLoading(false); // Stop bounce loader once stream starts
      
      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      
      if (reader) {
        let done = false;
        let buffer = "";
        while (!done) {
          const { value, done: readerDone } = await reader.read();
          done = readerDone;
          if (value) {
            buffer += decoder.decode(value, { stream: true });
            
            let newlineIndex;
            // Parse complete events separated by \n\n
            while ((newlineIndex = buffer.indexOf("\n\n")) >= 0) {
              const chunk = buffer.slice(0, newlineIndex);
              buffer = buffer.slice(newlineIndex + 2);
              
              // Process each line in the chunk
              const lines = chunk.split("\n");
              for (const line of lines) {
                if (line.trim().startsWith("data: ")) {
                  const jsonStr = line.trim().substring(6);
                  if (jsonStr === "[DONE]") continue;
                  
                  try {
                    const data = JSON.parse(jsonStr);
                    if (data.content) {
                      receivedContent = true;
                      setMessages((prev) => {
                        const lastIndex = prev.length - 1;
                        return prev.map((msg, i) =>
                          i === lastIndex
                            ? { ...msg, content: msg.content + data.content }
                            : msg
                        );
                      });
                    }
                  } catch (err) {
                    console.error("Error parsing stream chunk:", jsonStr, err);
                  }
                }
              }
            }
          }
        }

        // Flush any trailing event if buffer was not terminated with \n\n
        if (buffer.trim().startsWith("data: ")) {
          const jsonStr = buffer.trim().substring(6);
          if (jsonStr !== "[DONE]") {
            try {
              const data = JSON.parse(jsonStr);
              if (data.content) {
                receivedContent = true;
                setMessages((prev) => {
                  const lastIndex = prev.length - 1;
                  return prev.map((msg, i) =>
                    i === lastIndex
                      ? { ...msg, content: msg.content + data.content }
                      : msg
                  );
                });
              }
            } catch {
              // ignore partial chunk
            }
          }
        }
      }

      if (!receivedContent) {
        throw new Error("Empty response from AI Consultant");
      }
    } catch (err: unknown) {
      clearTimeout(wakeTimer);
      clearTimeout(timeoutId);
      setIsWakingUp(false);

      if (err instanceof Error && err.name === "AbortError" && !timedOut) {
        return; // User reset session or dispatched new message, quiet cancel
      }

      setIsLoading(false);
      const isBangla = /[\u0980-\u09FF]/.test(userMessage);
      const errorText = isBangla
        ? timedOut
          ? "সার্ভার চালু হতে একটু সময় নিচ্ছে। দয়া করে কয়েক সেকেন্ড পর আবার মেসেজ দিন।"
          : "সার্ভার এরর! দয়া করে কিছুক্ষণ পর আবার চেষ্টা করুন অথবা সরাসরি আমাদের সাথে যোগাযোগ করুন: contact@zenivixon.com"
        : timedOut
          ? "The AI server is waking up and took too long to respond. Please send your message again in a few seconds."
          : "Unable to connect to the consultant service right now. Please try again shortly or contact us directly at contact@zenivixon.com.";

      setMessages((prev) => {
        const lastIndex = prev.length - 1;
        if (lastIndex >= 0 && prev[lastIndex].role === "assistant" && !prev[lastIndex].content) {
          return prev.map((msg, i) => (i === lastIndex ? { ...msg, content: errorText } : msg));
        }
        return [...prev, { role: "assistant", content: errorText }];
      });
    }
  };

  return (
    <div className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end pointer-events-none">
      {/* Chat Window Container */}
      {isOpen && (
        <div className="pointer-events-auto w-[calc(100vw-2rem)] sm:w-[380px] md:w-[400px] h-[470px] sm:h-[500px] md:h-[520px] max-h-[calc(100dvh-90px)] sm:max-h-[calc(100dvh-115px)] bg-white dark:bg-[#0b1120] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl shadow-slate-900/15 dark:shadow-black/50 flex flex-col overflow-hidden text-slate-900 dark:text-slate-100">
          {/* Header */}
          <div className="bg-white dark:bg-[#0b1120] border-b border-slate-200 dark:border-slate-800 px-4 py-3 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center shrink-0">
                <svg className="w-4 h-4 text-blue-600 dark:text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 2 7 12 12 22 7 12 2" />
                  <polyline points="2 17 12 22 22 17" />
                  <polyline points="2 12 12 17 22 12" />
                </svg>
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <h3 className="font-heading font-bold text-sm text-[#0F172A] dark:text-white tracking-tight">
                    ZENIVIXON Assistant
                  </h3>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" aria-label="Online" />
                </div>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  AI &amp; automation consultant
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleResetSession}
                title="Start New Chat Session"
                aria-label="Start New Chat Session"
                className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
              </button>

              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Close Chat"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-3.5 overflow-y-auto overscroll-contain bg-slate-50/70 dark:bg-[#060b16] flex flex-col gap-3 scroll-smooth">
            {messages.map((msg, idx) =>
              msg.role === "assistant" && !msg.content ? null : (
                <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[88%] sm:max-w-[85%] p-3 rounded-xl text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${
                      msg.role === "user"
                        ? "bg-blue-600 text-white rounded-br-sm"
                        : "bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-800 rounded-bl-sm shadow-xs"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              )
            )}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 rounded-xl rounded-bl-sm shadow-xs flex gap-2 items-center">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-pulse" />
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-pulse" style={{ animationDelay: "150ms" }} />
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-pulse" style={{ animationDelay: "300ms" }} />
                  {isWakingUp && (
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 ml-1">Waking up assistant...</span>
                  )}
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Footer */}
          <form onSubmit={sendMessage} className="p-3 bg-white dark:bg-[#0b1120] border-t border-slate-200 dark:border-slate-800 flex gap-2 items-end shrink-0">
            <textarea
              ref={textareaRef}
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about AI automation or your project..."
              className="flex-1 bg-slate-50 dark:bg-slate-950 text-base sm:text-sm rounded-xl px-3.5 py-2.5 outline-none border border-slate-200 dark:border-slate-800 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 transition-colors text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 resize-none max-h-32 overflow-y-auto leading-relaxed"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white rounded-xl p-2.5 flex items-center justify-center transition-colors shrink-0 mb-0.5 cursor-pointer disabled:cursor-not-allowed"
              aria-label="Send message"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m22 2-7 20-4-9-9-4Z" />
                <path d="M22 2 11 13" />
              </svg>
            </button>
          </form>
        </div>
      )}

      {/* Floating Action Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="pointer-events-auto bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white px-4 py-2.5 rounded-full shadow-lg border border-slate-800/80 dark:border-blue-500/40 flex items-center gap-2 text-sm font-medium cursor-pointer transition-colors"
          aria-label="Open AI Consultant Chat"
        >
          <svg className="w-4 h-4 shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z" />
          </svg>
          <span className="whitespace-nowrap">Ask ZENIVIXON</span>
        </button>
      )}
    </div>
  );
}

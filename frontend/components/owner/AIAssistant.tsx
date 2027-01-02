"use client";
import { useState } from "react";
export default function AIAssistant() {
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [message, setMessage] = useState("");
  return (
    <>
      {assistantOpen ? (
        <section className="fixed bottom-20 right-4 z-50 flex w-[min(360px,calc(100vw-32px))] flex-col overflow-hidden rounded-2xl border border-[#E5E2E2] bg-white shadow-xl md:bottom-6 md:right-6">
          <div className="flex items-center justify-between bg-[#111B29] px-4 py-3 text-white">
            <div>
              <h2 className="text-sm font-semibold">
                Hey! I&apos;m Devora AI ✨
              </h2>
              <p className="mt-1 text-[11px] text-[#D5D1D5]">
                Your device assistance companion
              </p>
            </div>
            <button
              type="button"
              onClick={() => setAssistantOpen(false)}
              aria-label="Close assistant"
              className="rounded p-1 hover:bg-white/15">
              <span className="material-symbols-outlined text-lg">
                close
              </span>
            </button>
          </div>
          <div className="min-h-[160px] p-4">
            <p className="rounded-xl bg-[#F3F0F0] p-3 text-xs leading-5 text-[#555158]">
              Having trouble with a device? Tell me what&apos;s happening
              and I&apos;ll help you understand the next steps.
            </p>
            <p className="mt-3 text-[10px] text-[#969198]">
              AI suggestions are guidance, not a confirmed diagnosis.
            </p>
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              setMessage("");
            }}
            className="flex gap-2 border-t border-[#E5E2E2] p-3">
            <input
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Describe your device issue..."
              className="min-w-0 flex-1 rounded-lg border border-[#E5E2E2] px-3 text-xs outline-none focus:border-black"/>
            <button
              type="submit"
              aria-label="Send message"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#111B29] text-white">
              <span className="material-symbols-outlined text-lg">
                send
              </span>
            </button>
          </form>
        </section>
      ) : (
        <button
          type="button"
          onClick={() => setAssistantOpen(true)}
          aria-label="Open Devora AI assistant"
          className="fixed bottom-20 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#111B29] text-white shadow-lg transition-transform hover:scale-105 md:bottom-6 md:right-6">
          <span className="material-symbols-outlined text-[23px]">
            auto_awesome
          </span>
        </button>
      )}
    </>
  );
}
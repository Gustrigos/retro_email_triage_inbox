"use client";

import { useInbox } from "@/hooks/inbox/useInbox";

export default function InboxView() {
  const { threads, loading, error, selectedThreadId, selectThread, selectedEmail } = useInbox();

  return (
    <section className="window-card overflow-hidden">
      <div className="window-chrome">
        <h3 className="window-title font-semibold tracking-tight text-[--ink]">Inbox</h3>
      </div>
      <div className="window-content p-0">
        <div className="grid grid-cols-12 divide-x-2 divide-[--border]">
          {/* Sidebar */}
          <aside className="col-span-3 p-0">
            <div className="window-chrome">
              <span className="window-title text-sm font-semibold">Folders</span>
            </div>
            <div className="p-2">
              <input
                placeholder="Search..."
                className="w-full h-[36px] rounded-[4px] border border-[--border] bg-white px-2 text-sm focus-visible:outline-2 focus-visible:outline-black"
              />
            </div>
            <nav className="p-2 space-y-1" aria-label="Folders">
              {[
                { key: "inbox", label: "Inbox" },
                { key: "starred", label: "Starred" },
                { key: "sent", label: "Sent" },
                { key: "drafts", label: "Drafts" },
              ].map((item) => (
                <a key={item.key} className="block h-9 rounded-[4px] border border-[--border] px-2 font-semibold hover:bg-[#f0f0f0] focus-ring" href="#">
                  {item.label}
                </a>
              ))}
            </nav>
          </aside>

          {/* List */}
          <section className="col-span-4">
            <div className="window-chrome"><span className="window-title text-sm font-semibold">Threads</span></div>
            {loading ? (
              <div className="p-3 text-sm">Loading…</div>
            ) : error ? (
              <div className="p-3 text-sm text-red-600">{error}</div>
            ) : (
              <ul role="list" className="divide-y-2 divide-[--border]">
                {threads.map((t) => (
                  <li key={t.id}>
                    <button
                      className={`w-full text-left p-2 hover:bg-[#f0f0f0] focus-ring ${
                        selectedThreadId === t.id ? "bg-black text-white" : ""
                      }`}
                      onClick={() => selectThread(t.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="font-semibold truncate">{t.from}</div>
                        <time className="text-sm nums opacity-80">{t.timestamp}</time>
                      </div>
                      <div className="truncate text-sm opacity-90">{t.subject}</div>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Detail */}
          <section className="col-span-5">
            <div className="window-chrome"><span className="window-title text-sm font-semibold">Message</span></div>
            <article className="p-3 space-y-3">
              {selectedThreadId ? (
                selectedEmail ? (
                  <>
                    <h4 className="font-semibold">{selectedEmail.subject}</h4>
                    {selectedEmail.html_content ? (
                      <div
                        className="prose prose-sm max-w-none"
                        dangerouslySetInnerHTML={{ __html: selectedEmail.html_content }}
                      />
                    ) : (
                      <p className="text-sm leading-6 whitespace-pre-wrap">{selectedEmail.content}</p>
                    )}
                  </>
                ) : (
                  <p className="text-sm text-muted-foreground">Loading message…</p>
                )
              ) : (
                <p className="text-sm text-muted-foreground">Select a thread to view its content.</p>
              )}
            </article>
          </section>
        </div>
      </div>
    </section>
  );
}



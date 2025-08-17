"use client";

import { useEffect, useState } from "react";
import type { ApiEmail } from "@/types";

export type InboxThread = {
  id: string;
  from: string;
  subject: string;
  timestamp: string; // already formatted for UI
};

type UseInboxResult = {
  threads: InboxThread[];
  loading: boolean;
  error: string | null;
  selectedThreadId: string | null;
  selectThread: (id: string) => void;
  selectedEmail: ApiEmail | null;
};

export function useInbox(): UseInboxResult {
  const [threads, setThreads] = useState<InboxThread[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedThreadId, setSelectedThreadId] = useState<string | null>(null);
  const [selectedEmail, setSelectedEmail] = useState<ApiEmail | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/inbox`, { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) throw new Error("Failed to load inbox");
        const data = await res.json();
        const items: InboxThread[] = Array.isArray(data.threads) ? data.threads : [];
        setThreads(items);
        if (items.length) setSelectedThreadId(items[0].id);
      })
      .catch((err) => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, []);

  // Fetch the full email for the selected thread (placeholder wiring; replace with real endpoint)
  useEffect(() => {
    const controller = new AbortController();
    if (!selectedThreadId) {
      setSelectedEmail(null);
      return;
    }
    // Placeholder: derive a fake email from the thread list until full message endpoint is wired
    const t = threads.find((x: InboxThread) => x.id === selectedThreadId);
    if (!t) return;
    const fakeEmail: ApiEmail = {
      subject: t.subject,
      sender: t.from,
      recipients: [],
      content: `Plain text version of: ${t.subject}`,
      html_content: `<p>${t.subject}</p><p>This is a placeholder message body.</p>`,
      timestamp: new Date().toISOString(),
    };
    setSelectedEmail(fakeEmail);
    return () => controller.abort();
  }, [selectedThreadId, threads]);

  return {
    threads,
    loading,
    error,
    selectedThreadId,
    selectThread: setSelectedThreadId,
    selectedEmail,
  };
}



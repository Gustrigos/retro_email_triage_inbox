import Navbar from "@/components/Navbar";
import InboxView from "@/components/inbox/InboxView";
import { Icon } from "@iconify/react";

export default function InboxPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <div className="flex items-center gap-2 mb-4">
          <Icon icon="pixelarticons:mail" width={20} height={20} />
          <h2 className="text-lg font-semibold">Inbox</h2>
        </div>
        <InboxView />
      </main>
    </div>
  );
}



import { Icon } from "@iconify/react";
import ConnectGoogleButton from "@/components/auth/ConnectGoogleButton";

export default function Navbar() {
  return (
    <header className="bg-white border-b-[2px] border-[--border]">
      <div className="mx-auto max-w-6xl px-4 h-12 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-6 w-6 bg-white border-[2px] border-[--border]" aria-hidden />
          <h1 className="pixel-font text-[22px] leading-8 font-semibold text-[--ink]">Inbox Triage Assistant</h1>
        </div>
        <nav className="flex items-center gap-2" aria-label="Primary">
          <a className="inline-flex h-9 items-center rounded-[4px] border border-[--border] px-3 font-semibold gap-2 hover:bg-[#f0f0f0] focus-ring" href="/dashboard">
            <Icon icon="pixelarticons:dashboard" width={16} height={16} />
            Dashboard
          </a>
          <a className="inline-flex h-9 items-center rounded-[4px] border border-[--border] px-3 font-semibold gap-2 hover:bg-[#f0f0f0] focus-ring" href="/inbox">
            <Icon icon="pixelarticons:mail" width={16} height={16} />
            Inbox
          </a>
          <ConnectGoogleButton label="Connect Google" />
        </nav>
      </div>
    </header>
  );
}



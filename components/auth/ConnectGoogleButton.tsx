"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";

type ConnectGoogleButtonProps = {
  label?: string;
  className?: string;
};

export default function ConnectGoogleButton({ label = "Connect Google", className }: ConnectGoogleButtonProps) {
  const [redirecting, setRedirecting] = useState(false);

  const handleConnect = () => {
    try {
      setRedirecting(true);
      const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8001";
      const configuredStart = process.env.NEXT_PUBLIC_GOOGLE_OAUTH_START || "";
      const startPath = configuredStart || `${baseUrl}/api/v1/auth/authorize`;
      // Navigate to backend OAuth start endpoint
      window.location.href = startPath;
    } catch (e) {
      setRedirecting(false);
      alert("Unable to start Google OAuth. Please try again.");
    }
  };

  return (
    <Button onClick={handleConnect} disabled={redirecting} className={className} variant="outline">
      <Icon icon="logos:google-icon" width={16} height={16} />
      <span className="ml-2">{redirecting ? "Redirecting…" : label}</span>
    </Button>
  );
}



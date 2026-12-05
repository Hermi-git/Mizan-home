import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AppStateProvider } from "@/lib/state/AppStateContext";
import { QuickExitButton } from "@/components/shell/QuickExitButton";
import { ServiceWorkerRegister } from "@/components/shell/ServiceWorkerRegister";

// CAMOUFLAGE: title, description, and manifest must stay neutral at all times.
// They must NEVER change to reflect the safe-space view (that would leak into
// the browser tab, history, and shared screenshots).
export const metadata: Metadata = {
  title: "Mizan — Household Budget Planner",
  description: "Plan your monthly household budget and track family savings.",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f766e",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AppStateProvider>
          {children}
          <QuickExitButton />
        </AppStateProvider>
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}

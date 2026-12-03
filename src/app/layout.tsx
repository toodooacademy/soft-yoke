import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { appConfig } from "@/config/app";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { AppShell } from "@/components/shell";
import { PwaRegister } from "@/components/pwa";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: appConfig.name, template: `%s · ${appConfig.name}` },
  description: appConfig.description,
  applicationName: appConfig.name,
  appleWebApp: { capable: true, title: appConfig.shortName, statusBarStyle: "default" },
  icons: {
    icon: [
      { url: "/brand/favicon.ico" },
      { url: "/brand/icon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/brand/icon-180.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#F2F2F7",
  width: "device-width",
  initialScale: 1,
};

export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: { children: ReactNode }) {
  const user = await getCurrentUser();
  const unread = user ? await prisma.notification.count({ where: { userId: user.id, read: false } }) : 0;
  return (
    <html lang="en">
      <body className="antialiased">
        <AppShell profileHref={user ? `/profile/${user.id}` : undefined} unread={unread} signedIn={Boolean(user)} isAdmin={user?.isAdmin}>
          {children}
        </AppShell>
        <Toaster />
        <PwaRegister />
      </body>
    </html>
  );
}
